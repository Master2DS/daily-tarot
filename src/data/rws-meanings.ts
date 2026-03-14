export interface RWSMeaning {
  meaning_up: string;
  meaning_rev: string;
  description: string;
}

// Map from English card name -> RWS meaning
export const rwsMeanings: Record<string, RWSMeaning> = {
  "The Magician": {
    meaning_up: "Skill, diplomacy, address, subtlety; sickness, pain, loss, disaster, snares of enemies; self-confidence, will; the Querent, if male.",
    meaning_rev: "Physician, Magus, mental disease, disgrace, disquiet.",
    description: "A youthful figure in the robe of a magician, having the countenance of divine Apollo, with smile of confidence and shining eyes. Above his head is the mysterious sign of the Holy Spirit, the sign of l",
  },
  "The High Priestess": {
    meaning_up: "Secrets, mystery, the future as yet unrevealed; the woman who interests the Querent, if male; the Querent herself, if female; silence, tenacity; mystery, wisdom, science.",
    meaning_rev: "Passion, moral or physical ardour, conceit, surface knowledge.",
    description: "She has the lunar crescent at her feet, a horned diadem on her head, with a globe in the middle place, and a large solar cross on her breast. The scroll in her hands is inscribed with the word Tora, s",
  },
  "The Empress": {
    meaning_up: "Fruitfulness, action, initiative, length of days; the unknown, clandestine; also difficulty, doubt, ignorance.",
    meaning_rev: "Light, truth, the unravelling of involved matters, public rejoicings; according to another reading, vacillation.",
    description: "A stately figure, seated, having rich vestments and royal aspect, as of a daughter of heaven and earth. Her diadem is of twelve stars, gathered in a cluster. The symbol of Venus is on the shield which",
  },
  "The Emperor": {
    meaning_up: "Stability, power, protection, realization; a great person; aid, reason, conviction; also authority and will.",
    meaning_rev: "Benevolence, compassion, credit; also confusion to enemies, obstruction, immaturity.",
    description: "He has a form of the Crux ansata for his sceptre and a globe in his left hand. He is a crowned monarch--commanding, stately, seated on a throne, the arms of which axe fronted by rams' heads. He is exe",
  },
  "The Hierophant": {
    meaning_up: "Marriage, alliance, captivity, servitude; by another account, mercy and goodness; inspiration; the man to whom the Querent has recourse.",
    meaning_rev: "Society, good understanding, concord, overkindness, weakness.",
    description: "He wears the triple crown and is seated between two pillars, but they are not those of the Temple which is guarded by the High Priestess. In his left hand he holds a sceptre terminating in the triple ",
  },
  "The Lovers": {
    meaning_up: "Attraction, love, beauty, trials overcome.",
    meaning_rev: "Failure, foolish designs. Another account speaks of marriage frustrated and contrarieties of all kinds.",
    description: "The sun shines in the zenith, and beneath is a great winged figure with arms extended, pouring down influences. In the foreground are two human figures, male and female, unveiled before each other, as",
  },
  "The Chariot": {
    meaning_up: "Succour, providence also war, triumph, presumption, vengeance, trouble.",
    meaning_rev: "Riot, quarrel, dispute, litigation, defeat.",
    description: "An erect and princely figure carrying a drawn sword and corresponding, broadly speaking, to the traditional description which I have given in the first part. On the shoulders of the victorious hero ar",
  },
  "Strength": {
    meaning_up: "Power, energy, action, courage, magnanimity; also complete success and honours.",
    meaning_rev: "Despotism, abuse if power, weakness, discord, sometimes even disgrace.",
    description: "A woman, over whose head there broods the same symbol of life which we have seen in the card of the Magician, is closing the jaws of a lion. The only point in which this design differs from the conven",
  },
  "The Hermit": {
    meaning_up: "Prudence, circumspection; also and especially treason, dissimulation, roguery, corruption.",
    meaning_rev: "Concealment, disguise, policy, fear, unreasoned caution.",
    description: "The variation from the conventional models in this card is only that the lamp is not enveloped partially in the mantle of its bearer, who blends the idea of the Ancient of Days with the Light of the W",
  },
  "Wheel Of Fortune": {
    meaning_up: "Destiny, fortune, success, elevation, luck, felicity.",
    meaning_rev: "Increase, abundance, superfluity.",
    description: "In this symbol I have again followed the reconstruction of Éliphas Lévi, who has furnished several variants. It is legitimate--as I have intimated--to use Egyptian symbolism when this serves our purpo",
  },
  "Justice": {
    meaning_up: "Equity, rightness, probity, executive; triumph of the deserving side in law.",
    meaning_rev: "Law in all its departments, legal complications, bigotry, bias, excessive severity.",
    description: "As this card follows the traditional symbolism and carries above all its obvious meanings, there is little to say regarding it outside the few considerations collected in the first part, to which the ",
  },
  "The Hanged Man": {
    meaning_up: "Wisdom, circumspection, discernment, trials, sacrifice, intuition, divination, prophecy.",
    meaning_rev: "Selfishness, the crowd, body politic.",
    description: "The gallows from which he is suspended forms a Tau cross, while the figure--from the position of the legs--forms a fylfot cross. There is a nimbus about the head of the seeming martyr. It should be no",
  },
  "Death": {
    meaning_up: "End, mortality, destruction, corruption also, for a man, the loss of a benefactor for a woman, many contrarieties; for a maid, failure of marriage projects.",
    meaning_rev: "Inertia, sleep, lethargy, petrifaction, somnambulism; hope destroyed.",
    description: "The veil or mask of life is perpetuated in change, transformation and passage from lower to higher, and this is more fitly represented in the rectified Tarot by one of the apocalyptic visions than by ",
  },
  "Temperance": {
    meaning_up: "Economy, moderation, frugality, management, accommodation.",
    meaning_rev: "Things connected with churches, religions, sects, the priesthood, sometimes even the priest who will marry the Querent; also disunion, unfortunate combinations, competing interests.",
    description: "A winged angel, with the sign of the sun upon his forehead and on his breast the square and triangle of the septenary. I speak of him in the masculine sense, but the figure is neither male nor female.",
  },
  "The Devil": {
    meaning_up: "Ravage, violence, vehemence, extraordinary efforts, force, fatality; that which is predestined but is not for this reason evil.",
    meaning_rev: "Evil fatality, weakness, pettiness, blindness.",
    description: "The design is an accommodation, mean or harmony, between several motives mentioned in the first part. The Horned Goat of Mendes, with wings like those of a bat, is standing on an altar. At the pit of ",
  },
  "The Tower": {
    meaning_up: "Misery, distress, indigence, adversity, calamity, disgrace, deception, ruin. It is a card in particular of unforeseen catastrophe.",
    meaning_rev: "According to one account, the same in a lesser degree also oppression, imprisonment, tyranny.",
    description: "Occult explanations attached to this card are meagre and mostly disconcerting. It is idle to indicate that it depicts min in all its aspects, because it bears this evidence on the surface. It is said ",
  },
  "The Star": {
    meaning_up: "Loss, theft, privation, abandonment; another reading says-hope and bright prospects,",
    meaning_rev: "Arrogance, haughtiness, impotence.",
    description: "A great, radiant star of eight rays, surrounded by seven lesser stars--also of eight rays. The female figure in the foreground is entirely naked. Her left knee is on the land and her right foot upon t",
  },
  "The Moon": {
    meaning_up: "Hidden enemies, danger, calumny, darkness, terror, deception, occult forces, error.",
    meaning_rev: "Instability, inconstancy, silence, lesser degrees of deception and error.",
    description: "The distinction between this card and some of the conventional types is that the moon is increasing on what is called the side of mercy, to the right of the observer. It has sixteen chief and sixteen ",
  },
  "The Sun": {
    meaning_up: "Material happiness, fortunate marriage, contentment.",
    meaning_rev: "The same in a lesser sense.",
    description: "The naked child mounted on a white horse and displaying a red standard has been mentioned already as the better symbolism connected with this card. It is the destiny of the Supernatural East and the g",
  },
  "Judgement": {
    meaning_up: "Change of position, renewal, outcome. Another account specifies total loss though lawsuit.",
    meaning_rev: "Weakness, pusillanimity, simplicity; also deliberation, decision, sentence.",
    description: "I have said that this symbol is essentially invariable in all Tarot sets, or at least the variations do not alter its character. The great angel is here encompassed by clouds, but he blows his bannere",
  },
  "The Fool": {
    meaning_up: "Folly, mania, extravagance, intoxication, delirium, frenzy, bewrayment.",
    meaning_rev: "Negligence, absence, distribution, carelessness, apathy, nullity, vanity.",
    description: "With light step, as if earth and its trammels had little power to restrain him, a young man in gorgeous vestments pauses at the brink of a precipice among the great heights of the world; he surveys th",
  },
  "The World": {
    meaning_up: "Assured success, recompense, voyage, route, emigration, flight, change of place.",
    meaning_rev: "Inertia, fixity, stagnation, permanence.",
    description: "As this final message of the Major Trumps is unchanged--and indeed unchangeable--in respect of its design, it has been partly described already regarding its deeper sense. It represents also the perfe",
  },
  "Page of Wands": {
    meaning_up: "Dark young man, faithful, a lover, an envoy, a postman. Beside a man, he will bear favourable testimony concerning him. A dangerous rival, if followed by the Page of Cups. Has the chief qualities of his suit. He may signify family intelligence.",
    meaning_rev: "Anecdotes, announcements, evil news. Also indecision and the instability which accompanies it.",
    description: "In a scene similar to the former, a young man stands in the act of proclamation. He is unknown but faithful, and his tidings are strange.",
  },
  "Knight of Wands": {
    meaning_up: "Departure, absence, flight, emigration. A dark young man, friendly. Change of residence.",
    meaning_rev: "Rupture, division, interruption, discord.",
    description: "He is shewn as if upon a journey, armed with a short wand, and although mailed is not on a warlike errand. He is passing mounds or pyramids. The motion of the horse is a key to the character of its ri",
  },
  "Queen of Wands": {
    meaning_up: "A dark woman, countrywoman, friendly, chaste, loving, honourable. If the card beside her signifies a man, she is well disposed towards him; if a woman, she is interested in the Querent. Also, love of money, or a certain success in business.",
    meaning_rev: "Good, economical, obliging, serviceable. Signifies also--but in certain positions and in the neighbourhood of other cards tending in such directions--opposition, jealousy, even deceit and infidelity.",
    description: "The Wands throughout this suit are always in leaf, as it is a suit of life and animation. Emotionally and otherwise, the Queen's personality corresponds to that of the King, but is more magnetic.",
  },
  "King of Wands": {
    meaning_up: "Dark man, friendly, countryman, generally married, honest and conscientious. The card always signifies honesty, and may mean news concerning an unexpected heritage to fall in before very long.",
    meaning_rev: "Good, but severe; austere, yet tolerant.",
    description: "The physical and emotional nature to which this card is attributed is dark, ardent, lithe, animated, impassioned, noble. The King uplifts a flowering wand, and wears, like his three correspondences in",
  },
  "Ace of Wands": {
    meaning_up: "Creation, invention, enterprise, the powers which result in these; principle, beginning, source; birth, family, origin, and in a sense the virility which is behind them; the starting point of enterprises; according to another account, money, fortune, inheritance.",
    meaning_rev: "Fall, decadence, ruin, perdition, to perish also a certain clouded joy.",
    description: "A hand issuing from a cloud grasps a stout wand or club.",
  },
  "Two of Wands": {
    meaning_up: "Between the alternative readings there is no marriage possible; on the one hand, riches, fortune, magnificence; on the other, physical suffering, disease, chagrin, sadness, mortification. The design gives one suggestion; here is a lord overlooking his dominion and alternately contemplating a globe; it looks like the malady, the mortification, the sadness of Alexander amidst the grandeur of this world's wealth.",
    meaning_rev: "Surprise, wonder, enchantment, emotion, trouble, fear.",
    description: "A tall man looks from a battlemented roof over sea and shore; he holds a globe in his right hand, while a staff in his left rests on the battlement; another is fixed in a ring. The Rose and Cross and ",
  },
  "Three of Wands": {
    meaning_up: "He symbolizes established strength, enterprise, effort, trade, commerce, discovery; those are his ships, bearing his merchandise, which are sailing over the sea. The card also signifies able co-operation in business, as if the successful merchant prince were looking from his side towards yours with a view to help you.",
    meaning_rev: "The end of troubles, suspension or cessation of adversity, toil and disappointment.",
    description: "A calm, stately personage, with his back turned, looking from a cliff's edge at ships passing over the sea. Three staves are planted in the ground, and he leans slightly on one of them.",
  },
  "Four of Wands": {
    meaning_up: "They are for once almost on the surface--country life, haven of refuge, a species of domestic harvest-home, repose, concord, harmony, prosperity, peace, and the perfected work of these.",
    meaning_rev: "The meaning remains unaltered; it is prosperity, increase, felicity, beauty, embellishment.",
    description: "From the four great staves planted in the foreground there is a great garland suspended; two female figures uplift nosegays; at their side is a bridge over a moat, leading to an old manorial house.",
  },
  "Five of Wands": {
    meaning_up: "Imitation, as, for example, sham fight, but also the strenuous competition and struggle of the search after riches and fortune. In this sense it connects with the battle of life. Hence some attributions say that it is a card of gold, gain, opulence.",
    meaning_rev: "Litigation, disputes, trickery, contradiction.",
    description: "A posse of youths, who are brandishing staves, as if in sport or strife. It is mimic warfare, and hereto correspond the",
  },
  "Six of Wands": {
    meaning_up: "The card has been so designed that it can cover several significations; on the surface, it is a victor triumphing, but it is also great news, such as might be carried in state by the King's courier; it is expectation crowned with its own desire, the crown of hope, and so forth.",
    meaning_rev: "Apprehension, fear, as of a victorious enemy at the gate; treachery, disloyalty, as of gates being opened to the enemy; also indefinite delay.",
    description: "A laurelled horseman bears one staff adorned with a laurel crown; footmen with staves are at his side.",
  },
  "Seven of Wands": {
    meaning_up: "It is a card of valour, for, on the surface, six are attacking one, who has, however, the vantage position. On the intellectual plane, it signifies discussion, wordy strife; in business--negotiations, war of trade, barter, competition. It is further a card of success, for the combatant is on the top and his enemies may be unable to reach him.",
    meaning_rev: "Perplexity, embarrassments, anxiety. It is also a caution against indecision.",
    description: "A young man on a craggy eminence brandishing a staff; six other staves are raised towards him from below.",
  },
  "Eight of Wands": {
    meaning_up: "Activity in undertakings, the path of such activity, swiftness, as that of an express messenger; great haste, great hope, speed towards an end which promises assured felicity; generally, that which is on the move; also the arrows of love.",
    meaning_rev: "Arrows of jealousy, internal dispute, stingings of conscience, quarrels; and domestic disputes for persons who are married.",
    description: "The card represents motion through the immovable-a flight of wands through an open country; but they draw to the term of their course. That which they signify is at hand; it may be even on the thresho",
  },
  "Nine of Wands": {
    meaning_up: "The card signifies strength in opposition. If attacked, the person will meet an onslaught boldly; and his build shews, that he may prove a formidable antagonist. With this main significance there are all its possible adjuncts--delay, suspension, adjournment.",
    meaning_rev: "Obstacles, adversity, calamity.",
    description: "The figure leans upon his staff and has an expectant look, as if awaiting an enemy. Behind are eight other staves--erect, in orderly disposition, like a palisade.",
  },
  "Ten of Wands": {
    meaning_up: "A card of many significances, and some of the readings cannot be harmonized. I set aside that which connects it with honour and good faith. The chief meaning is oppression simply, but it is also fortune, gain, any kind of success, and then it is the oppression of these things. It is also a card of false-seeming, disguise, perfidy. The place which the figure is approaching may suffer from the rods that he carries. Success is stultified if the Nine of Swords follows, and if it is a question of a lawsuit, there will be certain loss.",
    meaning_rev: "Contrarieties, difficulties, intrigues, and their analogues.",
    description: "A man oppressed by the weight of the ten staves which he is carrying.",
  },
  "Page of Cups": {
    meaning_up: "Fair young man, one impelled to render service and with whom the Querent will be connected; a studious youth; news, message; application, reflection, meditation; also these things directed to business.",
    meaning_rev: "Taste, inclination, attachment, seduction, deception, artifice.",
    description: "A fair, pleasing, somewhat effeminate page, of studious and intent aspect, contemplates a fish rising from a cup to look at him. It is the pictures of the mind taking form.",
  },
  "Knight of Cups": {
    meaning_up: "Arrival, approach--sometimes that of a messenger; advances, proposition, demeanour, invitation, incitement.",
    meaning_rev: "Trickery, artifice, subtlety, swindling, duplicity, fraud.",
    description: "Graceful, but not warlike; riding quietly, wearing a winged helmet, referring to those higher graces of the imagination which sometimes characterize this card. He too is a dreamer, but the images of t",
  },
  "Queen of Cups": {
    meaning_up: "Good, fair woman; honest, devoted woman, who will do service to the Querent; loving intelligence, and hence the gift of vision; success, happiness, pleasure; also wisdom, virtue; a perfect spouse and a good mother.",
    meaning_rev: "The accounts vary; good woman; otherwise, distinguished woman but one not to be trusted; perverse woman; vice, dishonour, depravity.",
    description: "Beautiful, fair, dreamy--as one who sees visions in a cup. This is, however, only one of her aspects; she sees, but she also acts, and her activity feeds her dream.",
  },
  "King of Cups": {
    meaning_up: "Fair man, man of business, law, or divinity; responsible, disposed to oblige the Querent; also equity, art and science, including those who profess science, law and art; creative intelligence.",
    meaning_rev: "Dishonest, double-dealing man; roguery, exaction, injustice, vice, scandal, pillage, considerable loss.",
    description: "He holds a short sceptre in his left hand and a great cup in his right; his throne is set upon the sea; on one side a ship is riding and on the other a dolphin is leaping. The implicit is that the Sig",
  },
  "Ace of Cups": {
    meaning_up: "House of the true heart, joy, content, abode, nourishment, abundance, fertility; Holy Table, felicity hereof.",
    meaning_rev: "House of the false heart, mutation, instability, revolution.",
    description: "The waters are beneath, and thereon are water-lilies; the hand issues from the cloud, holding in its palm the cup, from which four streams are pouring; a dove, bearing in its bill a cross-marked Host,",
  },
  "Two of Cups": {
    meaning_up: "Love, passion, friendship, affinity, union, concord, sympathy, the interrelation of the sexes, and--as a suggestion apart from all offices of divination--that desire which is not in Nature, but by which Nature is sanctified.",
    meaning_rev: "Lust, cupidity, jealousy, wish, desire, but the card may also give, says W., \"that desire which is not in nature, but by which nature is sanctified.\"",
    description: "A youth and maiden are pledging one another, and above their cups rises the Caduceus of Hermes, between the great wings of which there appears a lion's head. It is a variant of a sign which is found i",
  },
  "Three of Cups": {
    meaning_up: "The conclusion of any matter in plenty, perfection and merriment; happy issue, victory, fulfilment, solace, healing,",
    meaning_rev: "Expedition, dispatch, achievement, end. It signifies also the side of excess in physical enjoyment, and the pleasures of the senses.",
    description: "Maidens in a garden-ground with cups uplifted, as if pledging one another.",
  },
  "Four of Cups": {
    meaning_up: "Weariness, disgust, aversion, imaginary vexations, as if the wine of this world had caused satiety only; another wine, as if a fairy gift, is now offered the wastrel, but he sees no consolation therein. This is also a card of blended pleasure.",
    meaning_rev: "Novelty, presage, new instruction, new relations.",
    description: "A young man is seated under a tree and contemplates three cups set on the grass before him; an arm issuing from a cloud offers him another cup. His expression notwithstanding is one of discontent with",
  },
  "Five of Cups": {
    meaning_up: "A dark, cloaked figure, looking sideways at three prone cups two others stand upright behind him; a bridge is in the background, leading to a small keep or holding. Divanatory Meanings: It is a card of loss, but something remains over; three have been taken, but two are left; it is a card of inheritance, patrimony, transmission, but not corresponding to expectations; with some interpreters it is a card of marriage, but not without bitterness or frustration.",
    meaning_rev: "News, alliances, affinity, consanguinity, ancestry, return, false projects.",
    description: "A dark, cloaked figure, looking sideways at three prone cups two others stand upright behind him; a bridge is in the background, leading to a small keep or holding. Divanatory Meanings: It is a card o",
  },
  "Six of Cups": {
    meaning_up: "A card of the past and of memories, looking back, as--for example--on childhood; happiness, enjoyment, but coming rather from the past; things that have vanished. Another reading reverses this, giving new relations, new knowledge, new environment, and then the children are disporting in an unfamiliar precinct.",
    meaning_rev: "The future, renewal, that which will come to pass presently.",
    description: "Children in an old garden, their cups filled with flowers.",
  },
  "Seven of Cups": {
    meaning_up: "Fairy favours, images of reflection, sentiment, imagination, things seen in the glass of contemplation; some attainment in these degrees, but nothing permanent or substantial is suggested.",
    meaning_rev: "Desire, will, determination, project.",
    description: "Strange chalices of vision, but the images are more especially those of the fantastic spirit.",
  },
  "Eight of Cups": {
    meaning_up: "The card speaks for itself on the surface, but other readings are entirely antithetical--giving joy, mildness, timidity, honour, modesty. In practice, it is usually found that the card shews the decline of a matter, or that a matter which has been thought to be important is really of slight consequence--either for good or evil.",
    meaning_rev: "Great joy, happiness, feasting.",
    description: "A man of dejected aspect is deserting the cups of his felicity, enterprise, undertaking or previous concern.",
  },
  "Nine of Cups": {
    meaning_up: "Concord, contentment, physical bien-être; also victory, success, advantage; satisfaction for the Querent or person for whom the consultation is made.",
    meaning_rev: "Truth, loyalty, liberty; but the readings vary and include mistakes, imperfections, etc.",
    description: "A goodly personage has feasted to his heart's content, and abundant refreshment of wine is on the arched counter behind him, seeming to indicate that the future is also assured. The picture offers the",
  },
  "Ten of Cups": {
    meaning_up: "Contentment, repose of the entire heart; the perfection of that state; also perfection of human love and friendship; if with several picture-cards, a person who is taking charge of the Querent's interests; also the town, village or country inhabited by the Querent.",
    meaning_rev: "Repose of the false heart, indignation, violence.",
    description: "Appearance of Cups in a rainbow; it is contemplated in wonder and ecstacy by a man and woman below, evidently husband and wife. His right arm is about her; his left is raised upward; she raises her ri",
  },
  "Page of Pentacles": {
    meaning_up: "Application, study, scholarship, reflection another reading says news, messages and the bringer thereof; also rule, management.",
    meaning_rev: "Prodigality, dissipation, liberality, luxury; unfavourable news.",
    description: "A youthful figure, looking intently at the pentacle which hovers over his raised hands. He moves slowly, insensible of that which is about him.",
  },
  "Knight of Pentacles": {
    meaning_up: "Utility, serviceableness, interest, responsibility, rectitude-all on the normal and external plane.",
    meaning_rev: "inertia, idleness, repose of that kind, stagnation; also placidity, discouragement, carelessness.",
    description: "He rides a slow, enduring, heavy horse, to which his own aspect corresponds. He exhibits his symbol, but does not look therein.",
  },
  "Queen of Pentacles": {
    meaning_up: "Opulence, generosity, magnificence, security, liberty.",
    meaning_rev: "Evil, suspicion, suspense, fear, mistrust.",
    description: "The face suggests that of a dark woman, whose qualities might be summed up in the idea of greatness of soul; she has also the serious cast of intelligence; she contemplates her symbol and may see worl",
  },
  "King of Pentacles": {
    meaning_up: "Valour, realizing intelligence, business and normal intellectual aptitude, sometimes mathematical gifts and attainments of this kind; success in these paths.",
    meaning_rev: "Vice, weakness, ugliness, perversity, corruption, peril.",
    description: "The figure calls for no special description the face is rather dark, suggesting also courage, but somewhat lethargic in tendency. The bull's head should be noted as a recurrent symbol on the throne. T",
  },
  "Ace of Pentacles": {
    meaning_up: "Perfect contentment, felicity, ecstasy; also speedy intelligence; gold.",
    meaning_rev: "The evil side of wealth, bad intelligence; also great riches. In any case it shews prosperity, comfortable material conditions, but whether these are of advantage to the possessor will depend on whether the card is reversed or not.",
    description: "A hand--issuing, as usual, from a cloud--holds up a pentacle.",
  },
  "Two of Pentacles": {
    meaning_up: "On the one hand it is represented as a card of gaiety, recreation and its connexions, which is the subject of the design; but it is read also as news and messages in writing, as obstacles, agitation, trouble, embroilment.",
    meaning_rev: "Enforced gaiety, simulated enjoyment, literal sense, handwriting, composition, letters of exchange.",
    description: "A young man, in the act of dancing, has a pentacle in either hand, and they are joined by that endless cord which is like the number 8 reversed.",
  },
  "Three of Pentacles": {
    meaning_up: "Métier, trade, skilled labour; usually, however, regarded as a card of nobility, aristocracy, renown, glory.",
    meaning_rev: "Mediocrity, in work and otherwise, puerility, pettiness, weakness.",
    description: "A sculptor at his work in a monastery. Compare the design which illustrates the Eight of Pentacles. The apprentice or amateur therein has received his reward and is now at work in earnest.",
  },
  "Four of Pentacles": {
    meaning_up: "The surety of possessions, cleaving to that which one has, gift, legacy, inheritance.",
    meaning_rev: "Suspense, delay, opposition.",
    description: "A crowned figure, having a pentacle over his crown, clasps another with hands and arms; two pentacles are under his feet. He holds to that which he has.",
  },
  "Five of Pentacles": {
    meaning_up: "The card foretells material trouble above all, whether in the form illustrated--that is, destitution--or otherwise. For some cartomancists, it is a card of love and lovers-wife, husband, friend, mistress; also concordance, affinities. These alternatives cannot be harmonized.",
    meaning_rev: "Disorder, chaos, ruin, discord, profligacy.",
    description: "Two mendicants in a snow-storm pass a lighted casement.",
  },
  "Six of Pentacles": {
    meaning_up: "Presents, gifts, gratification another account says attention, vigilance now is the accepted time, present prosperity, etc.",
    meaning_rev: "Desire, cupidity, envy, jealousy, illusion.",
    description: "A person in the guise of a merchant weighs money in a pair of scales and distributes it to the needy and distressed. It is a testimony to his own success in life, as well as to his goodness of heart.",
  },
  "Seven of Pentacles": {
    meaning_up: "These are exceedingly contradictory; in the main, it is a card of money, business, barter; but one reading gives altercation, quarrels--and another innocence, ingenuity, purgation.",
    meaning_rev: "Cause for anxiety regarding money which it may be proposed to lend.",
    description: "A young man, leaning on his staff, looks intently at seven pentacles attached to a clump of greenery on his right; one would say that these were his treasures and that his heart was there.",
  },
  "Eight of Pentacles": {
    meaning_up: "Work, employment, commission, craftsmanship, skill in craft and business, perhaps in the preparatory stage.",
    meaning_rev: "Voided ambition, vanity, cupidity, exaction, usury. It may also signify the possession of skill, in the sense of the ingenious mind turned to cunning and intrigue.",
    description: "An artist in stone at his work, which he exhibits in the form of trophies.",
  },
  "Nine of Pentacles": {
    meaning_up: "Prudence, safety, success, accomplishment, certitude, discernment.",
    meaning_rev: "Roguery, deception, voided project, bad faith.",
    description: "A woman, with a bird upon her wrist, stands amidst a great abundance of grapevines in the garden of a manorial house. It is a wide domain, suggesting plenty in all things. Possibly it is her own posse",
  },
  "Ten of Pentacles": {
    meaning_up: "Gain, riches; family matters, archives, extraction, the abode of a family.",
    meaning_rev: "Chance, fatality, loss, robbery, games of hazard; sometimes gift, dowry, pension.",
    description: "A man and woman beneath an archway which gives entrance to a house and domain. They are accompanied by a child, who looks curiously at two dogs accosting an ancient personage seated in the foreground.",
  },
  "Page of Swords": {
    meaning_up: "Authority, overseeing, secret service, vigilance, spying, examination, and the qualities thereto belonging.",
    meaning_rev: "More evil side of these qualities; what is unforeseen, unprepared state; sickness is also intimated.",
    description: "A lithe, active figure holds a sword upright in both hands, while in the act of swift walking. He is passing over rugged land, and about his way the clouds are collocated wildly. He is alert and lithe",
  },
  "Knight of Swords": {
    meaning_up: "Skill, bravery, capacity, defence, address, enmity, wrath, war, destruction, opposition, resistance, ruin. There is therefore a sense in which the card signifies death, but it carries this meaning only in its proximity to other cards of fatality.",
    meaning_rev: "Imprudence, incapacity, extravagance.",
    description: "He is riding in full course, as if scattering his enemies. In the design he is really a prototypical hero of romantic chivalry. He might almost be Galahad, whose sword is swift and sure because he is ",
  },
  "Queen of Swords": {
    meaning_up: "Widowhood, female sadness and embarrassment, absence, sterility, mourning, privation, separation.",
    meaning_rev: "Malice, bigotry, artifice, prudery, bale, deceit.",
    description: "Her right hand raises the weapon vertically and the hilt rests on an arm of her royal chair the left hand is extended, the arm raised her countenance is severe but chastened; it suggests familiarity w",
  },
  "King of Swords": {
    meaning_up: "Whatsoever arises out of the idea of judgment and all its connexions-power, command, authority, militant intelligence, law, offices of the crown, and so forth.",
    meaning_rev: "Cruelty, perversity, barbarity, perfidy, evil intention.",
    description: "He sits in judgment, holding the unsheathed sign of his suit. He recalls, of course, the conventional Symbol of justice in the Trumps Major, and he may represent this virtue, but he is rather the powe",
  },
  "Ace of Swords": {
    meaning_up: "Triumph, the excessive degree in everything, conquest, triumph of force. It is a card of great force, in love as well as in hatred. The crown may carry a much higher significance than comes usually within the sphere of fortune-telling.",
    meaning_rev: "The same, but the results are disastrous; another account says--conception, childbirth, augmentation, multiplicity.",
    description: "A hand issues from a cloud, grasping as word, the point of which is encircled by a crown.",
  },
  "Two of Swords": {
    meaning_up: "Conformity and the equipoise which it suggests, courage, friendship, concord in a state of arms; another reading gives tenderness, affection, intimacy. The suggestion of harmony and other favourable readings must be considered in a qualified manner, as Swords generally are not symbolical of beneficent forces in human affairs.",
    meaning_rev: "Imposture, falsehood, duplicity, disloyalty.",
    description: "A hoodwinked female figure balances two swords upon her shoulders.",
  },
  "Three of Swords": {
    meaning_up: "Removal, absence, delay, division, rupture, dispersion, and all that the design signifies naturally, being too simple and obvious to call for specific enumeration.",
    meaning_rev: "Mental alienation, error, loss, distraction, disorder, confusion.",
    description: "Three swords piercing a heart; cloud and rain behind.",
  },
  "Four of Swords": {
    meaning_up: "Vigilance, retreat, solitude, hermit's repose, exile, tomb and coffin. It is these last that have suggested the design.",
    meaning_rev: "Wise administration, circumspection, economy, avarice, precaution, testament.",
    description: "The effigy of a knight in the attitude of prayer, at full length upon his tomb.",
  },
  "Five of Swords": {
    meaning_up: "Degradation, destruction, revocation, infamy, dishonour, loss, with the variants and analogues of these.",
    meaning_rev: "The same; burial and obsequies.",
    description: "A disdainful man looks after two retreating and dejected figures. Their swords lie upon the ground. He carries two others on his left shoulder, and a third sword is in his right hand, point to earth. ",
  },
  "Six of Swords": {
    meaning_up: "Journey by water, route, way, envoy, commissionary, expedient.",
    meaning_rev: "Declaration, confession, publicity; one account says that it is a proposal of love.",
    description: "A ferryman carrying passengers in his punt to the further shore. The course is smooth, and seeing that the freight is light, it may be noted that the work is not beyond his strength.",
  },
  "Seven of Swords": {
    meaning_up: "Design, attempt, wish, hope, confidence; also quarrelling, a plan that may fail, annoyance. The design is uncertain in its import, because the significations are widely at variance with each other.",
    meaning_rev: "Good advice, counsel, instruction, slander, babbling.",
    description: "A man in the act of carrying away five swords rapidly; the two others of the card remain stuck in the ground. A camp is close at hand.",
  },
  "Eight of Swords": {
    meaning_up: "Bad news, violent chagrin, crisis, censure, power in trammels, conflict, calumny; also sickness.",
    meaning_rev: "Disquiet, difficulty, opposition, accident, treachery; what is unforeseen; fatality.",
    description: "A woman, bound and hoodwinked, with the swords of the card about her. Yet it is rather a card of temporary durance than of irretrievable bondage.",
  },
  "Nine of Swords": {
    meaning_up: "Death, failure, miscarriage, delay, deception, disappointment, despair.",
    meaning_rev: "Imprisonment, suspicion, doubt, reasonable fear, shame.",
    description: "One seated on her couch in lamentation, with the swords over her. She is as one who knows no sorrow which is like unto hers. It is a card of utter desolation.",
  },
  "Ten of Swords": {
    meaning_up: "Whatsoever is intimated by the design; also pain, affliction, tears, sadness, desolation. It is not especially a card of violent death.",
    meaning_rev: "Advantage, profit, success, favour, but none of these are permanent; also power and authority.",
    description: "A prostrate figure, pierced by all the swords belonging to the card.",
  },
};

export function getRWSMeaning(cardNameEn: string): RWSMeaning | undefined {
  return rwsMeanings[cardNameEn];
}
