// Each production supplies the default plot or episode reference for its events.
// Year numbers are signed (BCE is negative). Use null when a year cannot be placed.
// Events with the same start year retain the order below.
const plot = (article, section) => ({
  label: section === 'Episodes' ? 'Episode guide' : 'Plot summary',
  name: decodeURIComponent(article).replaceAll('_', ' '),
  url: 'https://en.wikipedia.org/wiki/' + article + '#' + section
})

function production(id, article, entries, section = 'Plot') {
  return entries.map(({ alsoIn = [], references = [], ...entry }) => ({
    ...entry,
    productionIds: [id, ...alsoIn],
    sources: [plot(article, section), ...references]
  }))
}

function event(id, year, title, snippet, details = {}) {
  return { id, year, title, snippet, ...details }
}

const approximate = { approximate: true }
const outside = { outsideTime: true }
const timeline = {
  label: 'Story dates',
  url: 'https://www.thepopverse.com/marvel-mcu-timeline-cinematic-universe-studios-order-phase-6-5-4-3-2-1-order'
}
const eternalsScenes = {
  references: [{ label: 'Scene dates', url: 'https://mculocationscout.com/movies/eternals-2021/' }]
}

export const events = [
  ...production('tt13968252', 'Eyes_of_Wakanda', [
    event('noni-pursues-the-lion', -1260, 'Noni hunts the Lion', 'Wakanda sends Noni to Crete to recover stolen technology from a former War Dog who has built a force of his own.'),
    event('memnon-in-troy', -1200, 'A War Dog fights at Troy', 'Disguised as Memnon, the Wakandan agent B’Kai searches for vibranium among the Greeks and Trojans.'),
    event('jorani-follows-basha', 1400, 'An Iron Fist follows a stolen artifact', 'Basha takes a dragon statuette from China to recover its vibranium tongue. Jorani follows him all the way to Wakanda.'),
    event('the-axe-at-adwa', 1896, 'Tafari leaves an axe at Adwa', 'A Black Panther from the future persuades Tafari and Kuda to leave a vibranium axe in Ethiopia so a later king can learn from its discovery.')
  ], 'Episodes'),

  ...production('tt0458339', 'Captain_America:_The_First_Avenger', [
    event('schmidt-steals-the-tesseract', 1942, 'Red Skull takes the Tesseract', 'Johann Schmidt raids a church in Tønsberg and takes the Tesseract for Hydra’s weapons program.'),
    event('steve-tries-to-enlist', 1943, 'Steve Rogers tries to enlist', 'Repeatedly turned away for his health, Steve gets another chance when Abraham Erskine hears him explain why he wants to serve.'),
    event('project-rebirth', 1943, 'Steve becomes a super soldier', 'Erskine and Howard Stark transform Steve through Project Rebirth. A Hydra assassin kills Erskine before the treatment can be repeated.'),
    event('captain-america-war-bond-tour', 1943, 'Captain America goes on tour', 'Steve puts on the Captain America costume to sell war bonds and performs for troops overseas.'),
    event('steve-rescues-the-107th', 1943, 'Steve rescues Bucky and the prisoners', 'Steve infiltrates a Hydra facility in Austria, frees Bucky Barnes and other captured soldiers, and confronts Red Skull.'),
    event('howling-commandos-campaign', 1943, 'The Howling Commandos take on Hydra', 'With a new vibranium shield, Steve leads Bucky and the other Commandos in a campaign against Hydra facilities.', { endYear: 1945 }),
    event('bucky-falls-from-the-train', 1945, 'Bucky falls from a train', 'The Commandos capture Arnim Zola on a mountain railway. Bucky falls into a ravine during the operation.'),
    event('red-skull-vanishes', 1945, 'Steve fights Red Skull aboard the Valkyrie', 'Steve boards Hydra’s bomber and battles Schmidt. The Tesseract opens a portal that takes Schmidt away.'),
    event('steve-crashes-in-the-arctic', 1945, 'Steve disappears in the Arctic', 'Steve puts the bomber down in the ice to prevent its weapons from reaching American cities. Howard Stark later recovers the Tesseract.'),
    event('steve-awakens', 2011, 'Steve wakes up in modern New York', 'Steve escapes a mocked-up 1940s hospital room into Times Square, where Nick Fury explains how long he was frozen.', {
      approximate: true,
      references: [timeline]
    })
  ]),

  ...production('tt3067038', 'Agent_Carter_(film)', [
    event('peggy-retrieves-zodiac', 1946, 'Peggy Carter recovers Zodiac', 'Peggy takes an SSR field assignment alone and retrieves the Zodiac. Howard Stark later recruits her to help lead S.H.I.E.L.D.')
  ]),

  ...production('tt4154664', 'Captain_Marvel_(film)', [
    event('carol-absorbs-engine-energy', 1989, 'Carol Danvers absorbs the engine’s energy', 'After Yon-Rogg shoots Mar-Vell, Carol destroys the light-speed engine and absorbs its energy. The Kree take her away.'),
    event('carol-meets-nick-fury', 1995, 'Carol and Nick Fury investigate Project Pegasus', 'A Skrull pursuit brings Carol to Earth. With Fury and Maria Rambeau, she learns she was a human test pilot before the Kree took her.'),
    event('carol-protects-the-skrull-refugees', 1995, 'Carol protects the Skrull refugees', 'Carol discovers Talos is trying to reunite with his family, breaks free of Kree control, and leaves Earth to help the refugees find a home.'),
    event('fury-names-the-avengers', 1995, 'Fury takes a name from Carol', 'Fury starts drafting a plan to recruit other heroes and names the initiative after Carol’s old call sign.')
  ]),

  ...production('tt0371746', 'Iron_Man_(2008_film)', [
    event('tony-builds-mark-i', 2008, 'Tony Stark builds armor in captivity', 'Held by the Ten Rings in Afghanistan, Tony and fellow captive Ho Yinsen build a miniature arc reactor and the first Iron Man suit.'),
    event('tony-stops-making-weapons', 2008, 'Tony shuts down Stark’s weapons business', 'Back home, Tony revises his armor and discovers that Stark weapons are still reaching the Ten Rings.'),
    event('tony-reveals-iron-man', 2008, 'Tony reveals he is Iron Man', 'After defeating Obadiah Stane, Tony abandons his prepared cover story and claims responsibility for the armored hero in public.'),
    event('fury-introduces-avengers-initiative', 2008, 'Fury approaches Tony about the Avengers', 'Nick Fury visits Tony at home to tell him about the Avengers Initiative.')
  ]),

  ...production('tt1228705', 'Iron_Man_2', [
    event('vanko-attacks-at-monaco', 2010, 'Ivan Vanko attacks Tony at Monaco', 'Vanko uses weapons powered by his own arc reactor against Tony during the Grand Prix. Justin Hammer later recruits him to build military hardware.'),
    event('tony-creates-a-new-element', 2010, 'Tony replaces his failing reactor core', 'With clues left by Howard Stark, Tony makes a new element that can power his reactor without poisoning him.'),
    event('stark-expo-drone-attack', 2010, 'Iron Man and War Machine stop Vanko’s drones', 'Vanko takes control of Hammer’s drones and Rhodey’s armor during the Stark Expo. After Natasha restores Rhodey’s control, he and Tony fight together.')
  ]),

  ...production('tt0800080', 'The_Incredible_Hulk_(film)', [
    event('banner-gamma-accident', 2005, 'Bruce Banner becomes the Hulk', 'A gamma experiment intended to recreate a super-soldier treatment changes Banner, who goes on the run after injuring Betty Ross and others.', approximate),
    event('ross-tracks-banner-to-brazil', 2010, 'Ross tracks Banner to Brazil', 'A contamination incident exposes Banner’s location. He flees a military team and heads back to the United States seeking a cure.'),
    event('hulk-fights-abomination', 2010, 'The Hulk fights Abomination in Harlem', 'Emil Blonsky forces Samuel Sterns to give him Banner’s blood. The resulting transformation leads to a fight with the Hulk in Harlem.')
  ]),

  ...production('tt2011109', 'Marvel_One-Shots', [
    event('coulson-gas-station', 2010, 'Coulson interrupts a robbery', 'On his way to investigate Mjolnir, Phil Coulson stops at a gas station and disarms two robbers.')
  ], 'A_Funny_Thing_Happened_on_the_Way_to_Thor%27s_Hammer_(2011)'),

  ...production('tt0800369', 'Thor_(film)', [
    event('odin-finds-loki', 965, 'Odin finds Loki after the Frost Giant war', 'After fighting Laufey’s forces, Odin takes home an abandoned Frost Giant infant and raises him as his son.'),
    event('thor-banished-to-earth', 2010, 'Odin banishes Thor to Earth', 'Thor’s attack on Jotunheim costs him his powers and his place in Asgard. Jane Foster and her team find him in New Mexico.'),
    event('thor-earns-mjolnir', 2010, 'Thor becomes worthy of Mjolnir', 'Thor offers his life to protect the town from the Destroyer. The hammer returns to him and restores his powers.'),
    event('thor-breaks-the-bifrost', 2010, 'Thor destroys the Bifrost', 'Thor breaks the bridge to keep Loki from destroying Jotunheim. Loki falls away from the bridge and is presumed lost.')
  ]),

  ...production('tt2011118', 'Marvel_One-Shots', [
    event('coulson-keeps-blonsky-out', 2010, 'Coulson keeps Blonsky out of the Avengers', 'Coulson and Sitwell send Tony Stark to irritate General Ross and make sure Ross refuses to release Blonsky.', {
      alsoIn: ['tt0800080'],
      references: [plot('The_Incredible_Hulk_(film)', 'Plot'), timeline]
    })
  ], 'The_Consultant_(2011)'),

  ...production('tt0848228', 'The_Avengers_(2012_film)', [
    event('loki-takes-the-tesseract', 2012, 'Loki steals the Tesseract from S.H.I.E.L.D.', 'Loki arrives through a portal, takes the Tesseract, and uses his scepter to bring Clint Barton and Erik Selvig under his control.'),
    event('coulson-dies-on-the-helicarrier', 2012, 'Loki kills Coulson', 'During an attack on the S.H.I.E.L.D. helicarrier, Loki stabs Coulson. His death helps bring the divided heroes together.'),
    event('battle-of-new-york', 2012, 'The Avengers repel the Chitauri', 'The Avengers assemble in Manhattan. Tony diverts a nuke through the portal and Natasha closes it with Loki’s scepter.', {
      alsoIn: ['tt10160804'],
      references: [plot('Hawkeye_(miniseries)', 'Episodes')]
    }),
    event('thor-takes-loki-to-asgard', 2012, 'Thor returns Loki and the Tesseract to Asgard', 'With the invasion stopped, Thor takes Loki back to face Asgardian justice and removes the Tesseract from Earth.')
  ]),

  ...production('tt2247732', 'Item_47', [
    event('item-47-robberies', 2012, 'Two civilians use a Chitauri weapon', 'Bennie and Claire rob banks with equipment recovered after the Battle of New York. Sitwell intercepts them and recruits them for S.H.I.E.L.D.')
  ]),

  ...production('tt1981115', 'Thor:_The_Dark_World', [
    event('bor-hides-the-aether', -2988, 'Bor hides the Aether', 'Asgard defeats Malekith’s forces. Odin’s father Bor hides the Aether to keep it from the Dark Elves.', approximate),
    event('jane-becomes-aether-host', 2013, 'Jane Foster becomes the Aether’s host', 'An anomaly in London leads Jane to the Aether. Thor takes her to Asgard, drawing Malekith to the palace.'),
    event('frigga-dies-defending-jane', 2013, 'Frigga dies defending Jane', 'Frigga hides Jane from the Dark Elves and is killed during their attack. Thor enlists Loki to take Jane away from Asgard.'),
    event('thor-stops-malekith', 2013, 'Thor stops Malekith at the Convergence', 'Thor and his allies use the shifting portals around Greenwich to foil Malekith. The Asgardians entrust the Aether to the Collector.'),
    event('loki-takes-odins-place', 2013, 'Loki takes Odin’s place', 'After faking his death, Loki returns to Asgard disguised as Odin and sits on the throne.')
  ]),

  ...production('tt1300854', 'Iron_Man_3', [
    event('tony-dismisses-killian', 1999, 'Tony dismisses Aldrich Killian', 'At a New Year’s Eve conference in Bern, Tony leaves Killian waiting and meets Maya Hansen, who is studying Extremis.'),
    event('stark-home-destroyed', 2013, 'Tony’s home is attacked', 'After Happy Hogan is injured, Tony publicly challenges the Mandarin. Gunships destroy his Malibu home and force him to flee.'),
    event('mandarin-exposed-as-trevor', 2013, 'Tony exposes the Mandarin imposture', 'Tony finds Trevor Slattery playing the Mandarin on camera and learns that Killian is using the persona to cover up Extremis failures.'),
    event('pepper-defeats-killian', 2013, 'Pepper defeats Killian', 'Pepper survives an apparent fall through Extremis, saves Tony from Killian, and later has the treatment reversed.')
  ]),

  ...production('tt3438640', 'All_Hail_the_King', [
    event('trevor-taken-from-prison', 2014, 'The Ten Rings break Trevor out of prison', 'A supposed documentarian reveals his allegiance to the Ten Rings and takes Trevor to face the leader whose identity he borrowed.', approximate)
  ]),

  ...production('tt1843866', 'Captain_America:_The_Winter_Soldier', [
    event('bucky-stays-with-steve', 1936, 'Bucky offers Steve a home after his mother’s funeral', 'After Sarah Rogers dies, Bucky tells Steve he can stay with him and that he does not have to face the loss alone.', {
      approximate: true,
      references: [{ label: 'Flashback date', url: 'https://trustory.fm/marvelmovieminute/buckys-nuke-and-pave-catws-minutes-91-95/' }]
    }),
    event('steve-rescues-lemurian-star-hostages', 2014, 'Steve boards the Lemurian Star', 'During a hostage rescue, Natasha retrieves classified S.H.I.E.L.D. data under orders from Nick Fury.'),
    event('hydra-exposed-inside-shield', 2014, 'Steve and Natasha expose Hydra inside S.H.I.E.L.D.', 'Arnim Zola’s preserved intelligence reveals Hydra’s infiltration. Steve also learns the Winter Soldier is Bucky Barnes.'),
    event('project-insight-destroyed', 2014, 'Project Insight falls', 'Steve, Sam, and Natasha stop the targeting helicarriers. Bucky pulls Steve out of the Potomac and disappears.')
  ]),

  ...production('tt2015381', 'Guardians_of_the_Galaxy_(film)', [
    event('quill-taken-from-earth', 1988, 'Peter Quill is taken from Earth', 'Peter runs outside after his mother’s death and is abducted by Yondu’s Ravagers.'),
    event('quill-steals-the-orb', 2014, 'Quill takes the Orb from Morag', 'Quill takes the Orb ahead of Ronan’s forces. His attempt to sell it on Xandar brings him together with Gamora, Rocket, and Groot.'),
    event('guardians-break-out-of-the-kyln', 2014, 'The Guardians escape the Kyln', 'The prisoners work with Drax to escape, then learn from the Collector that the Orb contains the Power Stone.'),
    event('guardians-save-xandar', 2014, 'The Guardians stop Ronan on Xandar', 'Groot sacrifices himself to shield his friends. The others share the strain of holding the Power Stone, defeat Ronan, and leave the stone with the Nova Corps.')
  ]),

  ...production('tt13623148-s1', 'I_Am_Groot', [
    event('baby-groot-leaves-his-pot', 2014, 'Baby Groot takes his first steps', 'A replacement plant irritates Groot enough to climb out of his pot and move around under his own power.')
  ], 'Episodes'),

  ...production('tt3896198', 'Guardians_of_the_Galaxy_Vol._2', [
    event('ego-plants-earth-seed', 1980, 'Ego plants a seed on Earth', 'While seeing Meredith Quill in Missouri, Ego shows her the plant that will later serve his Expansion.'),
    event('quill-meets-ego', 2014, 'Peter meets his father, Ego', 'After the Guardians escape the Sovereign, Ego takes Peter, Gamora, and Drax to his planet and teaches Peter to use his Celestial abilities.'),
    event('guardians-stop-egos-expansion', 2014, 'The Guardians stop Ego’s Expansion', 'Peter turns on Ego after learning what he did to Meredith. Groot destroys Ego’s core, and Yondu gives up his life to get Peter off the planet.'),
    event('sovereign-create-adam', 2014, 'Ayesha prepares Adam Warlock', 'After the Sovereign lose their fleet, Ayesha reveals the cocoon of a being she intends to send against the Guardians.', approximate)
  ]),

  ...production('tt13623148-s1', 'I_Am_Groot', [
    event('groot-makes-a-family-portrait', 2014, 'Groot makes a portrait of the Guardians', 'Groot scavenges art supplies from the ship and shows Rocket the portrait he made after causing an onboard explosion.', approximate)
  ], 'Episodes'),

  ...production('tt13623148-s2', 'I_Am_Groot', [
    event('groot-finds-a-bird', 2014, 'Groot briefly adopts an alien bird', 'Groot hatches an egg on an icy world and tries to care for the creature until its family returns.', approximate),
    event('groot-visits-the-temple', 2014, 'Groot visits an ancient temple', 'The Watcher observes Groot making his way through a temple to a mysterious seed tied to a prophecy.', approximate)
  ], 'Episodes'),

  ...production('tt3322312-s1', 'Daredevil_season_1', [
    event('matt-loses-sight', null, 'An accident blinds Matt Murdock', 'A young Matt saves a pedestrian from a truck, but chemicals from the crash cost him his sight and heighten his other senses.'),
    event('nelson-murdock-defend-karen', 2015, 'Nelson and Murdock take Karen Page’s case', 'Matt and Foggy launch their law practice and defend Karen, who was framed after uncovering suspicious payments.', approximate),
    event('fisk-kills-ben-urich', 2015, 'Wilson Fisk kills Ben Urich', 'After Ben and Karen investigate Fisk’s childhood, Fisk confronts the reporter in his home and kills him.', approximate),
    event('daredevil-stops-fisks-escape', 2015, 'Daredevil delivers Fisk to the police', 'Matt defeats Fisk in a new armored suit after Fisk’s people spring him from federal custody.', approximate)
  ], 'Episodes'),

  ...production('tt2357547-s1', 'Jessica_Jones_season_1', [
    event('jessica-breaks-kilgraves-control', null, 'Jessica breaks free of Kilgrave', 'Kilgrave makes Jessica kill Reva Connors. Jessica breaks his control after the killing, leaving Kilgrave to be struck by a bus.', {
      alsoIn: ['tt3322314-s1'],
      references: [plot('Luke_Cage_season_1', 'Episodes')]
    }),
    event('jessica-tracks-hope', 2015, 'Jessica finds Hope under Kilgrave’s control', 'A missing-person case leads Jessica back to Kilgrave. Hope is arrested after he orders her to kill her parents.', approximate),
    event('jessica-kills-kilgrave', 2015, 'Jessica ends Kilgrave’s control', 'At the docks, Jessica pretends that Kilgrave can still control her and uses the opening to kill him.', approximate)
  ], 'Episodes'),

  ...production('tt2395427', 'Avengers:_Age_of_Ultron', [
    event('avengers-raid-strucker', 2015, 'The Avengers raid Hydra in Sokovia', 'The Avengers recover Loki’s scepter from Baron Strucker’s facility and encounter Wanda and Pietro Maximoff.'),
    event('ultron-awakens', 2015, 'Ultron turns against the Avengers', 'Tony and Bruce use the intelligence inside the scepter in their peacekeeping project. Ultron awakens, attacks the team, and escapes.'),
    event('vision-awakens', 2015, 'Vision comes to life', 'The Avengers intercept Ultron’s synthetic body. Tony and Bruce upload J.A.R.V.I.S., and Thor helps bring Vision to life.'),
    event('sokovia-falls', 2015, 'The Avengers evacuate Sokovia', 'Ultron lifts part of Sokovia into the air. The Avengers evacuate civilians and destroy the city section, but Pietro dies protecting Clint and a child.'),
    event('new-avengers-team', 2015, 'A new Avengers team forms', 'Steve and Natasha prepare to train Vision, Wanda, Sam Wilson, and Rhodey at the new compound.')
  ]),

  ...production('tt0478970', 'Ant-Man_(film)', [
    event('hank-quits-shield', 1989, 'Hank Pym resigns from S.H.I.E.L.D.', 'Hank walks out after learning that S.H.I.E.L.D. is trying to reproduce his shrinking technology.'),
    event('scott-steals-ant-man-suit', 2015, 'Scott Lang steals the Ant-Man suit', 'Scott breaks into Hank’s safe and finds a suit that lets him shrink. Hank reveals that he arranged the test.'),
    event('scott-defeats-yellowjacket', 2015, 'Scott stops Yellowjacket', 'Darren Cross goes after Cassie. Scott goes subatomic to disable his armor and survives a trip into the Quantum Realm.'),
    event('hope-receives-wasp-suit', 2015, 'Hank shows Hope the Wasp suit', 'Hank reveals that he and Janet had been working on a suit for Hope and entrusts her with it.')
  ]),

  ...production('tt3322312-s2', 'Daredevil_season_2', [
    event('daredevil-encounters-punisher', 2015, 'Daredevil encounters the Punisher', 'Matt investigates attacks on criminal gangs and crosses paths with Frank Castle, who is hunting those he holds responsible for his family’s death.', approximate),
    event('frank-castle-trial', 2015, 'Frank Castle goes on trial', 'Nelson and Murdock defend Frank, but Frank undermines the case in court and is sent to prison, where he meets Fisk.', approximate),
    event('elektra-dies-fighting-the-hand', 2015, 'Elektra dies fighting the Hand', 'Elektra takes a fatal blow meant for Matt. After the burial, the Hand retrieves her body.', approximate)
  ], 'Episodes'),

  ...production('tt3322314-s1', 'Luke_Cage_season_1', [
    event('seagate-experiment-gives-luke-powers', null, 'The Seagate experiment gives Luke his powers', 'A prison experiment meant to save Carl Lucas leaves him with extraordinary strength and nearly impenetrable skin. He escapes and becomes Luke Cage.'),
    event('pops-killed-in-harlem', 2015, 'Pop is killed in Harlem', 'A shooting at Pop’s barbershop pushes Luke into a public fight against Cottonmouth’s operation.', approximate),
    event('mariah-kills-cottonmouth', 2015, 'Mariah kills Cottonmouth', 'Mariah kills her cousin Cornell after an argument at Harlem’s Paradise. Shades helps turn suspicion toward Luke.', approximate),
    event('luke-defeats-diamondback', 2015, 'Luke defeats Diamondback', 'Luke fights his half-brother Willis Stryker in Harlem. Authorities then take Luke into custody over his escape from Seagate.', approximate)
  ], 'Episodes'),

  ...production('tt3322310-s1', 'Iron_Fist_season_1', [
    event('danny-returns-to-rand', 2016, 'Danny Rand returns to New York', 'Presumed dead since a childhood plane crash, Danny comes home from K’un-Lun and tries to reclaim his place at Rand Enterprises.', approximate),
    event('danny-learns-colleen-alliance', 2016, 'Danny learns who trained Colleen', 'Danny discovers that Colleen’s teacher Bakuto leads a faction of the Hand. Colleen eventually turns against Bakuto and helps Danny.', approximate),
    event('kun-lun-disappears', 2016, 'Danny finds the entrance to K’un-Lun gone', 'After defeating Harold Meachum, Danny returns to the mountain with Colleen and finds bodies where the entrance should be.', approximate)
  ], 'Episodes'),

  ...production('tt4230076', 'The_Defenders_(miniseries)', [
    event('defenders-meet-at-midland-circle', 2016, 'The Defenders collide at Midland Circle', 'Matt, Jessica, Luke, and Danny arrive at the same building while pursuing separate investigations and fight off the Hand together.', approximate),
    event('elektra-takes-command-of-the-hand', 2016, 'Elektra seizes control of the Hand', 'Resurrected as the Black Sky, Elektra kills Alexandra and takes Danny to open a passage beneath Midland Circle.', approximate),
    event('midland-circle-collapse', 2016, 'Midland Circle collapses', 'The others escape with Danny while Matt stays behind with Elektra. The building comes down, and Matt later wakes in the care of nuns.', approximate)
  ], 'Episodes'),

  ...production('tt3498820', 'Captain_America:_Civil_War', [
    event('winter-soldier-kills-the-starks', 1991, 'The Winter Soldier kills Howard and Maria Stark', 'Hydra sends the brainwashed Bucky to intercept the Starks’ car and recover the super-soldier serum they are transporting.'),
    event('lagos-leads-to-sokovia-accords', 2016, 'The Lagos disaster leads to the Sokovia Accords', 'Civilians die during an Avengers mission in Lagos. Governments press the team to accept international oversight.'),
    event('tchaka-killed-in-vienna', 2016, 'A bombing kills King T’Chaka', 'Zemo frames Bucky for an attack at the United Nations signing of the Accords. T’Challa pursues Bucky to avenge his father.', {
      alsoIn: ['tt1825683'],
      references: [plot('Black_Panther_(film)', 'Plot')]
    }),
    event('avengers-split-at-leipzig', 2016, 'The Avengers fight at Leipzig airport', 'Tony recruits Peter Parker and tries to stop Steve’s team from leaving. Natasha lets Steve and Bucky go, and Rhodey is badly injured.', {
      alsoIn: ['tt2250912'],
      references: [plot('Spider-Man:_Homecoming', 'Plot')]
    }),
    event('zemo-breaks-the-avengers', 2016, 'Zemo shows Tony what happened to his parents', 'At the Siberian bunker, Zemo’s evidence turns Tony against Bucky and Steve. Steve leaves his shield behind after their fight.')
  ]),

  ...production('tt3480822', 'Black_Widow_(2021_film)', [
    event('natasha-and-yelena-flee-ohio', 1995, 'Natasha and Yelena flee Ohio', 'Alexei and Melina take the girls to Cuba after their cover is blown, and the Red Room takes custody of both children.'),
    event('yelena-breaks-red-room-control', 2016, 'Yelena breaks the Red Room’s control', 'A former Widow exposes Yelena to an antidote. Yelena gets the remaining vials to Natasha, who is on the run after the Accords.'),
    event('red-room-destroyed', 2016, 'Natasha and Yelena destroy the Red Room', 'Their former cover family reunites to infiltrate Dreykov’s flying base. Yelena helps free the Widows, and Natasha saves Antonia.'),
    event('val-sends-yelena-after-clint', 2024, 'Valentina sends Yelena after Clint Barton', 'Valentina visits Yelena at Natasha’s grave and gives her Clint as a target, claiming he is responsible for Natasha’s death.', approximate)
  ]),

  ...production('tt1825683', 'Black_Panther_(film)', [
    event('tchaka-kills-njobu', 1992, 'T’Chaka kills his brother in Oakland', 'T’Chaka confronts N’Jobu for helping an outsider steal vibranium. The encounter leaves N’Jobu dead and his son Erik behind.'),
    event('tchalla-crowned', 2016, 'T’Challa becomes king of Wakanda', 'After his father’s death, T’Challa returns to Wakanda and defeats M’Baku in ritual combat to claim the throne.'),
    event('killmonger-takes-wakandan-throne', 2016, 'Killmonger takes the throne', 'Erik uses his royal lineage to challenge T’Challa and orders vibranium weapons sent to operatives abroad.'),
    event('tchalla-opens-wakanda', 2016, 'T’Challa takes back the throne', 'T’Challa and his allies stop Killmonger’s shipments. Back in Oakland, T’Challa announces a Wakandan outreach center.')
  ]),

  ...production('tt2250912', 'Spider-Man:_Homecoming', [
    event('toomes-keeps-chitauri-technology', 2012, 'Adrian Toomes keeps salvaged Chitauri technology', 'Damage Control takes over cleanup after the Battle of New York. Toomes uses salvage he already collected to start an illegal weapons business.'),
    event('ferry-splits-in-two', 2016, 'Vulture’s weapons split a Staten Island ferry', 'Peter disrupts an arms deal aboard the ferry. Tony keeps the ship afloat and takes away Peter’s upgraded suit.'),
    event('peter-stops-vultures-heist', 2016, 'Peter stops Vulture’s cargo-plane heist', 'Peter stops Toomes from diverting an aircraft carrying Avengers equipment, then rescues him from the wreckage.'),
    event('peter-declines-avengers-membership', 2016, 'Peter turns down a place in the Avengers', 'Tony offers Peter a suit and a public Avengers debut. Peter chooses to stay in Queens, where May discovers his secret.')
  ]),

  ...production('tt5675620-s1', 'The_Punisher_season_1', [
    event('frank-teams-up-with-micro', 2016, 'Frank teams up with Micro', 'David Lieberman, a former NSA analyst in hiding, contacts Frank with evidence connecting their troubles to a covert operation in Afghanistan.', approximate),
    event('frank-exposes-agent-orange', 2016, 'Frank confronts Agent Orange', 'Frank uncovers the conspiracy behind his family’s murder. Billy Russo turns on William Rawlins after Rawlins has Frank tortured.', approximate),
    event('frank-injures-russo-at-carousel', 2016, 'Frank defeats Russo at the carousel', 'Frank confronts Billy where his family died, disfigures him, and leaves him alive to face the consequences.', approximate)
  ], 'Episodes'),

  ...production('tt1211837', 'Doctor_Strange_(2016_film)', [
    event('strange-injures-his-hands', 2016, 'Stephen Strange loses the use of his hands', 'A car crash damages Strange’s hands. When surgery fails to restore them, he follows a lead to Kamar-Taj.'),
    event('strange-trains-at-kamar-taj', 2016, 'Strange studies at Kamar-Taj', 'The Ancient One introduces Strange to sorcery. He learns to wield the Eye of Agamotto while Kaecilius attacks the Sanctums.', { endYear: 2017, approximate: true }),
    event('ancient-one-dies', 2017, 'The Ancient One dies', 'Kaecilius mortally wounds the Ancient One during the fight for the New York Sanctum. Strange and Mordo head to Hong Kong.', approximate),
    event('strange-bargains-with-dormammu', 2017, 'Strange bargains with Dormammu', 'Using the Time Stone, Strange traps himself and Dormammu in a loop until Dormammu agrees to leave Earth and take the zealots with him.', approximate)
  ]),

  ...production('tt2357547-s2', 'Jessica_Jones_season_2', [
    event('jessica-finds-alisa', 2017, 'Jessica learns her mother survived', 'Following clues about IGH and her own powers, Jessica discovers that the other survivor of the experiments is her mother, Alisa.', approximate),
    event('trish-kills-alisa', 2017, 'Trish kills Alisa', 'Jessica visits a Ferris wheel with her mother. Trish follows them and shoots Alisa, severing her relationship with Jessica.', approximate)
  ], 'Episodes'),

  ...production('tt3322314-s2', 'Luke_Cage_season_2', [
    event('bushmaster-challenges-luke', 2017, 'Bushmaster challenges Luke in Harlem', 'John McIver arrives seeking revenge on the Stokes family and proves strong enough to hurt Luke.', approximate),
    event('tilda-poisons-mariah', 2017, 'Tilda poisons Mariah in prison', 'After Mariah’s arrest, her daughter Tilda visits her and administers a fatal poison.', approximate),
    event('luke-inherits-harlems-paradise', 2017, 'Luke takes control of Harlem’s Paradise', 'Mariah leaves Luke the club. Luke uses it to exert control over Harlem’s gangs.', approximate)
  ], 'Episodes'),

  ...production('tt3322310-s2', 'Iron_Fist_season_2', [
    event('davos-takes-iron-fist', 2017, 'Davos takes the Iron Fist from Danny', 'Davos uses a ritual to steal Danny’s power and begins enforcing his own rules on Chinatown.', approximate),
    event('colleen-inherits-iron-fist', 2017, 'Colleen inherits the Iron Fist', 'Danny asks Colleen to take the power. She claims it from Davos and channels it through her sword to defend the neighborhood.', approximate)
  ], 'Episodes'),

  ...production('tt3322312-s3', 'Daredevil_season_3', [
    event('matt-recovers-at-the-convent', 2017, 'Matt recovers at the convent', 'Matt survives the collapse of Midland Circle and is cared for by Sister Maggie. He later learns that she is his mother.', approximate),
    event('fisk-installs-a-false-daredevil', 2017, 'Fisk sends out a false Daredevil', 'Fisk exploits a deal with the FBI and gets Benjamin Poindexter to attack people while wearing Daredevil’s armor.', approximate),
    event('matt-forces-fisk-back-to-prison', 2017, 'Matt forces Fisk back to prison', 'After the fight with Fisk and Poindexter, Matt secures Fisk’s surrender by threatening to expose Vanessa’s role in a murder.', approximate)
  ], 'Episodes'),

  ...production('tt3501632', 'Thor:_Ragnarok', [
    event('odin-dies-hela-returns', 2017, 'Odin dies and Hela returns', 'Thor and Loki find Odin in Norway. He tells them about their sister Hela before his death releases her from imprisonment.'),
    event('thor-fights-hulk-on-sakaar', 2017, 'Thor finds Hulk on Sakaar', 'The Grandmaster forces Thor into an arena fight with Hulk. Thor later recruits Hulk and Valkyrie to return to Asgard.'),
    event('ragnarok-destroys-asgard', 2017, 'Ragnarok destroys Asgard', 'Thor has Loki release Surtur to defeat Hela while the surviving Asgardians flee aboard a ship.'),
    event('sanctuary-intercepts-asgardians', 2018, 'Thanos intercepts the Asgardian refugees', 'The refugees encounter Sanctuary II. Thanos boards their ship, takes the Space Stone, and kills Heimdall and Loki.', {
      alsoIn: ['tt4154756'],
      references: [plot('Avengers:_Infinity_War', 'Plot')]
    })
  ]),

  ...production('tt5675620-s2', 'The_Punisher_season_2', [
    event('frank-protects-amy-bendix', 2018, 'Frank protects Amy Bendix', 'Frank intervenes when attackers corner Amy in a bar and goes on the run with her as John Pilgrim pursues them.', approximate),
    event('frank-finally-kills-russo', 2018, 'Frank kills Billy Russo', 'Russo tries to reach out after being gravely wounded. Frank finds him and ends their feud.', approximate),
    event('frank-spares-pilgrim', 2018, 'Frank lets Pilgrim return to his sons', 'Frank spares Pilgrim after learning why he has been after Amy, then helps her leave and returns to vigilantism.', approximate)
  ], 'Episodes'),

  ...production('tt2357547-s3', 'Jessica_Jones_season_3', [
    event('jessica-investigates-salinger', 2018, 'Jessica investigates Gregory Salinger', 'Jessica and Erik Gelden identify Salinger as a serial killer. Trish joins the hunt using the abilities she gained from Karl Malus’s treatment.', approximate),
    event('trish-kills-salinger', 2018, 'Trish kills Salinger', 'After Salinger murders Dorothy, Trish tracks him down and kills him following his arrest.', approximate),
    event('jessica-turns-trish-in', 2018, 'Jessica turns Trish in', 'Jessica stops Trish from fleeing and turns her over to authorities. Trish is sent to the Raft.', approximate)
  ], 'Episodes'),

  ...production('tt5095030', 'Ant-Man_and_the_Wasp', [
    event('janet-enters-quantum-realm', 1987, 'Janet van Dyne is lost in the Quantum Realm', 'Janet goes subatomic to disable a missile and cannot return to full size, leaving Hank to raise Hope.'),
    event('scott-contacts-janet', 2018, 'Scott receives a message from Janet', 'A vision convinces Hank and Hope that Scott made contact with Janet in the Quantum Realm. They enlist him to help bring her home.'),
    event('hank-rescues-janet', 2018, 'Hank brings Janet home', 'Hank reaches Janet in the Quantum Realm, and she returns to help stabilize Ava Starr’s condition.')
  ]),

  ...production('tt4154756', 'Avengers:_Infinity_War', [
    event('thanos-takes-gamora', 1995, 'Thanos takes Gamora from her home world', 'During an invasion of Gamora’s planet, Thanos separates her from her people and takes her in as his daughter.', { approximate: true, endYear: 1999, references: [timeline] }),
    event('maw-takes-strange', 2018, 'Ebony Maw takes Doctor Strange', 'Maw abducts Strange to get the Time Stone. Tony and Peter board his ship and eventually free Strange.'),
    event('thanos-sacrifices-gamora', 2018, 'Thanos sacrifices Gamora on Vormir', 'Red Skull tells Thanos what the Soul Stone costs. Thanos throws Gamora from the cliff and receives it.'),
    event('titan-ambush-fails', 2018, 'The ambush on Titan fails', 'The heroes nearly remove the gauntlet on Titan. Thanos breaks free, and Strange gives him the Time Stone to save Tony.'),
    event('thanos-snaps', 2018, 'Thanos completes the Snap', 'Thanos takes the Mind Stone from Vision in Wakanda and wipes out half of all life before retreating.', {
      alsoIn: ['tt4154796', 'tt5095030', 'tt6320628', 'tt10160804'],
      references: [plot('Avengers:_Endgame', 'Plot'), plot('Ant-Man_and_the_Wasp', 'Plot'), plot('Spider-Man:_Far_From_Home', 'Plot'), plot('Hawkeye_(miniseries)', 'Episodes')]
    })
  ]),

  ...production('tt5095030', 'Ant-Man_and_the_Wasp', [
    event('scott-stranded-by-the-snap', 2018, 'The Snap strands Scott in the Quantum Realm', 'Scott enters the Quantum Realm to gather particles for Ava. Hank, Janet, and Hope disappear before they can bring him back.')
  ]),

  ...production('tt4154664', 'Captain_Marvel_(film)', [
    event('carol-answers-the-pager', 2018, 'Carol answers Fury’s pager', 'Carol arrives at the Avengers compound after the Snap and asks the surviving Avengers where Fury is.', { approximate: true, references: [timeline] })
  ]),

  ...production('tt4154796', 'Avengers:_Endgame', [
    event('thor-kills-thanos', 2018, 'Thor kills Thanos after the Snap', 'Carol brings Tony and Nebula back to Earth. The surviving Avengers find Thanos, learn he has destroyed the Stones, and Thor kills him.'),
    event('scott-returns-with-time-heist-idea', 2023, 'Scott returns with the idea for a Time Heist', 'Freed from the Quantum Realm, Scott reunites with Cassie and asks the Avengers to use it to revisit the past.'),
    event('camp-lehigh-time-heist', 1970, 'Tony and Steve visit Camp Lehigh', 'When the New York raid fails, Tony and Steve jump farther back to obtain the Tesseract and more Pym particles.', { universe: 'Time Heist · Camp Lehigh branch' }),
    event('time-heist-loki-escapes', 2012, 'Loki escapes with the Tesseract', 'The Avengers’ attempt to retrieve the Space Stone goes wrong in New York, giving a variant of Loki the chance to escape.', {
      universe: 'Time Heist · New York branch',
      alsoIn: ['tt9140554-s1'],
      references: [plot('Loki_season_1', 'Episodes')]
    }),
    event('hulk-visits-the-ancient-one', 2012, 'Bruce borrows the Time Stone', 'The Ancient One agrees to entrust Bruce with the Stone after he explains Strange’s choice on Titan.', { universe: 'Time Heist · New York branch' }),
    event('thor-visits-frigga', 2013, 'Thor sees Frigga again', 'In Asgard, Thor speaks with his mother before her death while Rocket retrieves the Aether from Jane.', { universe: 'Time Heist · Asgard branch' }),
    event('thanos-discovers-time-heist', 2014, 'Thanos learns about the Time Heist', 'The older Nebula’s memories alert her earlier self and Thanos to the Avengers’ plan. Thanos sends the younger Nebula forward in her place.', { universe: 'Time Heist · Morag and Vormir branch' }),
    event('natasha-sacrifices-herself', 2014, 'Natasha sacrifices herself for the Soul Stone', 'Natasha gives her life on Vormir so Clint can return with the Soul Stone.', { universe: 'Time Heist · Morag and Vormir branch' }),
    event('bruce-reverses-the-snap', 2023, 'Bruce reverses the Snap', 'Bruce uses the recovered Stones to bring back the people who disappeared five years earlier.', {
      alsoIn: ['tt9140560', 'tt6320628', 'tt10160804'],
      references: [plot('WandaVision', 'Episodes'), plot('Spider-Man:_Far_From_Home', 'Plot'), plot('Hawkeye_(miniseries)', 'Episodes')]
    }),
    event('tony-defeats-thanos-and-his-army', 2023, 'Tony stops Thanos at the Avengers compound', 'The restored heroes join the battle against Thanos. Tony takes the Stones and wipes out Thanos’s army, sustaining fatal injuries.'),
    event('steve-passes-shield-to-sam', 2023, 'Steve gives his shield to Sam', 'After returning the Stones, an elderly Steve appears beside the lake and hands Sam the Captain America shield.')
  ]),

  ...production('tt9140554-s1', 'Loki_season_1', [
    event('loki-tests-the-apocalypse-rule', 79, 'Loki tests his theory in Pompeii', 'Loki tells people in Pompeii what is about to happen. The eruption wipes out the consequences, confirming his theory about how a variant can hide.'),
    event('tva-recruits-loki', null, 'Mobius recruits a Loki variant', 'After the TVA arrests Loki for escaping with the Tesseract, Mobius asks him to help track another variant.', outside),
    event('sylvie-bombs-sacred-timeline', null, 'Sylvie sends reset charges through the timeline', 'Sylvie distracts the TVA by sending stolen charges to many points in history, then breaks into its headquarters.', outside),
    event('lokis-reveal-false-time-keepers', null, 'Loki and Sylvie expose the Time-Keepers', 'Sylvie decapitates a Time-Keeper and discovers that it is an android. Ravonna prunes Loki, sending him to the Void.', outside),
    event('sylvie-kills-he-who-remains', null, 'Sylvie kills He Who Remains', 'At the Citadel, He Who Remains offers them control of the TVA. Sylvie kills him, and the timeline branches beyond the TVA’s control.', outside)
  ], 'Episodes'),

  ...production('tt10168312-s1', 'What_If...%3F_season_1', [
    event('peggy-becomes-captain-carter', 1943, 'Peggy Carter takes the super-soldier serum', 'When Steve is injured during the experiment, Peggy takes his place and later returns to fight Hydra as Captain Carter.', { universe: 'Captain Carter’s universe', approximate: true }),
    event('tchalla-joins-ravagers', 1988, 'The Ravagers take T’Challa instead of Peter Quill', 'Yondu’s crew takes a young T’Challa from Earth. As Star-Lord, he later leads the Ravagers on a mission to free prisoners from the Collector.', { universe: 'Star-Lord T’Challa universe', approximate: true }),
    event('zombie-outbreak-alternate', 2018, 'The quantum virus starts a zombie outbreak', 'Janet brings the infection back from the Quantum Realm. It spreads through the Avengers and drives survivors to look for a cure.', {
      universe: 'Marvel Zombies universe', approximate: true, alsoIn: ['tt16027014'],
      references: [plot('Marvel_Zombies_(TV_series)', 'Episodes')]
    }),
    event('strange-supreme-loses-his-universe', null, 'Strange Supreme loses his universe', 'Strange tries to reverse Christine’s death and consumes magical beings for power. The changes collapse his reality.', { universe: 'Strange Supreme’s universe' }),
    event('ultron-takes-the-infinity-stones', null, 'Ultron takes the Infinity Stones', 'In a universe where Ultron secures the synthetic body, he destroys much of life and uses the Stones to reach other realities.', { universe: 'Infinity Ultron universe' }),
    event('guardians-of-the-multiverse-assemble', null, 'The Watcher assembles the Guardians of the Multiverse', 'The Watcher brings heroes from several worlds together to stop Infinity Ultron. Strange Supreme guards the pocket reality that holds the Stones.', outside)
  ], 'Episodes'),

  ...production('tt16027014', 'Marvel_Zombies_(TV_series)', [
    event('zombies-kamala-finds-distress-signal', 2023, 'Kamala attempts to call for help', 'Five years into the outbreak, Kamala and her friends try to get a message to the Nova Corps as Wanda’s undead horde closes in.', { universe: 'Marvel Zombies universe', approximate: true }),
    event('zombies-kamala-faces-wanda', 2023, 'Kamala faces the Queen of the Dead', 'Wanda takes the energy of the Infinity Stones from Hulk at Kamar-Taj and persuades Kamala to help her remake the world.', { universe: 'Marvel Zombies universe', approximate: true })
  ], 'Episodes'),

  ...production('tt9140560', 'WandaVision', [
    event('salem-coven-turns-on-agatha', 1693, 'Agatha survives her coven’s judgment', 'At Salem, Agatha’s coven tries to punish her for using forbidden magic. She drains the witches’ power and survives.'),
    event('maximoff-twins-lose-parents', 1999, 'Wanda and Pietro lose their parents', 'A bombing in Sokovia traps Wanda and Pietro beside an unexploded Stark Industries shell.', approximate),
    event('wanda-creates-the-hex', 2023, 'Wanda creates the Westview Hex', 'After seeing Vision’s dismantled body, Wanda visits the home they planned to build. Her grief transforms Westview and creates a new Vision.'),
    event('wanda-and-vision-have-twins', 2023, 'Wanda and Vision have twins', 'Inside the Hex, Wanda gives birth to Billy and Tommy. The boys grow up unusually quickly and begin to develop their own powers.'),
    event('monica-crosses-the-hex', 2023, 'Monica gains powers at the Hex boundary', 'Monica pushes through the Hex to reach Wanda. After crossing, she can see and interact with energy in new ways.'),
    event('agatha-reveals-herself', 2023, 'Agatha reveals herself to Wanda', 'Agatha takes Wanda through her memories and identifies the power sustaining the Hex as chaos magic.'),
    event('white-vision-recovers-memories', 2023, 'White Vision recovers his memories', 'The Vision created in Westview unlocks the rebuilt Vision’s memories, and the rebuilt Vision leaves.'),
    event('wanda-releases-westview', 2023, 'Wanda releases Westview', 'Wanda defeats Agatha and dismantles the Hex, saying goodbye to the Vision and children it sustained.')
  ], 'Episodes'),

  ...production('tt9376612', 'Shang-Chi_and_the_Legend_of_the_Ten_Rings', [
    event('wenwu-builds-the-ten-rings', 1000, 'Wenwu builds the Ten Rings organization', 'Wenwu acquires the rings and uses their power and the long life they grant him to build an organization that endures for centuries.', approximate),
    event('wenwu-meets-ying-li', 1996, 'Wenwu meets Ying Li at Ta Lo', 'Looking for Ta Lo, Wenwu meets its guardian Ying Li. They later leave their former lives behind to raise a family.'),
    event('ying-li-killed-by-iron-gang', 2007, 'The Iron Gang kills Ying Li', 'Members of the Iron Gang come for Wenwu while he is away. Ying Li fights them to protect her children and is killed.', { references: [timeline] }),
    event('wenwu-sends-shang-chi-away', 2010, 'Shang-Chi leaves the Ten Rings', 'Wenwu trains Shang-Chi after Ying Li’s murder and sends him to avenge her. Shang-Chi completes the mission and stays in the United States.', approximate),
    event('wenwu-reclaims-family-pendants', 2024, 'Wenwu reclaims the family pendants', 'After the Ten Rings attack Shang-Chi and Xialing, Wenwu uses their pendants to find the route to Ta Lo.'),
    event('shang-chi-inherits-the-rings', 2024, 'Shang-Chi inherits the Ten Rings', 'The creature impersonating Ying Li breaks free. Wenwu passes the rings to Shang-Chi, who defeats it with help from his allies.'),
    event('rings-emit-a-beacon', 2024, 'The rings emit a signal', 'Wong, Bruce Banner, and Carol Danvers examine the rings and discover that they are sending out a beacon.')
  ]),

  ...production('tt9208876', 'The_Falcon_and_the_Winter_Soldier', [
    event('sam-relinquishes-the-shield', 2024, 'Sam relinquishes Captain America’s shield', 'Sam gives the shield to the Smithsonian. The government then unveils John Walker as its new Captain America.'),
    event('isaiah-tells-sam-his-story', 2024, 'Isaiah Bradley tells Sam what happened to him', 'Isaiah describes how the military experimented on Black soldiers and imprisoned him after he rescued fellow soldiers.'),
    event('walker-stripped-of-captain-america-role', 2024, 'John Walker loses the Captain America title', 'After Lemar Hoskins dies, Walker kills a Flag Smasher in public. Sam and Bucky recover the shield.'),
    event('sam-debuts-as-captain-america', 2024, 'Sam takes up the Captain America shield', 'Wearing a new suit made in Wakanda, Sam stops the attack on the Global Repatriation Council and later sees Isaiah honored at the Smithsonian.')
  ], 'Episodes'),

  ...production('tt6320628', 'Spider-Man:_Far_From_Home', [
    event('peter-meets-quentin-beck', 2024, 'Peter meets Quentin Beck in Europe', 'After an attack in Venice, Peter meets a man who claims to come from another Earth and to be fighting the Elementals.'),
    event('beck-takes-edith', 2024, 'Beck gets control of E.D.I.T.H.', 'Peter hands Beck Tony’s glasses and access to a drone network. Beck and his crew have been staging the attacks with projections.'),
    event('peter-defeats-beck-in-london', 2024, 'Peter stops Beck’s attack in London', 'Peter sees through the illusions, takes back control of the drones, and survives Beck’s last attack.'),
    event('mysterio-reveals-peters-identity', 2024, 'Mysterio exposes Spider-Man’s identity', 'Beck’s edited footage frames Peter for the London attack. J. Jonah Jameson broadcasts it alongside Peter’s name.', {
      alsoIn: ['tt10872600'],
      references: [plot('Spider-Man:_No_Way_Home', 'Plot')]
    })
  ]),

  ...production('tt9032400', 'Eternals_(film)', [
    event('eternals-arrive-in-mesopotamia', -5000, 'The Eternals arrive in Mesopotamia', 'Arishem sends ten Eternals to Earth. They intervene when Deviants attack people near the coast.', eternalsScenes),
    event('eternals-defend-babylon', -575, 'The Eternals defend Babylon', 'The team fights Deviants in Babylon while Phastos argues for giving humans more advanced technology.', eternalsScenes),
    event('sersi-marries-ikaris-in-gupta-empire', 400, 'Sersi and Ikaris marry in the Gupta Empire', 'During their long assignment on Earth, the couple celebrates their marriage among the people of the Gupta Empire.', eternalsScenes),
    event('eternals-separate-at-tenochtitlan', 1521, 'The Eternals separate at Tenochtitlan', 'As Spanish forces attack the city, Druig intervenes and challenges the Eternals’ restraint. The team splits up after believing the Deviants are gone.', eternalsScenes),
    event('phastos-sees-hiroshima', 1945, 'Phastos sees the destruction of Hiroshima', 'In the aftermath of the atomic bombing, Phastos grieves over what humans have done with technology and questions his role in helping them advance.', eternalsScenes),
    event('ajak-killed-by-deviants', 2024, 'Ikaris leaves Ajak to the Deviants', 'Ajak tells Ikaris she wants to stop the Emergence. He leads her to the Deviants and leaves her to die.'),
    event('sersi-learns-about-tiamut', 2024, 'Sersi learns what the Emergence will do', 'Sersi succeeds Ajak and learns from Arishem that the birth of Tiamut will destroy Earth.'),
    event('sersi-stops-the-emergence', 2024, 'Sersi stops Tiamut’s Emergence', 'The Eternals combine their powers through the Uni-Mind. Sersi turns Tiamut to stone before he can emerge.'),
    event('arishem-takes-sersi', 2024, 'Arishem takes three Eternals for judgment', 'Arishem removes Sersi, Phastos, and Kingo from Earth to decide whether humanity deserves to live.', approximate)
  ]),

  ...production('tt10872600', 'Spider-Man:_No_Way_Home', [
    event('strange-spell-brings-visitors', 2024, 'Strange’s spell brings visitors from other worlds', 'Peter asks Strange to erase public knowledge of his identity. The interrupted spell draws in people who know Spider-Man from other universes.'),
    event('green-goblin-kills-may', 2024, 'The Green Goblin kills May', 'Peter tries to cure the displaced villains. Norman’s Goblin persona takes over during the attempt, and May dies in the attack.'),
    event('three-spider-men-cure-the-villains', 2024, 'Three Spider-Men cure the displaced villains', 'Peter and two other versions of Spider-Man bring the cures to the Statue of Liberty and stop the villains.'),
    event('world-forgets-peter-parker', 2024, 'The world forgets Peter Parker', 'Peter asks Strange to make everyone forget him so the visitors can return home. He later begins again on his own in New York.')
  ]),

  ...production('tt9419884', 'Doctor_Strange_in_the_Multiverse_of_Madness', [
    event('defender-strange-betrays-america', null, 'Defender Strange turns on America', 'While fleeing a demon, another Strange tries to take America’s power. The demon mortally wounds him and America escapes through a portal.', { universe: 'Defender Strange’s universe' }),
    event('wanda-attacks-kamar-taj', 2024, 'Wanda attacks Kamar-Taj', 'Wanda demands America Chavez so she can reach a world where her children are alive. The sorcerers refuse to surrender her.'),
    event('wanda-attacks-the-illuminati', null, 'Wanda attacks the Illuminati', 'Wanda uses the Darkhold to possess her Earth-838 counterpart and kills members of that world’s Illuminati while pursuing America.', { universe: 'Earth-838' }),
    event('wanda-destroys-the-darkhold', 2024, 'Wanda destroys the Darkhold', 'America shows Wanda how her children react to her actions. Wanda destroys Mount Wundagore and every copy of the Darkhold.'),
    event('clea-warns-strange-of-incursion', 2024, 'Clea warns Strange of an incursion', 'Clea tells Strange that his actions have caused an incursion and opens a portal so they can address it.', approximate)
  ]),

  ...production('tt10160804', 'Hawkeye_(miniseries)', [
    event('kate-first-wears-ronin-suit', 2024, 'Kate Bishop wears the Ronin suit', 'Kate finds Clint’s old suit at a black-market auction and uses it to escape, drawing the attention of the Tracksuit Mafia.'),
    event('maya-learns-who-ordered-her-fathers-death', 2024, 'Maya learns the truth about her father’s death', 'Clint tells Maya that an informant working for her boss tipped him off about the meeting where he killed her father as Ronin.'),
    event('yelena-confronts-clint', 2024, 'Yelena learns what happened to Natasha', 'Yelena confronts Clint at Rockefeller Center. He explains Natasha’s choice on Vormir, and Yelena lets him live.'),
    event('maya-shoots-fisk', 2024, 'Maya shoots Fisk', 'Maya confronts Fisk after learning of his role in her father’s death and shoots him in the face.', {
      alsoIn: ['tt13966962'], references: [plot('Echo_(miniseries)', 'Episodes')]
    })
  ], 'Episodes'),

  ...production('tt10234724', 'Moon_Knight_(miniseries)', [
    event('randall-drowns-in-the-cave', 1996, 'Marc loses his brother Randall', 'The brothers enter a cave as rain floods it. Randall drowns, and their mother blames Marc for his death.', { references: [timeline] }),
    event('khonshu-saves-marc', null, 'Khonshu saves Marc Spector', 'Left mortally wounded near an Egyptian tomb, Marc accepts Khonshu’s offer to live and serve as his avatar.'),
    event('steven-discovers-marc', 2025, 'Steven Grant discovers Marc Spector', 'Lost time and a strange pursuit lead Steven to learn that he shares a body with Marc and that Khonshu has made Marc his avatar.', approximate),
    event('marc-and-layla-defeat-harrow', 2025, 'Marc and Layla stop Harrow and Ammit', 'Layla becomes Taweret’s avatar, helps Marc and Steven seal Ammit inside Harrow, and sees them refuse Khonshu’s demand to kill him.', approximate),
    event('khonshu-reveals-jake', 2025, 'Khonshu reveals Jake Lockley', 'Khonshu introduces a third identity, Jake Lockley, who takes Harrow from the hospital and kills him.', approximate)
  ], 'Episodes'),

  ...production('tt9114286', 'Black_Panther:_Wakanda_Forever', [
    event('the-ancestors-of-talokan-take-to-the-sea', 1571, 'The ancestors of Talokan take to the sea', 'To survive disease brought by colonization, Namor’s people use a vibranium-bearing plant that changes how they breathe. Namor is born after their transformation.', {
      references: [{ label: 'Shooting script', url: 'https://assets.scriptslug.com/live/pdf/scripts/black-panther-wakanda-forever-2022.pdf?v=1729114873#page=113' }]
    }),
    event('tchalla-dies', 2024, 'King T’Challa dies', 'Shuri cannot recreate the heart-shaped herb in time to save her brother. Wakanda mourns him and Ramonda returns to the throne.', approximate),
    event('namor-demands-riri-williams', 2025, 'Namor demands custody of Riri Williams', 'Riri’s vibranium detector helps expose Talokan. Namor demands that Wakanda turn her over, drawing Shuri into a confrontation with his kingdom.'),
    event('ramonda-dies-saving-riri', 2025, 'Ramonda dies saving Riri', 'Namor attacks Wakanda’s capital and floods the throne room. Ramonda saves Riri from drowning but dies herself.'),
    event('shuri-makes-peace-with-namor', 2025, 'Shuri becomes the Black Panther and spares Namor', 'Shuri recreates the heart-shaped herb and defeats Namor in battle. She offers a truce to end the fighting.'),
    event('shuri-meets-toussant', 2025, 'Shuri meets T’Challa’s son', 'In Haiti, Nakia introduces Shuri to Toussaint, who tells her that his Wakandan name is T’Challa.', approximate)
  ]),

  ...production('tt13966962', 'Echo_(miniseries)', [
    event('maya-returns-to-tamaha', 2025, 'Maya returns to Tamaha', 'Maya returns to Oklahoma after shooting Fisk. She enlists local help to undermine his operations while reconnecting with her family.', approximate),
    event('maya-reconnects-with-her-ancestors', 2025, 'Maya draws strength from her ancestors', 'When Fisk threatens her family, Maya uses the abilities she has inherited and reaches him through the memory of his violent childhood.', approximate),
    event('fisk-considers-mayoral-run', 2025, 'Fisk considers running for mayor', 'On the way back to New York, Fisk hears news coverage about the city’s mayoral race and takes an interest.', approximate)
  ], 'Episodes'),

  ...production('tt10857160', 'She-Hulk:_Attorney_at_Law', [
    event('jen-becomes-she-hulk', 2024, 'Jennifer Walters becomes She-Hulk', 'During a car crash, Bruce Banner’s blood enters Jen’s wound and gives her Hulk abilities. Bruce takes her to his retreat to help her adjust.', approximate),
    event('jen-defends-emil-blonsky', 2025, 'Jen takes Emil Blonsky’s parole case', 'Jen joins a firm representing superhuman clients and agrees to represent Blonsky, despite what happened between him and Bruce.'),
    event('jen-takes-on-intelligencia', 2025, 'Jen confronts the Intelligencia campaign', 'Jen identifies the people who targeted her and rewrites the chaotic confrontation with a fourth-wall visit to K.E.V.I.N.'),
    event('bruce-introduces-skaar', 2025, 'Bruce introduces Skaar', 'Bruce returns from Sakaar and introduces his son Skaar to Jen’s family.')
  ], 'Episodes'),

  ...production('tt10857164', 'Ms._Marvel_(miniseries)', [
    event('aisha-hides-during-partition', 1947, 'Aisha’s family flees during Partition', 'Aisha is killed while trying to get her family to safety. Kamala arrives through the bangle and helps her grandmother Sana reach the train.'),
    event('kamala-activates-bangle', 2025, 'Kamala activates her grandmother’s bangle', 'At AvengerCon, Kamala’s bangle lets her form solid constructs of light. She uses her power to save a classmate.'),
    event('kamala-protects-kamran', 2025, 'Kamala protects Kamran in Jersey City', 'Kamala and her friends defend Kamran from Damage Control. Kamala later learns that her genes contain a mutation.')
  ], 'Episodes'),

  ...production('tt10648342', 'Thor:_Love_and_Thunder', [
    event('gorr-claims-necrosword', null, 'Gorr takes up the Necrosword', 'After his daughter dies and his god dismisses him, Gorr takes the Necrosword and vows to kill the gods.'),
    event('jane-becomes-mighty-thor', 2025, 'Jane Foster becomes the Mighty Thor', 'While seeking a cure for cancer, Jane visits New Asgard, where the pieces of Mjolnir reassemble and give her Thor’s powers.'),
    event('gorr-kidnaps-asgardian-children', 2025, 'Gorr takes the children of New Asgard', 'Gorr attacks the town and abducts children to lure Thor to the Shadow Realm and take Stormbreaker.'),
    event('gorr-uses-eternity-to-restore-love', 2025, 'Gorr uses Eternity to bring back Love', 'Jane helps rescue the children but dies after the battle. Gorr restores his daughter instead of killing the gods, and Thor takes her in.')
  ]),

  ...production('tt13623126', 'Ironheart_(miniseries)', [
    event('riri-creates-natalie-ai', 2025, 'Riri creates an AI version of Natalie', 'Back in Chicago after leaving MIT, Riri works on her armor and accidentally creates an AI resembling her late friend Natalie.', approximate),
    event('riri-joins-the-hoods-crew', 2025, 'Riri joins Parker Robbins’s crew', 'Riri takes jobs with Parker to fund her armor, then learns that his cloak is changing him and that he will use it against his own allies.', approximate),
    event('riri-makes-a-deal-with-mephisto', 2025, 'Riri makes a deal with Mephisto', 'After fighting Parker and losing the AI, Riri makes a bargain with the being behind his cloak and finds Natalie alive again.', approximate)
  ], 'Episodes'),

  ...production('tt15318872', 'Werewolf_by_Night_(TV_special)', [
    event('bloodstone-monster-hunt', null, 'The Bloodstone hunters gather', 'After Ulysses Bloodstone dies, Verussa assembles hunters to pursue a creature carrying the Bloodstone. Elsa returns to contest her inheritance.'),
    event('jack-and-elsa-free-ted', null, 'Jack and Elsa free Ted', 'Jack helps Elsa get the Bloodstone off Ted. When Verussa forces Jack to transform, Elsa fights her way out and Ted returns to help.')
  ]),

  ...production('tt13623136', 'The_Guardians_of_the_Galaxy_Holiday_Special', [
    event('guardians-buy-knowhere', 2025, 'The Guardians settle on Knowhere', 'The Guardians acquire Knowhere from the Collector and begin turning it into a home.', approximate),
    event('mantis-and-drax-kidnap-bacon', 2025, 'Mantis and Drax bring Kevin Bacon to Knowhere', 'The pair take Kevin Bacon from Los Angeles to give Peter a Christmas surprise. Peter insists they let him go.'),
    event('mantis-tells-peter-they-are-siblings', 2025, 'Mantis tells Peter they are siblings', 'Mantis tells Peter that Ego was also her father, giving Peter a family reunion for Christmas.')
  ]),

  ...production('tt10954600', 'Ant-Man_and_the_Wasp:_Quantumania', [
    event('janet-stops-kangs-escape', null, 'Janet stops Kang from escaping the Quantum Realm', 'During her years trapped there, Janet helps repair a stranded traveler’s power core. She sabotages it after discovering what Kang did in other timelines.'),
    event('cassie-signals-the-quantum-realm', 2026, 'Cassie’s signal pulls the family into the Quantum Realm', 'Cassie activates a device that can contact the Quantum Realm. It brings her, Scott, Hope, Hank, and Janet into Kang’s territory.', approximate),
    event('rebels-defeat-kang', 2026, 'The rebellion defeats Kang', 'Cassie helps rally the rebels. Scott and Hope stop Kang from reaching the surface and escape through a portal.', approximate),
    event('council-of-kangs-convenes', null, 'The Council of Kangs convenes', 'Kang variants gather to discuss the death of the exiled Kang and the danger posed by outsiders interfering with the multiverse.', outside)
  ]),

  ...production('tt6791350', 'Guardians_of_the_Galaxy_Vol._3', [
    event('rocket-escapes-counter-earth-creator', null, 'Rocket escapes the High Evolutionary', 'Rocket tries to free Lylla, Teefs, and Floor from captivity. His friends are killed in the escape, and Rocket flees alone.'),
    event('adam-warlock-injures-rocket', 2026, 'Adam Warlock gravely injures Rocket', 'Adam attacks Knowhere. Rocket’s implants prevent emergency treatment, so the Guardians search for the code to override them.'),
    event('guardians-save-high-evolutionary-prisoners', 2026, 'The Guardians rescue the High Evolutionary’s prisoners', 'Rocket recovers, confronts his creator, and helps free children and animals from the High Evolutionary’s ship.'),
    event('rocket-leads-the-new-guardians', 2026, 'Rocket leads a new Guardians team', 'Peter returns to Earth and others go their separate ways. Rocket takes command of a team that includes Groot, Kraglin, Cosmo, and Adam.')
  ]),

  ...production('tt13157618', 'Secret_Invasion_(miniseries)', [
    event('fury-promises-skrulls-a-home', 1997, 'Fury promises the Skrulls a home', 'Fury promises to find the Skrull refugees a planet of their own and recruits some of them to help protect Earth.'),
    event('gravik-kills-maria-hill', 2026, 'Gravik kills Maria Hill', 'Fury returns to Earth to investigate Gravik’s rebellion. After a bombing in Moscow, Gravik disguises himself as Fury and shoots Hill.', approximate),
    event('gravik-kills-talos', 2026, 'Talos dies protecting the president', 'Gravik’s forces attack President Ritson’s convoy and kill Talos, who has helped rescue the president.', approximate),
    event('giah-defeats-gravik', 2026, 'G’iah defeats Gravik', 'Disguised as Fury, G’iah uses the Harvest to gain the same powers as Gravik and defeats him. Ritson later declares extraterrestrials a threat.', approximate)
  ], 'Episodes'),

  ...production('tt10676048', 'The_Marvels', [
    event('dar-benn-entangles-the-marvels', 2026, 'Dar-Benn’s jump point entangles three heroes', 'The altered jump point links Carol, Monica, and Kamala so that they exchange locations when they use their light-based abilities.', approximate),
    event('kamala-and-carol-swap', 2026, 'Kamala and Carol unexpectedly swap places', 'Kamala’s bangle activates in her bedroom, sending her to another location and bringing Carol there.', {
      approximate: true, alsoIn: ['tt10857164'], references: [plot('Ms._Marvel_(miniseries)', 'Episodes')]
    }),
    event('dar-benn-attacks-carols-allies', 2026, 'Dar-Benn drains resources from worlds Carol protects', 'The Kree leader opens portals from other planets to restore Hala’s atmosphere and water, displacing Skrulls and attacking Aladna.', approximate),
    event('monica-seals-the-rift', 2026, 'Monica seals a rift between universes', 'Carol and Kamala lend Monica their energy so she can close the tear Dar-Benn opened. Monica ends up on the other side.', approximate),
    event('monica-awakens-in-another-universe', null, 'Monica wakes in another universe', 'Monica finds herself in a medical room with Beast and an alternate version of her mother, Maria.', { universe: 'Binary’s universe' }),
    event('kamala-recruits-kate', 2026, 'Kamala approaches Kate Bishop', 'Inspired by working with Carol and Monica, Kamala visits Kate and proposes forming a team of younger heroes.', approximate)
  ]),

  ...production('tt9140554-s2', 'Loki_season_2', [
    event('victor-timely-gets-tva-handbook', 1868, 'Ravonna leaves Victor Timely the TVA handbook', 'Ravonna and Miss Minutes bring a TVA handbook to a young Victor, changing the course of his inventing career.', { universe: 'Victor Timely’s branch' }),
    event('loki-finds-timely-in-chicago', 1893, 'Loki finds Victor Timely at the Chicago World’s Fair', 'Loki and Mobius find an adult Timely demonstrating his invention and bring him to the TVA to help with the Loom.', {
      universe: 'Victor Timely’s branch', alsoIn: ['tt10954600'], references: [plot('Ant-Man_and_the_Wasp:_Quantumania', 'Plot')]
    }),
    event('loki-time-slips-at-tva', null, 'Loki begins slipping through the TVA’s history', 'Mobius takes Loki to Ouroboros, who explains how they can pull him back into a single point in time.', outside),
    event('temporal-loom-fails', null, 'The Temporal Loom fails', 'Timely cannot finish the repair before the Loom gives way. Loki moves through earlier moments trying to find a solution.', outside),
    event('loki-sustains-the-branches', null, 'Loki takes hold of the branching timelines', 'Loki destroys the Loom, revives the dying branches, and gathers them into a tree he supports from his throne.', outside)
  ], 'Episodes'),

  ...production('tt10168312-s2', 'What_If...%3F_season_2', [
    event('kahhori-enters-the-sky-world', null, 'Kahhori enters the Sky World', 'Kahhori enters a lake empowered by the Tesseract, learns to use its power, and returns to drive invaders from her community.', { universe: 'Kahhori’s universe' }),
    event('captain-carter-returns-steve-from-1602', 1602, 'Captain Carter closes the 1602 anomaly', 'Peggy discovers that a displaced Steve Rogers is causing the rifts and sends him back to his time, saving the collapsing world.', { universe: '1602 universe' }),
    event('captain-carter-finds-hydra-stomper', null, 'Captain Carter finds Steve in the Hydra Stomper', 'Peggy and Natasha discover that the Red Room has been using Steve. He sacrifices himself to destroy its base.', { universe: 'Captain Carter’s universe' }),
    event('kahhori-and-carter-stop-strange', null, 'Kahhori and Captain Carter stop Strange Supreme', 'The pair free the prisoners Strange intends to sacrifice. Strange gives himself up to restore the universe he destroyed.', outside)
  ], 'Episodes'),

  ...production('tt6263850', 'Deadpool_%26_Wolverine', [
    event('wade-interviews-for-avengers', 2018, 'Wade interviews for the Avengers', 'Wade travels to the main MCU timeline and asks Happy Hogan to let him join the Avengers. Happy turns him down.'),
    event('paradox-approaches-wade', null, 'Paradox offers Wade a place in another timeline', 'Paradox tells Wade that his world is decaying after the loss of Logan and offers to move him before destroying his timeline.', outside),
    event('resistance-fights-cassandra', null, 'The resistance turns against Cassandra Nova', 'In the Void, Wade and a Wolverine variant team up with the surviving heroes to get through Cassandra’s stronghold and return home.', outside),
    event('deadpool-wolverine-stop-time-ripper', 2024, 'Deadpool and Wolverine stop the Time Ripper', 'They complete the circuit together, destroy the machine, and prevent Cassandra from erasing the timelines.', { universe: 'Earth-10005' })
  ]),

  ...production('tt15571732', 'Agatha_All_Along', [
    event('agatha-gives-birth-to-nicholas', 1750, 'Agatha gives birth to Nicholas Scratch', 'Death comes for the baby, but gives Agatha time with him. Their song later becomes the basis for the Ballad of the Witches’ Road.'),
    event('death-claims-nicholas', 1756, 'Death comes for Nicholas', 'After years traveling with Agatha, Nicholas dies. Agatha uses their song to convince other witches that she can open a road to power.'),
    event('billy-awakens-as-william-kaplan', 2023, 'Billy awakens in William Kaplan’s body', 'As Wanda’s Hex closes, William dies in a car crash. Billy’s consciousness occupies his body and starts a new life with the Kaplans.'),
    event('agatha-enters-witches-road', 2026, 'Agatha’s coven enters the Witches’ Road', 'Billy helps Agatha break free of Wanda’s spell. The new coven sings the ballad, and a door to the Road appears.'),
    event('lilia-confronts-the-salem-seven', 2026, 'Lilia saves the coven from the Salem Seven', 'Lilia finishes the tarot trial and stays behind. She turns the room upside down to stop the Salem Seven from following the others.'),
    event('agatha-sacrifices-herself-for-billy', 2026, 'Agatha gives up her life to save Billy', 'Having helped Billy find a new body for Tommy, Agatha surrenders to Death. Billy realizes he created the Road and later agrees to look for Tommy with Agatha’s ghost.')
  ], 'Episodes'),

  ...production('tt10168312-s3', 'What_If...%3F_season_3', [
    event('shang-chi-kate-face-the-hood', 1872, 'Shang-Chi and Kate Bishop face the Hood', 'On the frontier, the pair investigate disappearances and confront a power capable of controlling an entire railroad workforce.', { universe: '1872 universe' }),
    event('agatha-takes-celestial-power', null, 'Agatha pursues Celestial power in Hollywood', 'Agatha enlists Howard Stark’s film crew as part of a plan to absorb Tiamut’s power and confront Arishem.', { universe: 'Hollywood Agatha universe' }),
    event('storm-joins-the-multiverse-team', null, 'Storm joins Captain Carter’s team', 'Storm, Kahhori, and Byrdie stand with Captain Carter as the Watcher is pursued by his own kind.', outside),
    event('watcher-defies-the-eminence', null, 'The Watcher defies the Eminence', 'The Watcher helps his allies resist the other Watchers. Captain Carter gives up her life to save them.', outside)
  ], 'Episodes'),

  ...production('tt18923754-s1', 'Daredevil:_Born_Again_season_1', [
    event('bullseye-kills-foggy', 2025, 'Bullseye kills Foggy Nelson', 'Poindexter attacks Foggy outside Josie’s. After Foggy dies, Matt throws Poindexter from a roof and stops working as Daredevil.', {
      approximate: true,
      references: [{ label: 'Timeline analysis', url: 'https://www.inverse.com/entertainment/daredevil-born-again-timeline-mcu-breakdown' }]
    }),
    event('fisk-elected-mayor', 2026, 'Wilson Fisk becomes mayor of New York', 'Fisk returns to public life and wins the mayoral election on a platform that targets vigilantes.', approximate),
    event('white-tiger-killed-after-acquittal', 2027, 'Hector Ayala is killed after his acquittal', 'Matt defends Hector, the White Tiger, and wins a verdict in his favor. Hector is shot when he goes out in costume again.', approximate),
    event('matt-saves-fisk-at-the-gala', 2027, 'Matt takes a bullet meant for Fisk', 'At a gala, Matt intervenes when Poindexter tries to shoot Fisk, whose task force is tightening its grip on the city.', approximate),
    event('fisk-imposes-martial-law', 2027, 'Fisk imposes martial law', 'Fisk uses the crisis to expand his crackdown. Matt and Karen begin gathering allies to oppose him.', approximate)
  ], 'Episodes'),

  ...production('tt14513804', 'Captain_America:_Brave_New_World', [
    event('sam-intercepts-stolen-adamantium', 2026, 'Sam intercepts a shipment of stolen adamantium', 'President Ross sends Sam and Joaquin Torres to stop Sidewinder’s crew from selling stolen adamantium.', approximate),
    event('isaiah-attacks-president-ross', 2027, 'Isaiah Bradley attacks President Ross', 'An audio cue activates Isaiah during a White House summit. Sam investigates the attack after Isaiah is arrested.'),
    event('sam-discovers-sterns-conspiracy', 2027, 'Sam uncovers Samuel Sterns’s role', 'Sam learns that Ross kept Sterns in custody and used his research. Sterns has been manipulating events around an international adamantium dispute.'),
    event('sam-talks-down-red-hulk', 2027, 'Sam talks down the Red Hulk', 'Ross transforms outside the White House. Sam draws him away from the crowd and helps him regain control. Ross later surrenders.')
  ]),

  ...production('tt20969586', 'Thunderbolts*', [
    event('val-sends-operatives-to-vault', 2027, 'Valentina sends her former operatives into a trap', 'Yelena, Ghost, Walker, and Taskmaster are sent after each other in a vault. The survivors discover Bob and escape together.'),
    event('void-engulfs-new-york', 2027, 'The Void spreads through New York', 'Valentina tries to control Bob as the Sentry. When his darkness takes over Manhattan, the team enters the Void and reaches him together.'),
    event('val-announces-new-avengers', 2027, 'Valentina presents the team as the New Avengers', 'After the team saves Manhattan, Valentina recasts the operation as a success and introduces them to the press as an Avengers team.'),
    event('fantastic-four-ship-appears-on-radar', 2028, 'A ship marked with a four approaches Earth', 'More than a year after the team forms, the New Avengers detect a spacecraft from another dimension.', approximate)
  ]),

  ...production('tt10676052', 'The_Fantastic_Four:_First_Steps', [
    event('fantastic-four-gain-powers', 1960, 'Four explorers gain powers in space', 'Reed, Sue, Ben, and Johnny gain new abilities on a space mission and become public heroes on their Earth.', { universe: 'Earth-828', approximate: true }),
    event('silver-surfer-warns-earth-828', 1964, 'Silver Surfer warns Earth-828 about Galactus', 'Shalla-Bal announces that Galactus will consume Earth. The Four meet him in space and learn that he will spare Earth in exchange for Reed and Sue’s unborn child.', { universe: 'Earth-828' }),
    event('fantastic-four-defeat-galactus', 1964, 'The Fantastic Four send Galactus away', 'The team refuses to give up Franklin. Sue forces Galactus toward a portal, Shalla-Bal helps send him through it, and Franklin revives Sue.', { universe: 'Earth-828' }),
    event('doom-approaches-franklin', 1968, 'A cloaked figure approaches Franklin', 'Four years after the Galactus crisis, Sue finds Franklin with a cloaked figure holding a metal mask.', { universe: 'Earth-828', approximate: true })
  ]),

  ...production('tt21066182', 'Wonder_Man_(TV_series)', [
    event('doorman-clause-begins', null, 'Hollywood adopts the Doorman Clause', 'After a freak accident gives DeMarr Davis the ability to act as a portal, an incident on a film shoot leads Hollywood to bar actors with superpowers.'),
    event('simon-meets-trevor', 2025, 'Simon meets Trevor Slattery', 'Simon and Trevor meet at a screening and pursue roles in the remake of Wonder Man. The two are cast after Simon confides in Trevor about his powers.', approximate),
    event('trevor-takes-fall-for-simon', 2026, 'Trevor takes the blame for the studio disaster', 'Simon loses control of his powers after learning Trevor was informing on him. Trevor claims responsibility so Simon can finish the film.', approximate),
    event('simon-frees-trevor', 2027, 'Simon breaks Trevor out of custody', 'After the premiere, Simon enters the Damage Control prison in Yucca Valley and uses his powers to escape with Trevor.', approximate)
  ], 'Episodes'),

  ...production('tt18923754-s2', 'Daredevil:_Born_Again_season_2', [
    event('daredevil-investigates-northern-star', 2027, 'Daredevil investigates the Northern Star', 'Matt tracks weapons tied to Fisk’s Freeport operation and returns to working with Karen against the mayor’s task force.', approximate),
    event('vanessa-wounded-at-fogwells', 2027, 'Vanessa Fisk is mortally wounded at Fogwell’s', 'When Poindexter attacks the boxing event, Fisk shatters a glass ornament that Poindexter throws. A shard strikes Vanessa, who later dies in hospital.', approximate),
    event('matt-reveals-daredevil-identity', 2027, 'Matt reveals his identity in court', 'Defending Karen, Matt identifies himself as Daredevil to corroborate testimony about Fisk’s role in the weapons operation.', approximate),
    event('fisk-leaves-office-and-matt-is-arrested', 2027, 'Fisk leaves office and Matt is arrested', 'Fisk’s hold on the city breaks after BB Urich’s exposé. Fisk leaves the country, and Matt is taken into custody.', approximate)
  ], 'Episodes'),

  ...production('tt36042156', 'The_Punisher:_One_Last_Kill', [
    event('ma-gnucci-puts-a-price-on-frank', 2027, 'Ma Gnucci puts a price on Frank Castle', 'Seeking revenge for her family’s deaths, Ma Gnucci announces a bounty. Armed groups pursue Frank through his neighborhood.', approximate),
    event('frank-helps-his-neighbors', 2027, 'Frank turns back to help a family', 'Frank gives up his immediate pursuit of Gnucci to help a local family under attack. The choice renews his sense of purpose as the Punisher.', approximate)
  ]),

  ...production('tt23112594', 'VisionQuest', [
    event('phineas-horton-creates-jim', 1939, 'Phineas Horton creates J.I.M.', 'Grieving his son James, Horton builds a synthetic man in his likeness. The work pulls Horton away from the rest of his family.'),
    event('tommy-meets-lisa', 2027, 'Tommy Shepherd remembers his family in Westview', 'After nearly drowning, Tommy recalls being Wanda and Vision’s son. He meets Lisa and uses his speed to help them escape custody.', approximate),
    event('vision-finds-tommy', 2028, 'Vision searches for Tommy', 'The rebuilt Vision learns to live with memories of Westview and seeks Tommy Shepherd, who has begun to remember Wanda and Vision.', approximate),
    event('vision-and-tommy-face-paladin', 2028, 'Vision and Tommy face Paladin in Madripoor', 'Paladin uses Tommy to draw Vision and Lisa out. Soldiers sent by the Client interrupt the exchange, forcing the groups into a confrontation.', approximate),
    event('ultron-regains-a-body', 2028, 'Ultron regains a body', 'Virgil Horton reveals why he restored Vision and made Jocasta. After he destroys Jocasta, her nanobots merge with Ultron and give him a physical form.', approximate),
    event('vision-talks-ultron-down', 2028, 'Vision talks Ultron down', 'Vision forces Ultron to confront his grief through a sitcom in the Mindspace. Ultron abandons his attack and leaves with some of the nanobots.', approximate),
    event('doom-awakens-wanda', 2028, 'A hooded figure awakens Wanda', 'A figure approaches Wanda at Mount Wundagore and awakens her, seeking her power.', approximate)
  ], 'Episodes')
]
