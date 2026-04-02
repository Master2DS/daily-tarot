"""
별빛타로 캐릭터 idle 애니메이션 영상 생성 스크립트
나노젠 API (localhost:8000)를 통해 Veo 3.1로 Image-to-Video 생성

사용법:
  1. 나노젠 서버 실행: cd nanogen && python manage.py runserver
  2. 이 스크립트 실행: python scripts/generate-idle-videos.py
"""

import base64
import json
import os
import sys
import time
import requests

# ─── 설정 ───
NANOGEN_URL = "http://localhost:8000"
CROP_DIR = os.path.join(os.path.dirname(__file__), "..", "character", "crop")
OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "characters", "videos")

CHARACTERS = [
    {
        "name": "luna",
        "file": "luna_idle_v.png",
        "prompt": (
            "Subtle idle animation of a cute doll-like character with silver hair and white cat ear hat, "
            "sitting on a white round cushion. IMPORTANT: Her eyes are completely hidden under her long bangs "
            "and hat — her eyes must NEVER be visible at any point. Only her nose and mouth are showing. "
            "She holds a glowing crystal ball that pulses with soft light. "
            "Small white cat plush on her lap wiggles slightly. "
            "Minimal gentle movement, mystical cozy atmosphere. "
            "The first frame and last frame should match closely for seamless looping. "
            "Dark background. Seamless loop animation. Keep the character centered and stable. "
            "No camera movement."
        ),
    },
    {
        "name": "kai",
        "file": "kai_idle_v.png",
        "prompt": (
            "Cinemagraph style. LOCKED TRIPOD SHOT. "
            "The camera is 100% static and fixed. The framing never changes. "
            "Only subtle motion: hair sways 1-2 pixels, book page flutters very slightly. "
            "The face is FROZEN. No facial animation. "
            "Treat this as a 95% still photograph with 5% subtle motion. "
            "Dark background. Seamless loop."
        ),
        "config": {
            "modelId": "veo-3.1-generate-preview",
            "aspectRatio": "9:16",
            "durationSeconds": 4,
        },
    },
    {
        "name": "haneul",
        "file": "haneul_idle_v.png",
        "prompt": (
            "Cinemagraph style. LOCKED TRIPOD SHOT — absolutely NO camera movement, NO zoom, NO pan, NO dolly. "
            "The camera is 100% static and fixed. The framing never changes. "
            "Cute doll-like character with black and blonde bob cut, blowing bubblegum, sitting on white cushion. "
            "Only subtle motion: hair sways 1-2 pixels, bubblegum wobbles very slightly. "
            "Face stays frozen — no blinking, no expression change. "
            "Dark background. Seamless loop."
        ),
    },
    {
        "name": "noa",
        "file": "noa_idle_v.png",
        "prompt": (
            "Subtle idle animation of a cute doll-like character with blonde braided hair, "
            "pink headphones, and pink pajama outfit, sitting on a white round cushion. "
            "She nods her head slightly to music. Twirls a gold pen and scribbles notes on a notepad. "
            "Focused cute expression. "
            "Dark background. Seamless looping animation. Keep the character centered and stable. "
            "No camera movement."
        ),
    },
]

# Veo 3.1 최신 모델, 9:16 세로, 4초 (최소 루프 단위)
VIDEO_CONFIG_VEO = {
    "modelId": "veo-3.1-generate-preview",
    "aspectRatio": "9:16",
    "durationSeconds": 4,
}

# Kling v3.0 (카메라 제어 가능)
VIDEO_CONFIG_KLING = {
    "modelId": "kling-v3",
    "aspectRatio": "9:16",
    "durationSeconds": 5,
    "klingMode": "std",
}


def image_to_base64_uri(filepath):
    """이미지를 base64 data URI로 변환"""
    with open(filepath, "rb") as f:
        data = f.read()

    ext = os.path.splitext(filepath)[1].lower()
    mime_map = {".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg"}
    mime = mime_map.get(ext, "image/png")

    b64 = base64.b64encode(data).decode("utf-8")
    return f"data:{mime};base64,{b64}"


def generate_video(character):
    """나노젠 API로 영상 생성"""
    img_path = os.path.join(CROP_DIR, character["file"])
    if not os.path.exists(img_path):
        print(f"  [SKIP] 이미지 없음: {img_path}")
        return None

    print(f"  이미지 로딩: {character['file']}")
    ref_b64 = image_to_base64_uri(img_path)

    config = character.get("config", VIDEO_CONFIG_VEO)
    payload = {
        "prompt": character["prompt"],
        "config": config,
        "referenceImages": [ref_b64],
    }

    print(f"  나노젠 API 호출 중... (Veo 3.1, 최대 15분 소요)")
    try:
        resp = requests.post(
            f"{NANOGEN_URL}/api/generate-video",
            json=payload,
            timeout=1200,  # 20분 타임아웃
        )
    except requests.exceptions.Timeout:
        print(f"  [ERROR] 타임아웃 (20분 초과)")
        return None
    except requests.exceptions.ConnectionError:
        print(f"  [ERROR] 나노젠 서버 연결 실패. 서버가 실행 중인지 확인하세요.")
        print(f"          cd C:\\Users\\unee0\\project\\genafeed\\nanogen && python manage.py runserver")
        return None

    if resp.status_code != 200:
        print(f"  [ERROR] HTTP {resp.status_code}: {resp.text[:200]}")
        return None

    result = resp.json()
    if "error" in result:
        print(f"  [ERROR] {result['error']}")
        return None

    video_url = result.get("url")
    if not video_url:
        print(f"  [ERROR] 응답에 URL 없음")
        return None

    return video_url


def download_video(url, output_path):
    """나노젠 미디어 서버에서 영상 다운로드"""
    # 로컬 URL이면 나노젠 서버 URL 붙이기
    if url.startswith("/"):
        url = f"{NANOGEN_URL}{url}"

    resp = requests.get(url, timeout=60)
    if resp.status_code == 200:
        with open(output_path, "wb") as f:
            f.write(resp.content)
        size_mb = len(resp.content) / (1024 * 1024)
        print(f"  저장 완료: {output_path} ({size_mb:.1f}MB)")
        return True
    else:
        print(f"  [ERROR] 다운로드 실패: HTTP {resp.status_code}")
        return False


def main():
    print("=" * 60)
    print("별빛타로 캐릭터 idle 영상 생성기")
    print(f"모델: {VIDEO_CONFIG_VEO['modelId']}")
    print(f"비율: {VIDEO_CONFIG_VEO['aspectRatio']}, 길이: {VIDEO_CONFIG_VEO['durationSeconds']}초")
    print("=" * 60)

    # 출력 폴더 생성
    os.makedirs(OUTPUT_DIR, exist_ok=True)

    # 나노젠 서버 연결 확인
    try:
        r = requests.get(f"{NANOGEN_URL}/api/source/list", timeout=5)
        print(f"\n나노젠 서버 연결 OK ({NANOGEN_URL})\n")
    except Exception:
        print(f"\n[ERROR] 나노젠 서버 ({NANOGEN_URL})에 연결할 수 없습니다.")
        print(f"먼저 서버를 실행하세요:")
        print(f"  cd C:\\Users\\unee0\\project\\genafeed\\nanogen && python manage.py runserver")
        sys.exit(1)

    # 특정 캐릭터만 생성: python scripts/generate-idle-videos.py luna
    only = sys.argv[1] if len(sys.argv) > 1 else None
    targets = [c for c in CHARACTERS if c["name"] == only] if only else CHARACTERS
    if only and not targets:
        print(f"[ERROR] '{only}' 캐릭터를 찾을 수 없습니다. 가능한 이름: {[c['name'] for c in CHARACTERS]}")
        sys.exit(1)

    results = {}
    for i, char in enumerate(targets):
        print(f"\n[{i+1}/{len(targets)}] {char['name']} 생성 시작")
        print(f"  프롬프트: {char['prompt'][:80].encode('ascii', 'replace').decode()}...")

        video_url = generate_video(char)
        if not video_url:
            results[char["name"]] = "FAILED"
            continue

        output_path = os.path.join(OUTPUT_DIR, f"{char['name']}_idle.mp4")
        if download_video(video_url, output_path):
            results[char["name"]] = output_path
        else:
            results[char["name"]] = "DOWNLOAD_FAILED"

    # 결과 요약
    print("\n" + "=" * 60)
    print("결과 요약")
    print("=" * 60)
    for name, status in results.items():
        icon = "OK" if status not in ("FAILED", "DOWNLOAD_FAILED") else "FAIL"
        print(f"  [{icon}] {name}: {status}")

    success = sum(1 for s in results.values() if s not in ("FAILED", "DOWNLOAD_FAILED"))
    print(f"\n완료: {success}/{len(CHARACTERS)} 성공")

    if success > 0:
        print(f"\n영상 위치: {os.path.abspath(OUTPUT_DIR)}")
        print("다음 단계: 코드에 <video> 태그로 적용")


if __name__ == "__main__":
    main()
