
(() => {
'use strict';
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const klemm = (v, a, b) => Math.min(b, Math.max(a, v));
const misch = (a, b, t) => a + (b - a) * t;
const weich = (t) => t * t * (3 - 2 * t);
const NS = 'http://www.w3.org/2000/svg';
const FM = {"l": "M-49.98,-12.02 L-46.21,-15.29 L-44.26,-16.67 L-40.19,-18.9 L-38.11,-19.74 L-33.85,-20.88 L-29.37,-21.31 L-24.79,-21.01 L-22.42,-20.6 L-19.98,-19.99 L-17.2,-18.93 L-14.5,-17.56 L-11.89,-15.87 L-9.38,-13.86 L-6.64,-11.19 L-6.14,-11.05 L-5.53,-11.67 L-4.75,-18.24 L-1.66,-12.87 L-1.22,-12.63 L0.0,-12.75 L0.0,15.49 L-1.14,11.56 L-2.13,9.94 L-2.74,8.28 L-4.04,6.92 L-6.13,5.34 L-8.2,4.5 L-9.42,4.3 L-11.6,4.47 L-12.78,4.81 L-15.26,6.07 L-19.0,9.19 L-22.07,4.33 L-24.09,2.25 L-26.19,0.98 L-28.34,0.56 L-29.57,0.71 L-31.77,1.64 L-34.0,3.39 L-35.79,0.01 L-37.74,-2.98 L-40.98,-6.73 L-44.63,-9.61 L-47.2,-10.99Z", "r": "M0.01,-12.75 L1.22,-12.63 L1.66,-12.87 L4.75,-18.24 L5.53,-11.67 L5.78,-11.21 L6.27,-11.05 L11.89,-15.87 L14.5,-17.56 L17.2,-18.93 L19.98,-19.99 L22.42,-20.6 L27.09,-21.25 L29.4,-21.31 L31.65,-21.18 L35.99,-20.4 L40.22,-18.89 L44.23,-16.68 L46.19,-15.3 L49.99,-12.0 L47.2,-10.99 L44.63,-9.61 L40.98,-6.73 L37.74,-2.98 L35.79,0.01 L34.0,3.39 L31.77,1.64 L29.57,0.71 L28.34,0.56 L26.19,0.98 L24.09,2.25 L22.07,4.33 L19.0,9.19 L15.26,6.07 L12.78,4.81 L11.6,4.47 L9.42,4.3 L8.2,4.5 L6.13,5.34 L4.04,6.92 L2.74,8.28 L2.13,9.94 L1.14,11.56 L0.0,15.49Z"};
const FM_HOCH = (100 / 2.6281).toFixed(1);
const DATEN = [{"kurz": "mams", "zeile": "Tuckbox", "name": "Magnificent Maestros", "voll": "Magnificent Maestros", "spiel": "ygo", "art": "box", "typ": "Tuckbox", "bald": "", "neu": true, "foto": true, "daten": [["Inhalt", "3 Packs mit je 5 Karten"], ["Ausgabe", "Englisch, 1. Auflage"], ["Erschienen", "12. November 2026"]], "lang": "ENG", "packung": [3, 5, 3], "verteilung": [], "varianten": [["Grand Master Rare", "18 Karten, durchnummeriert von 001 bis 100"], ["Extended Art", "24 Karten, 6 davon nur unter den Secret Rares"]], "zusatz": "Jede der 3 Secret Rares kann eine Starlight Rare sein.", "text": "", "schlagworte": "MAMS-EN001 Blue-Eyes White Dragon, the White Phantom Beast Blauäugiger w. Drache, das weiße Phantomungeheuer Ultra Rare Starlight Rare Grand Master Rare MAMS-EN002 Deep-Eyes White Dragon, the Blue Abyss Tiefäugiger weißer Drache, der blaue Abgrund MAMS-EN003 The Guiding Flute of Summoning Dragons Leitende Drachenrufflöte MAMS-EN004 Cyber End Dragon, the Final Strike Dragon Cyber End-Drache, der Drache des letzten Schlags MAMS-EN005 Cyber Dragon, the Luminous Mech Dragon Cyber Drache, der leuchtende Mech-Drache MAMS-EN006 Future Fusion Nova Zukunftsfusions-Nova MAMS-EN007 Crimson Dragon Quetzalcoatl Feuerroter Drache Quetzalcoatl MAMS-EN008 Red Nova Dragon - Burning Soul Roter Nova-Drache - Brennende Seele MAMS-EN009 Red Dragon Archfiend's Chains Ketten des Rotdrachen-Erzunterweltlers MAMS-EN010 Neo Galaxy-Eyes Photon Dragon - Photon Howling Neo-Galaxieaugen-Photonendrache - Photonenheulen MAMS-EN011 Galaxy-Eyes Photon Change Dragon Galaxieaugen-Photonen-Wechseldrache MAMS-EN012 Galaxy Defense Robot Orbital 7 Galaxie-Verteidigungsroboter Orbital 7 MAMS-EN013 Starving Venom Fusion Dragon, Four Heavenly Dragons Hungergift-Fusionsdrache, vier himmlische Drachen MAMS-EN014 Clear Wing Synchro Dragon, Four Heavenly Dragons Glasflügel-Synchrodrache, vier himmlische Drachen MAMS-EN015 Dark Rebellion Xyz Dragon, Four Heavenly Dragons Finsterer Rebellions-Xyz-Drache, vier himmlische Drachen MAMS-EN016 Borreload Liberator Dragon Kalliberlade-Befreierdrache MAMS-EN017 Rokket Barrage Rakketenhagel MAMS-EN018 Triple Borrel Launch Dreifachkalliber-Start MAMS-EN019 Demiurge Ema Demiurg Ema Secret Rare MAMS-EN020 Lord of Darkness Dunkler Schöpfer MAMS-EN021 Lightning Crash Blitzcrash MAMS-EN022 Dark Tuner Catastrogue Finsterer Empfänger Catastrogue MAMS-EN023 Dark Tuner Nightmare Hand Finsterer Empfänger Albtraumhand MAMS-EN024 Gatling Ogre Gatling-Oger MAMS-EN025 Infernity Doom Slinger Ewig infernaler Verdammnisschütze MAMS-EN026 Chaos End Ruler - Master of the Beginning and End Chaos-Endherrscher - Meister des Anfangs und des Endes MAMS-EN027 Hyper Rank-Up-Magic Ultimate Force Hyper-Rangsteigerungszauber Ultimative Kraft MAMS-EN028 Perfectron Hydradrive Dragon Perfektron-Hydralaufwerk-Drache MAMS-EN029 Thunder King, the Lightningstrike Kaiju Donnerkönig, der Blitzschlag-Kaiju MAMS-EN030 Rescue-ACE Turbulence Rettungs-ASS Turbulenz MAMS-EN031 Lovely Labrynth of the Silver Castle Liebliches Labrynth von der Silberburg MAMS-EN032 Diabellze the Original Sinkeeper Diabellze die Hüterin der Erbsünde MAMS-EN033 Fallen of Albaz Gefallener von Albaz MAMS-EN034 Incredible Ecclesia, the Virtuous Unglaubliche Ecclesia, die Tugendhafte MAMS-EN035 Super Starslayer TY-PHON - Sky Crisis Super-Sternenschlächter TY-PHON - Himmelskrise MAMS-EN036 Dingirsu, the Orcust of the Evening Star Dingirsu, der Orcust des Abendsterns MAMS-EN037 Ultimate Slayer Ultimativer Schlächter MAMS-EN038 Maliss in Underground Maliss im Untergrund MAMS-EN039 Funny Dark Rabbit Lustiges finsteres Kaninchen MAMS-EN040 Animimicat Animimikatze MAMS-EN041 Evil Box Böse Box MAMS-EN042 Dark-Eyes Illusionist Faceless Mage Dunkeläugiger gesichtsloser Illusionist MAMS-EN043 Blue-Eyes Toon Ultimate Dragon Blauäugiger ultimativer Toon-Drache MAMS-EN044 Perfect Toon World Perfekte Toon-Welt MAMS-EN045 Mind Scan Gedankenlesen MAMS-EN046 Witchcrafter Terracottan Hexwerkerin Terracottan MAMS-EN047 Witchcrafter Marka Hexwerkerin Marka MAMS-EN048 Witchcrafter Madame Rilliona Hexwerkerin Madam Rilliona MAMS-EN049 Witchcrafter Pupils Hexwerker-Schülerinnen MAMS-EN050 Witchcrafter Celebration Hexwerker-Feier MAMS-EN051 Witchcrafter Walpurgis Hexwerker-Walpurgis MAMS-EN052 Witchcrafter Distortion Hexwerker-Verzerrung MAMS-EN053 Unchained Oni of Shara Losgekettete Oni von Shara MAMS-EN054 Unchained Oni of Shyma Losgeketteter Oni von Shyma MAMS-EN055 Unchained Zealot - Kamra Losgeketteter Zelot - Kamra MAMS-EN056 Unchained Firelord of Yama Losgeketteter Feuerlord von Yama MAMS-EN057 Unchained Soul of Abominable Rage Losgekettete Seele der schrecklichen Raserei MAMS-EN058 Reincarnation of the Unchained Reinkarnation der Losgeketteten MAMS-EN059 Unchained Hunger Losgeketteter Hunger MAMS-EN060 Neo the Magic Swordsman Neo, magischer Schwertkämpfer MAMS-EN061 Magical Scientist Magieforscher MAMS-EN062 Despair from the Dark Verzweiflung aus der Finsternis MAMS-EN063 Berserk Gorilla Rasender Gorilla MAMS-EN064 Volcanic Scattershot Vulkanischer Streuschuss MAMS-EN065 The Big Saturn Der große Saturn MAMS-EN066 Unifrog Einhornfrosch MAMS-EN067 The Lady in Wight Die Herrin der Wichte MAMS-EN068 Prior of the Ice Barrier Prior der Eisbarriere MAMS-EN069 Toon Barrel Dragon Toon-Pistolendrache MAMS-EN070 Toon Buster Blader Toon-Buster-Klingenkämpfer MAMS-EN071 Red-Eyes Toon Dragon Rotäugiger Toon-Drache MAMS-EN072 Toon Dark Magician Toon-Dunkler Magier MAMS-EN073 Unchained Twins - Rakea Losgekettete Zwillinge - Rakea MAMS-EN074 Infinitrack Brutal Dozer Endloskette Brutale Raupe MAMS-EN075 Hop Ear Squadron Hoppelohr-Schwadron MAMS-EN076 Toon Black Luster Soldier Toon-Schwarz glänzender Soldat MAMS-EN077 Bone Archfiend Knochen-Erzunterweltler MAMS-EN078 Centur-Ion Trudea MAMS-EN079 Tachyon Cloudragon Tachyonen-Wolkendrache MAMS-EN080 Ancient Gear Statue Antike Antriebsstatue MAMS-EN081 Evil HERO Dead-End Prison Böser HELD Dead-End Prison MAMS-EN082 Regenesis Dragon Regenesis-Drache MAMS-EN083 Kaibaman the Legend Kaiba-Mann die Legende MAMS-EN084 DoomZ XII Zero - Drastea UntergangZ XII Null - Drastea MAMS-EN085 Radiant Typhoon Swen Glanztaifun Swen MAMS-EN086 Dogmatika Fleurdelis, the Thunderbolt Dogmatika Fleurdelis, der Blitzschlag MAMS-EN087 Elfnote Lucina MAMS-EN088 GMX Chairman Kimridge GMX-Vorsitzender Kimridge MAMS-EN089 Officiating Reverie Zeremonienleitende Reverie MAMS-EN090 Magistus Chorozo MAMS-EN091 Nerva the Power Patron of Creation Nerva die Machtpatronin der Schöpfung MAMS-EN092 Mixousia the Confounder Mixousia die Verwirrende MAMS-EN093 Askaan, the Bicorned Ghoti Askaan, der zweihörnige Ghoti MAMS-EN094 Bramble Rose Dragon Dornen-Rosendrache MAMS-EN095 Angelechy Enlisted Engelechy Rekrutiert MAMS-EN096 Madolche Teacher Glassouffle Magidolce-Lehrerin Brillouffle MAMS-EN097 Fairy Tail - Wiccat Märchenschweif - Hexkatze MAMS-EN098 Cyberse Wicckid Cyberse-Wicckind MAMS-EN099 Hraesvelgr, the Desperate Doom Eagle Hraesvelgr, der verzweifelte Schicksalsadler MAMS-EN100 Unchained Soul Lord of Yama Losgekettete Seele Lord von Yama MAMS-EN101 Makiu, the Magical Mist Makiu, der magische Nebel MAMS-EN102 Toon Table of Contents Toon-Inhaltsverzeichnis MAMS-EN103 Madolche Ticket Magidolce-Eintrittskarte MAMS-EN104 Toon Bookmark Toon-Lesezeichen MAMS-EN105 Sea Stealth II Heimlicher Angriff zu Wasser II MAMS-EN106 Awakening of the Crystal Ultimates Erwachen der Kristallultimaten MAMS-EN107 Evil Eyes Unleashed Entfesselte Bösaugen MAMS-EN108 Gordian Slicer Gordischer Schläger MAMS-EN109 Fairy Tail Ball Märchenschweif-Ball MAMS-EN110 Archfiend's Usurpation Machtergreifung des Erzunterweltlers MAMS-EN111 Fallen Paradise of the Sacred Beasts Verlorenes Paradies der heiligen Ungeheuer MAMS-EN112 Angelechy Problem Engelechy-Problem MAMS-EN113 Stellarnova Alpha Sternennova-Alpha MAMS-EN114 The Sanctified Darklord Der gesegnete Finsterlord MAMS-EN115 Kairyu-Shin's Dark Reef Kairyu-Shins dunkles Riff MAMS-EN116 Apophis the Serpent Apophis die Schlange MAMS-EN117 Curse of Diabell Diabells Fluch MAMS-EN118 Blitzclique Alternator Blitzcliquen-Wechselstromgenerator MAMS-EN119 Angelechy Disturbance Engelechy-Störung MAMS-EN120 Blue-Eyes Toon Dragon Blauäugiger Toon-Drache MAMS-EN121 Toon Dark Magician Girl Toon-Dunkles Magier-Mädchen MAMS-EN122 Witchcrafter Madame Verre Hexwerkerin Madam Verre MAMS-EN123 Witchcrafter Vice-Madame Hexwerkerin Vize-Madam MAMS-EN124 Unchained Abomination Losgekettete Scheußlichkeit MAMS-EN125", "klein": false, "mass": [335, 621], "galerie": [["mams-1.webp", 795, 719], ["mams-2.webp", 795, 348], ["mams-3.webp", 1400, 788], ["mams-4.webp", 1400, 788]], "karten": true, "kuerzel": "MAMS", "set_umfang": 125, "ean": "", "alter": "", "warnung": ""}, {"kurz": "cori", "zeile": "Display", "name": "Chaos Origins", "voll": "Chaos Origins", "spiel": "ygo", "art": "display", "typ": "Display", "bald": "", "neu": false, "foto": true, "daten": [["Inhalt", "24 Booster mit je 9 Karten"], ["Ausgabe", "Englisch"], ["Erschienen", "2. Juli 2026"]], "lang": "ENG", "packung": [24, 9, 0], "verteilung": [[10, "Secret Rare"], [14, "Ultra Rare"], [26, "Super Rare"], [50, "Common"]], "varianten": [["Starlight Rare", "20 Karten des Sets"], ["Extended Art", "5 Karten des Sets, als Ultra Rare und als Starlight Rare"]], "zusatz": "", "text": "", "schlagworte": "CORI-EN001 Black Chaos Schwarzes Chaos Secret Rare Starlight Rare CORI-EN002 Skull Archfiend of Chaos Schädel-Erzunterweltler des Chaos Super Rare CORI-EN003 Celtic Mystic Keltenmystiker CORI-EN004 Griffoh Ultra Rare CORI-EN005 Inferno of the Sacred Beasts - Uria, Lord of Searing Flames Inferno der heiligen Ungeheuer - Uria, Herr der reißenden Flammen CORI-EN006 Calamity of the Sacred Beasts - Hamon, Lord of Striking Thunder Katastrophe der heiligen Ungeheuer - Hamon, Herr des tosenden Donners CORI-EN007 Infinity of the Sacred Beasts - Raviel, Lord of Phantasms Unendlichkeit der heiligen Ungeheuer - Raviel, Herr der Phantome CORI-EN008 Summoner of the Sacred Beasts Beschwörer der heiligen Ungeheuer CORI-EN009 Martyr of the Sacred Beasts Märtyrer der heiligen Ungeheuer CORI-EN010 Whisker Blitzclique CORI-EN011 Surge Blitzclique Stoß Blitzclique CORI-EN012 Crackle Blitzclique Knister Blitzclique CORI-EN013 Grain Blitzclique Korn Blitzclique CORI-EN014 Emi Blitzclique Ems Blitzclique CORI-EN015 Aleister the Reminiscent Aleister der sich Erinnernde CORI-EN016 Aiwass, Divine Spirit of the Law Aiwass, göttlicher Geist des Gesetzes CORI-EN017 Virakam, the Divine Spirit of Artifice Virakam, der göttliche Geist der Kunstfertigkeit CORI-EN018 The Phantom Knights of Decayed Cloak Die Phantomritter des Verwesten Umhangs CORI-EN019 The Phantom Knights of Doomed Soleret Die Phantomritter des Verhängnisvollen Eisenschuhs Common CORI-EN020 S-Force Signify S-Kraft Signify CORI-EN021 Melffy Rabbys Melffy-Kanis CORI-EN022 Phara the Primordial Goddess Phara die Urgöttin CORI-EN023 Astrazma Urania CORI-EN024 Sorcerer of the Swamp Zauberer aus dem Sumpf CORI-EN025 Twilight Specter Rayrage Zwielichtgespenst Raylussion CORI-EN026 Gray Layer CORI-EN027 Magician of Dark Chaos - Black Chaos Magier des dunklen Chaos - Schwarzes Chaos CORI-EN028 Black Luster Soldier - Soldier of Light and Darkness Schwarz Glänzender Soldat - Soldat des Lichts und der Finsternis CORI-EN029 The Chaotic Phantasmal Sacred Beasts Die chaotischen phantasmalen heiligen Ungeheuer CORI-EN030 Invoked Sorath Beschworener Sorath CORI-EN031 Invoked Baybarron Beschworene Baybaron CORI-EN032 Invoked Oceanus Beschworener Okeanos CORI-EN033 Hyperinvoked Aeon Hyperbeschworener Äon CORI-EN034 Melffys' Joyful Surprise Freudige Überraschung der Melffys CORI-EN035 Elfnote June Pride Elfnote Junistolz CORI-EN036 Glitch Clutch Nullgainer Glitchgriff-Nullgainer CORI-EN037 The Phantom Knights of Malevolent Scythe Die Phantomritter der Heimtückischen Sense CORI-EN038 Melffy Godmommy Melffy-Patenmami CORI-EN039 Purification Power Patron Reinigungs-Machtpatron CORI-EN040 S-Force Nightcatcher S-Kraft Nightcatcher CORI-EN041 S-Force Mystify S-Kraft Mystify CORI-EN042 Clown Crew Dristy Clowntrupp Dristy CORI-EN043 Zenna's Deceiving Doll Maidens Zennas trügerische Puppenmädchen CORI-EN044 Light and Darkness Ritual Ritual von Licht und Finsternis CORI-EN045 Chaos Mystic Box Mystische Chaosbox CORI-EN046 Chaos Magical Hats Magische Chaoshüte CORI-EN047 Sacred Beasts Released Befreiung der heiligen Ungeheuer CORI-EN048 Fallen Paradise of the Sacred Beasts Verlorenes Paradies der heiligen Ungeheuer CORI-EN049 Sacred Beasts Thunderclap Donnerschlag der heiligen Ungeheuer CORI-EN050 Hideout in the Sky, Coulomb Versteck im Himmel, Coulomb CORI-EN051 Blitzclique - Breakaway Blitzclique - Zerschmettern CORI-EN052 Blitzclique - Steppleader Blitzclique - Leitblitz CORI-EN053 Invocation - \"Sword\" Beschwörung - „Schwert“ CORI-EN054 Sacred Spirit Sword Aiwass Heiliges Geisterschwert Aiwass CORI-EN055 Prohibitive Power Patron Purview - Vilaea Ausschließlicher Machtpatron-Bereich - Vilaea CORI-EN056 Theorealize Past Lull Theorealisieren der vergangenen Ruhe CORI-EN057 The Phantom Knights' Rank-Up-Magic Requiem Rangsteigerungszauber-Requiem für die Phantomritter CORI-EN058 S-Force Origin S-Kraft-Ursprung CORI-EN059 Melffy Footsteps Melffy am Berg CORI-EN060 Spiritual Power Recovery Potion Regenerationstrank der spirituellen Kraft CORI-EN061 Pot of Sloth Topf der Faulheit CORI-EN062 Ragged Records of Rites Zerrissene Aufzeichnungen der Riten CORI-EN063 Superconductive Plasma Blast Superleitender Plasmaknall CORI-EN064 Summer Sommer CORI-EN065 Mind Shuffle Gedankenvermischung CORI-EN066 Sacred Beasts Combined Assault Gemeinsamer Angriff der heiligen Ungeheuer CORI-EN067 Abyss of the Sacred Beasts Abgrund der heiligen Ungeheuer CORI-EN068 Blitzclique Return Stroke Blitzcliquen-Rückblitz CORI-EN069 Blitzclique Alternator Blitzcliquen-Wechselstromgenerator CORI-EN070 Gamma Summon Gamma-Beschwörung CORI-EN071 Power Patron Shade of the Final Hour Machtpatron-Schatten der letzten Stunde CORI-EN072 Elfnotes: Quatrain of Succession Elfnoten: Vierzeiler der Abfolge CORI-EN073 The Phantom Knights of Umbrage Veil Die Phantomritter des Anstößigen Schleiers CORI-EN074 S-Force World Sorting S-Kraft-Weltsortierung CORI-EN075 Melffy Playtime Surprise Melffy-Spielzeit-Überraschung CORI-EN076 Clown Crew Finale Clowntrupp-Finale CORI-EN077 Foolish Trap Hole Törichte Fallgrube CORI-EN078 Lane Restriction Spurbeschränkung CORI-EN079 Annihilate Retroglight Auslöschungs-Rücklauflicht CORI-EN080 Garden of Talistones Garten der Talisteine CORI-EN081 Witness of the Ancient Zeuge der Uralten CORI-EN082 Distrust Paranoia Misstrauensparanoia CORI-EN083 Yomagna the Fire Phantom Yomagna das Feuerphantom CORI-EN084 Thundercrash Snarecrow Donnerschlag-Strickscheuche CORI-EN085 Mixousia the Confounder Mixousia die Verwirrende CORI-EN086 Shamanite Shamanknight Schamanit-Schamanenritter CORI-EN087 Cerynemesia, Mystical Beast of the Forest Cerynemesia, mystisches Ungeheuer des Waldes CORI-EN088 Imposter Shift Hochstaplerverschiebung CORI-EN089 Mortilux Heruvur CORI-EN090 Angelechy Shatranga Engelechy Shatranga CORI-EN091 Angelechy Bastion Engelechy Bastion CORI-EN092 Angelechy Destrier Engelechy Destrier CORI-EN093 Angelechy Enlisted Engelechy Rekrutiert CORI-EN094 Angelechy Problem Engelechy-Problem CORI-EN095 Angelechy Disturbance Engelechy-Störung CORI-EN096 Angelechy Opening to e4 Engelechy-Eröffnung auf e4 CORI-EN097 Ignihorse Dragonis Zündpferd Dragonis CORI-EN098 Stealth Angecradle Tarn-Angewiege CORI-EN099 Possessed Destiny - Wynn Besessenes Schicksal - Wynn CORI-EN100 The Three Champions of Swordsoul Die drei Schwertseelen", "klein": false, "mass": [523, 603], "galerie": [["cori-1.webp", 506, 607], ["cori-2.webp", 760, 716]], "karten": true, "kuerzel": "CORI", "set_umfang": 100, "ean": "", "alter": "", "warnung": ""}, {"kurz": "gfp2", "zeile": "Tuckbox", "name": "Ghosts From the Past 2", "voll": "Ghosts From the Past: The 2nd Haunting", "spiel": "ygo", "art": "box", "typ": "Tuckbox", "bald": "", "neu": false, "foto": true, "daten": [["Inhalt", "4 Packs mit je 5 Karten, alle Ultra Rare"], ["Ausgabe", "Englisch, 1. Auflage"], ["Erschienen", "5. Mai 2022"]], "lang": "ENG", "packung": [4, 5, 0], "verteilung": [], "varianten": [["Ghost Rare", "In jedem Pack kann eine Karte eine Ghost Rare sein"]], "zusatz": "Alle Karten in den Packs sind Ultra Rares.", "text": "", "schlagworte": "GFP2-EN001 Crystal Beast Rainbow Dragon Kristallungeheuer Regenbogendrache Ultra Rare GFP2-EN002 D/D/D Vice King Requiem D/D/D-Vizekönig Requiem GFP2-EN003 Elemental HERO Neos Kluger Elementar-HELD Neos Kluger GFP2-EN004 Odd-Eyes Rebellion Dragon Overlord Buntäugiger Rebellionsdrache Oberherrscher GFP2-EN005 Decode Talker Heatsoul Dekodier-Sprecher Heißseele GFP2-EN006 Borrelend Dragon Kalliberende-Drache GFP2-EN007 Majesty Hyperion Majestät Hyperion GFP2-EN008 The Agent of Life - Neptune Sendbote des Lebens - Neptun GFP2-EN009 The Executor of the Underworld - Pluto Vollstrecker der Unterwelt - Pluto GFP2-EN010 Masterflare Hyperion Meisterfeuer Hyperion GFP2-EN011 Protector of The Agents - Moon Beschützerin der Sendboten - Mond GFP2-EN012 The Chorus in the Sky Der Chor im Himmel GFP2-EN013 The Sacred Waters in the Sky Das heilige Wasser im Himmel GFP2-EN014 Fallen Sanctuary Gefallene Zuflucht GFP2-EN015 Flint Cragger Steinbrecher GFP2-EN016 Shell Knight Schalenritter GFP2-EN017 Infernity Sage Ewig infernaler Weiser GFP2-EN018 Infernity Pawn Ewig infernaler Bauer GFP2-EN019 Fossil Machine Skull Convoy Fossile Maschine - Totenkopfkonvoi GFP2-EN020 Fossil Machine Skull Wagon Fossile Maschine - Totenkopfwagen GFP2-EN021 Fossil Machine Skull Buggy Fossile Maschine - Totenkopfbuggy GFP2-EN022 Contract with the Void Vertrag mit der Leere GFP2-EN023 Void Cauldron Kessel der Leere GFP2-EN024 Code Exporter Code-Exportierer GFP2-EN025 Salamangreat Blaze Dragon Grosalamander Lohendrache GFP2-EN026 Brute Enforcer Finsterer Vollstrecker GFP2-EN027 Altergeist Failover Altergeist-Ausfallsicherung GFP2-EN028 Trackblack GFP2-EN029 Puppet Queen Königin der Puppen GFP2-EN030 Motor Shell Motorenhülle GFP2-EN031 Leraje the God of Archery Leraje der König der Bogenschützen GFP2-EN032 Onmoraki GFP2-EN033 Dark Alligator Dunkler Alligator GFP2-EN034 Reptia Egg Reptia-Ei GFP2-EN035 Performapal Miss Director Künstlerkumpel Fräulein Direktor GFP2-EN036 Primal Dragon, the Primordial Urdrache, der Ursprüngliche GFP2-EN037 Samsara Dragon Samsara-Drache GFP2-EN038 Cocatorium the Heavy Metal Avian Cocatorium der Schwermetallvogel GFP2-EN039 Chaos Grepher Chaos-Grepher GFP2-EN040 Proxy Horse Proxypferd GFP2-EN041 Outburst Dragon Ausbruchdrache GFP2-EN042 Victorica, Angel of Bravery Victorica, Engel der Tapferkeit GFP2-EN043 Rookie Warrior Lady Rekrutenkriegerlady GFP2-EN044 Time Thief Temporwhal Zeitdieb Temporwhal GFP2-EN045 Chronicle Magician Chronikmagier GFP2-EN046 Mystical Shine Ball Kugel des mystischen Scheins GFP2-EN047 Master Hyperion Meister Hyperion GFP2-EN048 The Agent of Wisdom - Mercury Sendbote der Weisheit - Merkur GFP2-EN049 The Agent of Creation - Venus Sendbotin der Schöpfung - Venus GFP2-EN050 The Agent of Mystery - Earth Sendbotin der Rätsel - Erde GFP2-EN051 The Agent of Force - Mars Sendbote der Macht - Mars GFP2-EN052 The Agent of Miracles - Jupiter Sendbote der Wunder - Jupiter GFP2-EN053 The Agent of Judgment - Saturn Sendbote des Gerichts - Saturn GFP2-EN054 The Agent of Entropy - Uranus Sendbote der Ordnung - Uranus GFP2-EN055 Vision HERO Minimum Ray Visions-HELD Minimum Ray GFP2-EN056 Vision HERO Multiply Guy Visions-HELD Multiply Guy GFP2-EN057 Vision HERO Increase Visions-HELD Increase GFP2-EN058 Vision HERO Poisoner Visions-HELD Poisoner GFP2-EN059 Vision HERO Faris Visions-HELD Faris GFP2-EN060 Vision HERO Vyon Visions-HELD Vyon GFP2-EN061 Vision HERO Gravito Visions-HELD Gravito GFP2-EN062 Inzektor Hornet Insektor Hornisse GFP2-EN063 Inzektor Giga-Mantis Insektor Giga-Gottesanbeterin GFP2-EN064 Ghostrick Lantern Geistertrick-Laterne GFP2-EN065 Ghostrick Specter Geistertrick-Gespenst GFP2-EN066 Ghostrick Jiangshi Geistertrick-Jiangshi GFP2-EN067 Ghostrick Stein Geistertrick-Frankenstein GFP2-EN068 Ghostrick Mary Geistertrick-Mary GFP2-EN069 Ghostrick Mummy Geistertrick-Mumie GFP2-EN070 Vampire Sorcerer Vampirzauberer GFP2-EN071 Shadow Vampire Schattenvampir GFP2-EN072 Vampire Grace Vampirgrazie GFP2-EN073 Vampire Duke Vampirgraf GFP2-EN074 D/D Swirl Slime D/D-Wirbelschleim GFP2-EN075 D/D Necro Slime D/D-Nekroschleim GFP2-EN076 D/D Savant Copernicus D/D-Gelehrter Copernicus GFP2-EN077 D/D Lamia D/D-Lamia GFP2-EN078 D/D Savant Thomas D/D-Gelehrter Thomas GFP2-EN079 D/D/D Destiny King Zero Laplace D/D/D-Schicksalskönig Zero Laplace GFP2-EN080 Go! - D/D/D Divine Zero King Rage Los! - D/D/D-Himmels-Null-König Rage GFP2-EN081 Code Radiator Code-Lüfter GFP2-EN082 Code Generator Code-Generator GFP2-EN083 Tenyi Spirit - Adhara Tenyi-Geist - Adhara GFP2-EN084 Tenyi Spirit - Shthana Tenyi-Geist - Shthana GFP2-EN085 Tenyi Spirit - Mapura Tenyi-Geist - Mapura GFP2-EN086 Tenyi Spirit - Nahata Tenyi-Geist - Nahata GFP2-EN087 Tenyi Spirit - Vishuda Tenyi-Geist - Vishuda GFP2-EN088 Tenyi Spirit - Ashuna Tenyi-Geist - Ashuna GFP2-EN089 Mardel, Generaider Boss of Light Mardel, Generaider-Boss des Lichts GFP2-EN090 Hela, Generaider Boss of Doom Hela, Generaider-Boss des Untergangs GFP2-EN091 Whitebeard, the Plunder Patroll Helm Weißbart, der Plünderpatrouillen-Ausguck GFP2-EN092 Redbeard, the Plunder Patroll Matey Rotbart, der Plünderpatrouillen-Matrose GFP2-EN093 Bluebeard, the Plunder Patroll Shipwright Blaubart, der Plünderpatrouillen-Schiffsbauer GFP2-EN094 Goldenhair, the Newest Plunder Patroll Goldhaar, die Plünderpatrouillen-Novizin GFP2-EN095 Despian Comedy Despianische Komödie GFP2-EN096 Despian Tragedy Despianische Tragödie GFP2-EN097 Aluber the Jester of Despia Aluber der Narr von Despia GFP2-EN098 Dramaturge of Despia Dramaturg von Despia GFP2-EN099 Manju of the Ten Thousand Hands Manju der Zehntausend Hände GFP2-EN100 Alien Ammonite Außerirdischer Ammonit GFP2-EN101 Malefic Cyber End Dragon Niederträchtiger Cyber End-Drache GFP2-EN102 Doppelwarrior Doppelkrieger GFP2-EN103 Mecha Phantom Beast Coltwing Mecha-Phantomungeheuer Coltflügel GFP2-EN104 Box of Friends Eine Kiste voller Freunde GFP2-EN105 Galaxy Soldier Galaxiesoldat GFP2-EN106 Raiza the Mega Monarch Raiza der Megamonarch GFP2-EN107 Deskbot 001 Büroboter 001 GFP2-EN108 Retaliating \"C\" Vergeltendes „C“ GFP2-EN109 Cipher Twin Raptor Cipher-Zwillingsraptor GFP2-EN110 Wandering King Wildwind Wandernder König Wildwind GFP2-EN111 Dotscaper GFP2-EN112 Tatsunecro Tatsunekro GFP2-EN113 Doomking Balerdroch Untergangskönig Balerdroch GFP2-EN114 Necroworld Banshee Nekrowelt-Banshee GFP2-EN115 Glow-Up Bloom Aufblühende Blüte GFP2-EN116 Reptilianne Lamia Reptilianische Lamia GFP2-EN117 Mathmech Addition Mathemech Addition GFP2-EN118 Rare Fish Seltener Fisch GFP2-EN119 Mystical Sand Mystischer Sand GFP2-EN120 Great Mammoth of Goldfine Großes Mammut von Goldfine GFP2-EN121 Rose Spectre of Dunn Rosengespenst von Dunn GFP2-EN122 Sanwitch Sanexe GFP2-EN123 Chimeratech Fortress Dragon Chimeratech-Festungsdrache GFP2-EN124 Chimeratech Rampage Dragon Chimeratech-Amoklaufdrache GFP2-EN125 Dark Magician the Dragon Knight Dunkler Magier, der Drachenritter GFP2-EN126 Chimeratech Megafleet Dragon Chimeratech-Megaflottendrache GFP2-EN127 Quintet Magician Quintettmagier GFP2-EN128 Plunder Patrollship Lys Plünderpatrouillen-Schiff Lys GFP2-EN129 Fossil Warrior Skull Knight Fossilkrieger Schädelritter GFP2-EN130 Baxia, Brightness of the Yang Zing Baxia, Glanz des Yang Zing GFP2-EN131 Yazi, Evil of the Yang Zing Yazi, Übel des Yang Zing GFP2-EN132 Nirvana High Paladin Hoher Nirvana-Paladin GFP2-EN133 Red-Eyes Zombie Necro Dragon Rotäugiger Zombie-Nekrodrache GFP2-EN134 Geomathmech Final Sigma Geomathemech Letztes Sigma GFP2-EN135 Plunder Patrollship Brann Plünderpatrouillen-Schiff Brann GFP2-EN136 Cupid Pitch Pitch-Amor GFP2-EN137 Princess Cologne Prinzessin Kölnisch GFP2-EN138 Crimson Knight Vampire Bram Blutroter Rittervampir Bram GFP2-EN139 Ghostrick Dullahan Geistertrick-Dullahan GFP2-EN140 Ghostrick Socuteboss Geistertrick-Süßerboss GFP2-EN141 Sky Cavalry Centaurea Himmelskavallerie Kornblume GFP2-EN142 D/D/D Duo-Dawn King Kali Yuga D/D/D-Duo-Dämmerungskönig Kali Yuga GFP2-EN143 Number 38: Hope Harbinger Dragon Titanic Galaxy Nummer 38: Hoffnungsvorbote Drachentitanengalaxie GFP2-EN144 Number 60: Dugares the Timeless Nummer 60: Dugares der Zeitlose GFP2-EN145 Number 97: Draglubion Nummer 97: Drachlubion GFP2-EN146 Primathmech Laplacian Primathemech Laplace GFP2-EN147 Jormungandr, Generaider Boss of Eternity Jormungandr, Generaider-Boss der Ewigkeit GFP2-EN148 Plunder Patrollship Moerk Plünderpatrouillen-Schiff Moerk GFP2-EN149 Crystron Halqifibrax Kristron Halqifibrax GFP2-EN150 Vampire Sucker Vampirsaugerin GFP2-EN151 The Sanctuary in the Sky Die Zuflucht im Himmel GFP2-EN152 The Flute of Summoning Kuriboh Die Flöte der Kuriboh-Beschwörung GFP2-EN153 Advanced Ritual Art Fortgeschrittene Ritualkunst GFP2-EN154 Zombie World Zombiewelt GFP2-EN155 Reptilianne Spawn Reptilianische Brut GFP2-EN156 Inzektor Sword - Zektkaliber Insektorschwert - Sektkalibur GFP2-EN157 Vampire Kingdom Vampir-Königreich GFP2-EN158 Yang Zing Prana Atem des Yang Zing GFP2-EN159 Dark Contract with the Gate Dunkler Vertrag mit dem Tor GFP2-EN160 Dark Contract with the Swamp King Dunkler Vertrag mit dem Sumpfkönig GFP2-EN161 Domain of the True Monarchs Domäne der wahren Monarchen GFP2-EN162 The Sanctum of Parshath Das Heiligtum von Parshath GFP2-EN163 Generaider Boss Stage Generaider-Bosslevel GFP2-EN164 Plunder Patroll Shipyarrrd Plünderpatrouillen-Werft GFP2-EN165 Heavenly Dragon Circle Himmlischer Drachenkreis GFP2-EN166 Fossil Fusion Fossilfusion GFP2-EN167 Despia, Theater of the Branded Despia, Theater der Markierten GFP2-EN168 Vampire Takeover Vampirübernahme GFP2-EN169 Yang Zing Brutality Yang Zing-Brutalität GFP2-EN170 Pendulum Area Pendelgebiet GFP2-EN171 Nine Pillars of Yang Zing Neun Säulen von Yang Zing GFP2-EN172 Vampire Domination Vampirherrschaft GFP2-EN173 Cynet Conflict Cynet-Konflikt GFP2-EN174 Fists of the Unrivaled Tenyi Fäuste des unvergleichlichen Tenyi GFP2-EN175 Blue-Eyes White Dragon Blauäugiger w. Drache Ghost Rare GFP2-EN176 Red-Eyes Black Dragon Rotäugiger schwarzer Drache GFP2-EN177 Dark Magician Girl Dunkles Magier-Mädchen GFP2-EN178 Cyber Dragon Cyber Drache GFP2-EN179 Dark Armed Dragon Finsterer bewaffneter Drache GFP2-EN180 The Winged Dragon of Ra - Sphere Mode Der geflügelte Drache von Ra - Kugelmodus GFP2-EN181 Blue-Eyes Ultimate Dragon Blauäugiger ultimativer Drache GFP2-EN182 Red Dragon Archfiend Rotdrachen-Erzunterweltler GFP2-EN183 The Eye of Timaeus Das Auge von Timaeus", "klein": false, "mass": [540, 516], "galerie": [], "karten": true, "kuerzel": "GFP2", "set_umfang": 183, "ean": "", "alter": "", "warnung": ""}, {"kurz": "gftp", "zeile": "Tuckbox", "name": "Ghosts From the Past", "voll": "Ghosts From the Past", "spiel": "ygo", "art": "box", "typ": "Tuckbox", "bald": "", "neu": false, "foto": true, "daten": [["Inhalt", "3 Packs mit je 5 Karten"], ["Ausgabe", "Englisch, 1. Auflage"], ["Erschienen", "15. April 2021"]], "lang": "ENG", "packung": [3, 5, 0], "verteilung": [[5, "Ghost Rare"], [127, "Ultra Rare"]], "varianten": [], "zusatz": "", "text": "", "schlagworte": "GFTP-EN001 Vampire Voivode Vampir Voivode Ultra Rare GFTP-EN002 Laval Archer Laval-Bogenschütze GFTP-EN003 Lavalval Salamander Lavalval-Salamander GFTP-EN004 Hieratic Sky Dragon Overlord of Heliopolis Priesterlicher Himmelsdrachen-Overlord von Heliopolis GFTP-EN005 Hieratic Seal of Creation Priesterliches Siegel der Schöpfung GFTP-EN006 Nehshaddoll Genius Nehschattenpuppe Genie GFTP-EN007 Helshaddoll Hollow Helschattenpuppe Leer GFTP-EN008 Nekroz of Areadbhair Nekroz von Areadbhair GFTP-EN009 Fairy Tail - Rochka Märchenschweif - Rochka GFTP-EN010 Fairy Tale Tails Märchen-Schweife GFTP-EN011 Galaxy-Eyes Cipher X Dragon Galaxieaugen-Cipher-X-Drache GFTP-EN012 Time Thief Adjuster Zeitdiebin Regulierer GFTP-EN013 Time Thief Double Barrel Zeitdieb Doppel-Federhaus GFTP-EN014 Sunseed Genius Loci Sonnensamen-Genie Loci GFTP-EN015 Sunvine Maiden Sonnenranken-Maid GFTP-EN016 Sunseed Shadow Sonnensamen-Schatten GFTP-EN017 Sunseed Twin Sonnensamen-Zwilling GFTP-EN018 Sunavalon Dryas Sonnenavalon-Dryas GFTP-EN019 Sunavalon Dryades Sonnenavalon-Dryaden GFTP-EN020 Sunavalon Dryanome Sonnenavalon-Dryanome GFTP-EN021 Sunavalon Dryatrentiay Sonnenavalon-Dryatrentiay GFTP-EN022 Sunvine Gardna Sonnenranken-Wache GFTP-EN023 Sunvine Healer Sonnenranken-Heiler GFTP-EN024 Sunvine Thrasher Sonnenranken-Drescher GFTP-EN025 Sunvine Shrine Sonnenranken-Schrein GFTP-EN026 Sunavalon Bloom Sonnenavalon-Blüte GFTP-EN027 Starry Night, Starry Dragon Sternendrache in sternenklarer Nacht GFTP-EN028 Starry Knight Rayel Sternenritterin Rayel GFTP-EN029 Starry Knight Astel Sternenritter Astel GFTP-EN030 Starry Knight Flamel Sternenritter Flamel GFTP-EN031 Starry Knight Balefire Signalfeuer der Sternenritter GFTP-EN032 Starry Knight Sky Himmel der Sternenritter GFTP-EN033 Starry Knight Ceremony Zeremonie der Sternenritter GFTP-EN034 Starry Knight Arrival Ankunft der Sternenritter GFTP-EN035 Starry Knight Blast Feuerböe der Sternenritter GFTP-EN036 Dragunity Arma Gram Dracheneinheit Waffe Gram GFTP-EN037 Dragunity Legatus Dracheneinheit Legatus GFTP-EN038 Dragunity Remus Dracheneinheit Remus GFTP-EN039 Dragunity Draft Einberufung der Dracheneinheit GFTP-EN040 Dragunity Whirlwind Wirbelwind der Dracheneinheit GFTP-EN041 Dragunity Glow Glühen der Dracheneinheit GFTP-EN042 Dragunity Oubliette Kerker der Dracheneinheit GFTP-EN043 Dragunity Knight - Areadbhair Dracheneinheit-Ritter - Areadbhair GFTP-EN044 Shooting Star Dragon T.G. EX Sternschnuppen-Drache T.G. EX GFTP-EN045 Red Supernova Dragon Roter Supernova-Drache GFTP-EN046 Laval Volcano Handmaiden Laval-Vulkan-Dienstmädchen GFTP-EN047 Lavalval Dragon Lavalval-Drache GFTP-EN048 Molten Conduction Field Geschmolzenes Leitungsfeld GFTP-EN049 Hieratic Dragon of Eset Priesterlicher Drache von Eset GFTP-EN050 Hieratic Dragon of Tefnuit Priesterlicher Drache von Tefnuit GFTP-EN051 Hieratic Dragon King of Atum Priesterlicher Drachenkönig von Atum GFTP-EN052 Hieratic Sun Dragon Overlord of Heliopolis Priesterlicher Sonnendrachen-Overlord von Heliopolis GFTP-EN053 Hieratic Seal of the Heavenly Spheres Priesterliches Siegel der Himmlischen Sphären GFTP-EN054 Hieratic Seal of Convocation Priesterliches Siegel der Einberufung GFTP-EN055 Hieratic Seal of Supremacy Priesterliches Siegel der Überlegenheit GFTP-EN056 Hieratic Seal of Banishment Priesterliches Siegel der Verbannung GFTP-EN057 Hieratic Seal of Reflection Priesterliches Siegel der Reflexion GFTP-EN058 Hieratic Seal From the Ashes Priesterliches Siegel aus der Asche GFTP-EN059 Galaxy-Eyes Cipher Blade Dragon Galaxieaugen-Cipherklingen-Drache GFTP-EN060 Time Thief Winder Zeitdieb Uhrkrone GFTP-EN061 Time Thief Bezel Ship Zeitdieb Lünettenschiff GFTP-EN062 Time Thief Regulator Zeitdieb Regulator GFTP-EN063 Time Thief Chronocorder Zeitdieb Chronocorder GFTP-EN064 Time Thief Redoer Zeitdieb Wiederholer GFTP-EN065 Time Thief Perpetua Zeitdiebin Perpetua GFTP-EN066 Time Thief Hack Zeitdieb Hacker GFTP-EN067 Time Thief Startup Zeitdieb-Inbetriebnahme GFTP-EN068 Time Thief Flyback Zeitdieb Flyback GFTP-EN069 Time Thief Retrograde Zeitdieb-Zurückdrehung GFTP-EN070 Seiyaryu GFTP-EN071 Hyozanryu GFTP-EN072 Arkbrave Dragon Tapferer Archendrache GFTP-EN073 Dragunity Phalanx Dracheneinheit Phalanx GFTP-EN074 Gigantes GFTP-EN075 Armed Dragon LV10 Bewaffneter Drache LV10 GFTP-EN076 Mist Valley Baby Roc Nebeltal-Babyroc GFTP-EN077 Evil Thorn Übler Dorn GFTP-EN078 Mine Mole Minenmaulwurf GFTP-EN079 Photon Thrasher Photonendrescher GFTP-EN080 Madolche Puddingcess Magidolce Puddzessin GFTP-EN081 Tackle Crusader Greifer-Kreuzritter GFTP-EN082 Thestalos the Mega Monarch Thestalos der Megamonarch GFTP-EN083 Re-Cover Zurückbuchen GFTP-EN084 Raidraptor - Tribute Lanius Überfallraptor - Tributlanius GFTP-EN085 Kozmo Tincan Kozmo-Blechbüchse GFTP-EN086 Kozmoll Dark Lady Kozmoll Dunkeldame GFTP-EN087 Raremetalfoes Bismugear Seltmetallfose-Wismurüstung GFTP-EN088 Backup Secretary Sicherungssekretärin GFTP-EN089 Salamangreat Falco Grosalamander Falko GFTP-EN090 Danger! Thunderbird! Gefahr! Donnervogel! GFTP-EN091 Madolche Petingcessoeur Magidolce Puddkleinschweszessin GFTP-EN092 Salamangreat Fowl Grosalamander Federvieh GFTP-EN093 Dragon Knight Draco-Equiste Draco-Equitaner, Drachenritter GFTP-EN094 Metalfoes Orichalc Metallfose-Orichalc GFTP-EN095 Metalfoes Mithrilium Metallfose-Mithrilium GFTP-EN096 Meteor Black Comet Dragon Meteorschwarzer Kometendrache GFTP-EN097 Buster Dragon Buster-Drache GFTP-EN098 Artifact Durendal Artefakt Durendal GFTP-EN099 Dark Requiem Xyz Dragon Finsterer Requiem-Xyz-Drache GFTP-EN100 Metalfoes Steelen Metallfose-Stahlen GFTP-EN101 Metalfoes Silverd Metallfose-Silberogel GFTP-EN102 Metalfoes Goldriver Metallfose-Goldfahrer GFTP-EN103 Metalfoes Volflame Metallfose-Volflamme GFTP-EN104 Madolche Fresh Sistart Magidolce Frische Schwestorte GFTP-EN105 Update Jammer Update-Störer GFTP-EN106 Splash Mage Schwallmagier GFTP-EN107 Salvage Reparieren GFTP-EN108 Geartown Antriebsstadt GFTP-EN109 Emergency Teleport Notfallteleport GFTP-EN110 Ojama Country Ojama-Land GFTP-EN111 Miracle Synchro Fusion Wunder-Synchrofusion GFTP-EN112 Mask Change Maskenwechsel GFTP-EN113 Mask Change II Maskenwechsel II GFTP-EN114 Resonator Engine Resonatormaschine GFTP-EN115 Resonator Call Resonatorruf GFTP-EN116 Xyz Burst Xyz-Ausbruch GFTP-EN117 Madolche Chateau Magidolce-Schloss GFTP-EN118 Metalfoes Fusion Metallfose-Fusion GFTP-EN119 Orcustrated Return Orcustrierte Rückkehr GFTP-EN120 Royal Prison Königliches Gefängnis GFTP-EN121 The Monarchs Erupt Die Monarchen brechen hervor GFTP-EN122 Phantom Knights' Fog Blade Nebelklinge der Phantomritter GFTP-EN123 Kozmojo GFTP-EN124 Metalfoes Counter Metallfose-Konter GFTP-EN125 Metalfoes Combination Metallfose-Kombination GFTP-EN126 Evenly Matched Ausgeglichener Zweikampf GFTP-EN127 Terror of Trishula Schrecken von Trishula GFTP-EN128 Dark Magician Dunkler Magier Ghost Rare GFTP-EN129 Blue-Eyes Alternative White Dragon Blauäugiger alternativer weißer Drache GFTP-EN130 Crystal Wing Synchro Dragon Kristallflügel-Synchrodrache GFTP-EN131 Firewall Dragon Firewall-Drache GFTP-EN132 Black Luster Soldier - Soldier of Chaos Schwarz Glänzender Soldat - Soldat des Chaos", "klein": false, "mass": [511, 505], "galerie": [], "karten": true, "kuerzel": "GFTP", "set_umfang": 132, "ean": "", "alter": "", "warnung": ""}, {"kurz": "yac1", "zeile": "Display", "name": "Original Artwork Collection", "voll": "Yu-Gi-Oh! Original Artwork Collection", "spiel": "ygo", "art": "display", "typ": "Display", "bald": "", "neu": false, "foto": true, "daten": [["Inhalt", "15 Packs mit je 4 Karten"], ["Ausgabe", "Japanisch (OCG)"], ["Erschienen", "26. September 2026"]], "lang": "JP", "packung": [15, 4, 0], "verteilung": [], "varianten": [["Prismatic Secret Rare", "38 Karten des Sets"], ["Grand Master Rare", "10 der Ultra Rares, mit Seriennummer"]], "zusatz": "Eine Box enthält nicht alle 100 Karten.", "text": "", "schlagworte": "YAC1-JP001 Exodia the Obliterator Ultra Rare Secret Rare Prismatic Secret Rare Grand Master Rare YAC1-JP002 Perfect Eclosion - Perfectly Ultimate Great Moth YAC1-JP003 Harpie Lady - Elegant Egotist YAC1-JP004 Blue-Eyes Ultimate Dragon, the God-Surpassing Servant YAC1-JP005 Barrel Dragon the Machine Dragon YAC1-JP006 Relinquished the Wicked Eye of Illusion YAC1-JP007 Dark Necrofear the Darkest Destructor YAC1-JP008 Gilford the Lightning, the Warrior of Thunderbolts YAC1-JP009 Dark Paladin - Wave-Motion YAC1-JP010 Silent Magician, the Silent Fighter YAC1-JP011 Penalty Game \"GREED, the Illusion of Avarice\" YAC1-JP012 Zombyra YAC1-JP013 Evil Dragon Cards - Earth Dragon YAC1-JP014 Evil Dragon Cards - Metal Dragon YAC1-JP015 Super Critical YAC1-JP016 Field Power Bonus YAC1-JP017 Aroma Strategy YAC1-JP018 King of Yamimado YAC1-JP019 Attribute Rejection YAC1-JP020 Knight of Twin Swords YAC1-JP021 Flashforce Sword YAC1-JP022 Archfiend of Gilfer - Flame Attack YAC1-JP023 Gearfried the Steel Knight YAC1-JP024 Spell Card \"Enemy Controller\" YAC1-JP025 Final Journey of the Soul YAC1-JP026 Black Luster Soldier Schwarz Glänzender Soldat Super Rare Ultimate Rare YAC1-JP027 Red-Eyes Black Fullmetal Dragon Rotäugiger schwarzer Vollmetalldrache Collector's Rare YAC1-JP028 Heart of the Blue-Eyes Herz der Blauäugigen YAC1-JP029 Sengenjin Wakes from a Millennium Sengenjin erwacht nach einem Millennium YAC1-JP030 Gandora-G the Dragon of Destruction Gandora-G der Drache der Zerstörung YAC1-JP031 Dark Magician the Magician of Black Magic Dunkler Magier, der Magier der schwarzen Magie YAC1-JP032 Red-Eyes Metal Claws Dragon Rotäugiger Metallklauen-Drache YAC1-JP033 Metalflame Swordsman Metallflammen-Schwertkämpfer YAC1-JP034 Golem that Guards the Millennium Treasures Golem, der den Millenniumsschatz bewacht YAC1-JP035 Dark Magician Girl the Magician's Apprentice Dunkles Magier-Mädchen, Lehrling des Magiers YAC1-JP036 Big-Winged Berfomet Großflügliger Berfomet YAC1-JP037 Shield of the Millennium Dynasty Schild der Millenniumsdynastie YAC1-JP038 Gazelle the King of Mythical Claws Gazelle, König der mythischen Krallen YAC1-JP039 Epsilon The Magnet Warrior Epsilon, Magnetkrieger YAC1-JP040 Gadget Trio Apparate-Trio YAC1-JP041 Silent Magician Zero Schweigsamer Magier Null YAC1-JP042 Magician's Rod Stab des Magiers YAC1-JP043 Beta The Electromagnet Warrior Beta, Elektromagnetkrieger YAC1-JP044 Metal Illusionist Metall-Illusionist YAC1-JP045 Illusion of Chaos Illusion des Chaos YAC1-JP046 The Unstoppable Exodia Incarnate Inkarnation der unaufhaltbaren Exodia YAC1-JP047 Chimera the Illusion Beast Schimäre das Illusionsungeheuer YAC1-JP048 Dark Magician of Destruction Dunkler Magier der Zerstörung YAC1-JP049 Cyber Slash Harpie Lady Cyber-Hiebharpyie YAC1-JP050 Spirit with Eyes of Blue Geist mit den blauen Augen YAC1-JP051 Burst Stream of Destruction Drachenodem der Zerstörung YAC1-JP052 Bond Between Teacher and Student Band zwischen Lehrer und Schüler YAC1-JP053 Dark Burning Attack Dunkler Brennender Angriff YAC1-JP054 Ties That Bind Enger Bund YAC1-JP055 Millennium Ankh Millenniums-Anch YAC1-JP056 Roar of the Blue-Eyed Dragons Gebrüll der Blauaugen-Drachen YAC1-JP057 Dark Burning Magic Dunkle Brennende Magie YAC1-JP058 Soul Servant Seelendiener YAC1-JP059 Secrets of Dark Magic Geheimnisse der Dunklen Magie YAC1-JP060 Chimera Fusion Schimärenfusion YAC1-JP061 Turn Silence Spielzug-Abbruch YAC1-JP062 Future Silence Zukunftsschweigsamkeit YAC1-JP063 Spell Card \"Monster Reborn\" Zauberkarte „Wiedergeburt“ YAC1-JP064 The Gaze of Timaeus Der Blick von Timaeus YAC1-JP065 Mausoleum of White Mausoleum des Weißen YAC1-JP066 Wedju Temple Wedju-Tempel YAC1-JP067 Dark Magical Circle Dunkler magischer Kreis YAC1-JP068 Shining Sarcophagus Glänzender Sarkophag YAC1-JP069 Exxod Fires of Rage Exxod-Feuer der Wut YAC1-JP070 Max Metalmorph Max-Metallwandler YAC1-JP071 Dark Magician Dunkler Magier YAC1-JP072 Red-Eyes Black Dragon Rotäugiger schwarzer Drache YAC1-JP073 Blue-Eyes White Dragon Blauäugiger w. Drache YAC1-JP074 Mystical Elf Mystische Elfe YAC1-JP075 Baby Dragon Babydrache YAC1-JP076 Winged Dragon, Guardian of the Fortress 1 Geflügelter Drache, Festungswächter #1 YAC1-JP077 Skull Servant Totenkopfdiener YAC1-JP078 Two-Headed King Rex Zweiköpfiger König Rex YAC1-JP079 Saggi the Dark Clown Saggi, dunkler Clown YAC1-JP080 Gaia The Fierce Knight Gaia, zorniger Ritter YAC1-JP081 Illusionist Faceless Mage Gesichtsloser Illusionist YAC1-JP082 Harpie Lady Harpyie YAC1-JP083 Gyakutenno Megami YAC1-JP084 Zoa YAC1-JP085 Jinzo YAC1-JP086 Insect Queen Insektenkönigin YAC1-JP087 Buster Blader Buster-Klingenkämpfer YAC1-JP088 Revival Jam Wiederbelebungsschleim YAC1-JP089 The Legendary Fisherman Legendärer Fischer YAC1-JP090 Blade Knight Klingenritter YAC1-JP091 Lava Golem Lava-Golem YAC1-JP092 Marshmallon YAC1-JP093 Swords of Revealing Light Verräterische Schwerter YAC1-JP094 Harpie's Feather Duster Harpyien-Flederwisch YAC1-JP095 Scapegoat Sündenbock YAC1-JP096 Polymerization Polymerisation YAC1-JP097 Fiend's Sanctuary Zuflucht der Unterweltler YAC1-JP098 Mirror Force Spiegelkraft YAC1-JP099 Magic Cylinder Magischer Zylinder YAC1-JP100 Exchange of the Spirit Austausch des Geistes", "klein": false, "mass": [710, 780], "galerie": [["yac1-1.webp", 240, 350], ["yac1-2.webp", 240, 350], ["yac1-3.webp", 240, 350], ["yac1-4.webp", 240, 350]], "karten": true, "kuerzel": "YAC1", "set_umfang": 100, "ean": "", "alter": "", "warnung": ""}];

const HERSTELLER = {"ygo": {"name": "Konami Digital Entertainment B.V.", "anschrift": "14-16 Sheet Street, Windsor SL4 1BG, Vereinigtes Königreich", "eu": "Konami Digital Entertainment B.V. Germany, Kölner Straße 12, 65760 Eschborn, Deutschland", "kontakt": "https://eu-support.konami.com", "marke": "Konami", "spiel": "Yu-Gi-Oh! Trading Card Game"}};
const DETAILS = '2';
const HELD = '2';
const KULISSE = {"quer": {"bild": [2816, 1280], "sarg": {"links": 0.3881, "rechts": 0.6119, "oben": 0.78, "unten": 0.9652}, "flammen": [[0.4238, 0.7463], [0.4332, 0.7664], [0.4152, 0.7787], [0.5845, 0.7724], [0.573, 0.7874], [0.3437, 0.9229], [0.6556, 0.8789], [0.6477, 0.899]], "mond": [0.8153, 0.175], "flaeche": [0.78, 0.824]}, "hoch": {"bild": [1080, 1920], "sarg": {"links": 0.2265, "rechts": 0.7735, "oben": 0.7394, "unten": 0.8552}, "flammen": [[0.3138, 0.7183], [0.3368, 0.7309], [0.2927, 0.7385], [0.7066, 0.7346], [0.6784, 0.744], [0.1178, 0.8287], [0.8803, 0.8012], [0.8609, 0.8137]], "mond": [0.8148, 0.175], "flaeche": [0.7396, 0.7667]}};
const SPIELE = {"ygo": "Yu-Gi-Oh!", "db": "Dragon Ball", "zub": "Zubehör"};
const WARENARTEN = {"booster": "Booster", "box": "Boxen", "display": "Displays", "zub": "Zubehör"};
const TEXTE = {"impressum": {"titel": "Impressum", "html": "<h2>Angaben nach § 5 DDG<\/h2>\n<p>Jeremi Behrens<br>Kartenfriedhof<br>Brunsbütteler Damm 3a<br>13581 Berlin<br>Deutschland<\/p>\n<h2>Kontakt<\/h2>\n<p>Telefon: 0155 60557666<br>E-Mail: info@kartenfriedhof.de<\/p>\n<h2>Verbraucherstreitbeilegung<\/h2>\n<p>Ich bin nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.<\/p>"}, "datenschutz": {"titel": "Datenschutz", "html": "<h2>Verantwortlich<\/h2>\n<p>Jeremi Behrens<br>Kartenfriedhof<br>Brunsbütteler Damm 3a<br>13581 Berlin<br>Deutschland<br>E-Mail: info@kartenfriedhof.de<\/p>\n<h2>Welche Daten wofür<\/h2>\n<p><b>Hosting.<\/b> Die Seite liegt bei GitHub Pages, einem Dienst der GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Niederlande, und der GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA. GitHub ist nach dem EU-U.S. Data Privacy Framework zertifiziert, Daten können dabei in die USA gelangen (Art. 45 DSGVO).<\/p>\n<p><b>Besuch der Seite.<\/b> Beim Aufruf speichert GitHub Ihre IP-Adresse zu Sicherheitszwecken, um die Seite sicher auszuliefern und Angriffe zu erkennen (Art. 6 Abs. 1 lit. f DSGVO). Näheres steht in der Datenschutzerklärung von GitHub. Ich selbst sehe diese Daten nicht.<\/p>\n<p><b>Kontakt.<\/b> Wenn Sie mir schreiben, verarbeite ich Ihre Nachricht und Ihre Adresse, um zu antworten (Art. 6 Abs. 1 lit. b oder f DSGVO). Das Postfach liegt bei IONOS SE, Elgendorfer Str. 57, 56410 Montabaur.<\/p>\n<p><b>Cookies.<\/b> Die Seite setzt keine Cookies, speichert nichts in Ihrem Browser und nutzt keine Werbe- oder Analysedienste. Schriften und Bilder kommen vom selben Server wie die Seite, es wird nichts von anderen Servern nachgeladen. Deshalb gibt es auch kein Cookie-Banner.<\/p>\n<p><b>Whatnot.<\/b> Gekauft wird auf Whatnot. Die Knöpfe führen auf meinen Kanal. Was Sie auf Whatnot tun, regelt die Datenschutzerklärung von Whatnot.<\/p>\n<h2>Ihre Rechte<\/h2>\n<p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15 bis 21 DSGVO). Eine Mail an info@kartenfriedhof.de genügt. Sie können sich außerdem bei einer Aufsichtsbehörde beschweren, zum Beispiel bei der Berliner Beauftragten für Datenschutz und Informationsfreiheit.<\/p>"}, "kontakt": {"titel": "Kontakt", "html": "<p>Schreib mir an <a href=\"mailto:info@kartenfriedhof.de\"><b>info@kartenfriedhof.de<\/b><\/a>.<\/p>\n<p>Live erreichst du mich in den Shows auf <a href=\"https://www.whatnot.com/user/kartenfriedhof\" target=\"_blank\" rel=\"noopener\">Whatnot<\/a>.<\/p>"}};
const ICON_SUCHE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>`;
const ICON_ZU = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
const titelTeile = (d) => { const m = /^(.*?) \((.+)\)$/.exec(d.voll || ''); return m ? [m[1], m[2]] : [d.voll || d.name, '']; };
const WHATNOT = 'https://www.whatnot.com/user/kartenfriedhof';
const KOPF = '8';
const html = document.documentElement;
html.style.setProperty('--panorama', 'url("' + $('.kulisse img').src + '")');
html.style.setProperty('--hochformat', 'url("' + $('.kulisse source').srcset + '")');

html.lang = 'de';
/* Adressen (21.12.2026). Innen hat jede Ansicht ein Kürzel (p-cori, kalender, r-…), im Entwurf steht es hinter dem #. Auf der echten Seite
   hat jede Ansicht eine eigene Adresse (kartenfriedhof.de/chaos-origins/): So zeigt ein geteilter Link das richtige Bild, und Google findet
   alle Seiten über normale Links. WEGE kommt aus bau.py, Releases heißen release/<name>/. Alte Links mit /#p-cori springen auf die neue Adresse. */
const ECHT = true;
const W = '/';                 // Dateien neben der Seite: online '/', im Entwurf ''
const WEGE = {"p-mams": "magnificent-maestros/", "p-cori": "chaos-origins/", "p-gfp2": "ghosts-from-the-past-the-2nd-haunting/", "p-gftp": "ghosts-from-the-past/", "p-yac1": "original-artwork-collection/", "shop": "produkte/", "shop-eng": "englisch/", "shop-jp": "japanisch/", "shop-box": "tuckboxen/", "shop-display": "displays/", "kalender": "kalender/", "kontakt": "kontakt/", "impressum": "impressum/", "datenschutz": "datenschutz/"}, TITEL={"p-mams": "Magnificent Maestros Tuckbox: Inhalt und Kartenliste | Kartenfriedhof", "p-cori": "Chaos Origins Display: Inhalt und Kartenliste | Kartenfriedhof", "p-gfp2": "Ghosts From the Past: The 2nd Haunting Tuckbox: Inhalt und Kartenliste | Kartenfriedhof", "p-gftp": "Ghosts From the Past Tuckbox: Inhalt und Kartenliste | Kartenfriedhof", "p-yac1": "Yu-Gi-Oh! Original Artwork Collection Display: Inhalt und Kartenliste | Kartenfriedhof", "shop": "Alle Produkte | Kartenfriedhof", "shop-eng": "Englische Yu-Gi-Oh! Produkte | Kartenfriedhof", "shop-jp": "Japanische Yu-Gi-Oh! Produkte | Kartenfriedhof", "shop-box": "Yu-Gi-Oh! Tuckboxen | Kartenfriedhof", "shop-display": "Yu-Gi-Oh! Displays | Kartenfriedhof", "kalender": "Yu-Gi-Oh! Release-Kalender: TCG und OCG | Kartenfriedhof"};
const KUERZEL = Object.fromEntries(Object.entries(WEGE).map(([k, w]) => [w, k]));
const adresse = (h) => !h || h === 'oben' ? '/' : WEGE[h] ? '/' + WEGE[h] : h.startsWith('r-') ? '/release/' + h.slice(2) + '/' : '/#' + h;
const siteHash = () => {
  if (ECHT) {
    const w = location.pathname.replace(/^\/+/, '').replace(/index\.html$/, '');
    if (KUERZEL[w]) return KUERZEL[w];
    if (w.startsWith('release/') && w.length > 9) return 'r-' + w.slice(8).replace(/\/$/, '');
  }
  try { return decodeURIComponent(location.hash.slice(1)); } catch { return ''; }
};
if (ECHT && location.pathname === '/' && adresse(siteHash()) !== '/' + location.hash && siteHash()) history.replaceState(null, '', adresse(siteHash()));
function geh(ziel) {
  if (ziel !== location.pathname + location.hash) history.pushState(null, '', ziel);
  dispatchEvent(new Event('ortswechsel'));
}
// Jeder innere Link merkt sich sein Kürzel (data-h) und bekommt online seine echte Adresse, auch in Teilen, die erst später entstehen
const ziele = (w) => { for (const a of [...(w.matches?.('a[href^="#"]') ? [w] : []), ...(w.querySelectorAll?.('a[href^="#"]') || [])]) {
  const h = a.getAttribute('href').slice(1); a.dataset.h = h; if (ECHT && h !== 'inhalt') a.setAttribute('href', adresse(h)); } };
ziele(document.body);
new MutationObserver((l) => { for (const m of l) if (m.type === 'attributes') { if (m.target.getAttribute('href')?.startsWith('#')) ziele(m.target); } else for (const k of m.addedNodes) if (k.nodeType === 1) ziele(k); })
  .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
const laeufer = new Set();
// Scroll-Zeitleiste (Chrome, Edge, Safari 26): Bewegung, die am Scrollen hängt, rechnet die Grafikkarte im selben Bild wie die Seite.
// Vorher setzte das Skript sie ein Bild später, Startbild und Logo zitterten dadurch gegen die Seite, am Handy am stärksten
// (18.12.2026, er: „garnicht stable und hackt rum, erst recht auf Handy“). GROB: Finger statt Maus.
const SCROLL_ZEIT = !!(window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()'));
const GROB = matchMedia('(pointer: coarse)').matches;
const scrollStil = (id) => { let st = document.getElementById(id); if (!st) { st = document.createElement('style'); st.id = id; document.head.append(st); } return st; };
const NEBEL = {
  hinten: { dichte: .82, boden: .62, schleier: .12, saat: 0.0,  c1: [.50, .45, .60], c2: [.92, .88, .98], licht: [.76, .84, .9], tempo: 1.0 },
  vorn:   { dichte: .9,  boden: .8,  schleier: .00, saat: 7.3,  c1: [.36, .32, .45], c2: [.84, .42, .66], licht: [.50, .14, .55], tempo: 1.3 },
  seite:  { dichte: .34, boden: 1.5, schleier: .18, saat: 3.1,  c1: [.18, .15, .24], c2: [.46, .28, .45], licht: [.50, .50, .0], tempo: .8 },
  gruft:  { dichte: .86, boden: .6,  schleier: .00, saat: 5.5,  c1: [.46, .40, .54], c2: [.95, .44, .70], licht: [.28, .30, 1.2], tempo: 1.4 },
};
const FS = `precision highp float;
uniform vec2 R; uniform float T; uniform vec4 P; uniform vec3 C1; uniform vec3 C2; uniform vec3 L;
float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + vec2(1., 1.)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * n(p); p = p * 2.03 + vec2(17.3, 9.1); a *= .5; } return s; }
void main(){
  vec2 uv = gl_FragCoord.xy / R; float asp = R.x / R.y;
  vec2 p = vec2(uv.x * asp * 1.25, uv.y * 2.7) + P.w;
  float t = T * .03;
  vec2 q = vec2(fbm(p + vec2(t, 0.)), fbm(p + vec2(-t * .7, 3.7)));
  float f = fbm(p + 2.1 * q + vec2(t * 1.5, -t * .3));
  float boden = smoothstep(P.y, 0., uv.y);
  float d = f * f * 2.3 * (boden * boden * 1.15 + P.z);
  d = smoothstep(.14, .90, d) * P.x;
  float l = L.z * exp(-2.6 * length((uv - L.xy) * vec2(asp, 1.)));
  vec3 c = mix(C1, C2, clamp(l, 0., 1.)) * (.72 + .56 * q.x);
  gl_FragColor = vec4(c * d, d);
}`;
/* Nebel: Jede Leinwand zeichnet mit ihrem eigenen WebGL-Kontext direkt (18.12.2026). Vorher rechnete ein unsichtbarer Kontext und
   jedes Bild wurde in eine 2D-Leinwand kopiert; kleine 2D-Leinwände liegen im Hauptspeicher, das Kopieren zwang die Grafikkarte
   bei jedem Bild zum Warten. Beim Scrollen läuft der Nebel weiter (ein Stillstand ließ ihn danach aufspringen, er: „Fog kommt abrupt,
   ganz oben und unten“). Leinwände werden schon 60 % einer Fensterhöhe vor dem Sichtbarwerden gezeichnet, nie leer gezeigt. */
function nebel() {
  if(ruhig){html.classList.add('ohne-gl');return;}
  const ohne = () => html.classList.add('ohne-gl');
  if (!window.WebGLRenderingContext) return ohne();
  const ziele = $$('canvas.nebel').map((c) => ({ c, gl: null, U: null, a: NEBEL[c.dataset.art], da: false, w: 0, h: 0, neu: true }));
  const bereit = (z) => {               // Kontext erst, wenn die Leinwand gebraucht wird (die hintere Ebene im Startbild ist mit Kulisse aus)
    if (z.verloren) return false;
    if (z.gl) return true;
    if (!z.horcht) {                    // Grafikkarte neu gestartet oder Kontext weggenommen: still warten und danach neu aufbauen, nie den Nebel ganz abschalten
      z.horcht = true;
      z.c.addEventListener('webglcontextlost', (e) => { e.preventDefault(); z.verloren = true; z.gl = null; });
      z.c.addEventListener('webglcontextrestored', () => { z.verloren = false; z.neu = true; });
    }
    const gl = z.c.getContext('webgl', { antialias: false, depth: false, stencil: false, premultipliedAlpha: true, preserveDrawingBuffer: true, powerPreference: 'low-power' });   // Puffer behalten: Safari am iPhone zeigte zwischen zwei Nebelbildern teils einen leeren Puffer (Flackern)
    if (!gl) { ohne(); return false; }
    if (gl.isContextLost()) return false;
    const teil = (art, text) => { const sh = gl.createShader(art); gl.shaderSource(sh, text); gl.compileShader(sh); return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null; };
    const vs = teil(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'), fs = teil(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) { ohne(); return false; }
    const pr = gl.createProgram();
    gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { ohne(); return false; }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const U = {}; for (const k of ['R', 'T', 'P', 'C1', 'C2', 'L']) U[k] = gl.getUniformLocation(pr, k);
    const a = z.a;                      // Farben und Form ändern sich nie, nur Größe und Zeit
    gl.uniform4f(U.P, a.dichte, a.boden, a.schleier, a.saat);
    gl.uniform3fv(U.C1, a.c1); gl.uniform3fv(U.C2, a.c2); gl.uniform3fv(U.L, a.licht);
    z.gl = gl; z.U = U;
    return true;
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => { const z = ziele.find((q) => q.c === e.target); z.da = e.isIntersecting; if (z.da) z.neu = true; }), { rootMargin: '60% 0px 60% 0px' });
  ziele.forEach((z) => io.observe(z.c));
  const mass = () => ziele.forEach((z) => {
    const r = z.c.getBoundingClientRect(); if (!r.width || !r.height) return;
    const k = klemm(r.width / 280, 2, 4.5);
    const w = klemm(Math.round(r.width / k), 64, 512), h = klemm(Math.round(r.height / k), 48, 384);
    if (w !== z.w || Math.abs(h - z.h) > z.h * .15) { z.w = z.c.width = w; z.h = z.c.height = h; z.neu = true; }   // kleine Höhenänderungen (Adressleiste) streckt der Browser
  });
  mass(); addEventListener('resize', mass); if ('ResizeObserver' in window) { const ro = new ResizeObserver(mass); ziele.forEach((z) => ro.observe(z.c)); }
  let zuletzt = 0, nebelPause = 0, nebelLetzt = 0, rollt = -1e9;
  // Am Handy hält der Nebel beim Scrollen kurz an: Safari am iPhone schickt sonst bei jedem Nebelbild neue Ebenen an die Anzeige,
  // während es scrollt, das Startbild stockte. Leinwände, die neu ins Bild kommen, werden trotzdem sofort gezeichnet (kein Aufspringen).
  if (GROB) addEventListener('scroll', () => { rollt = performance.now(); }, { passive: true });
  const male = (ms, nurNeue) => {
    const t = (ms - nebelPause) / 1000;
    for (const z of ziele) {
      if (!z.da || !z.w || (nurNeue && !z.neu) || !bereit(z)) continue;
      const gl = z.gl;
      gl.viewport(0, 0, z.w, z.h);
      gl.uniform2f(z.U.R, z.w, z.h); gl.uniform1f(z.U.T, t * z.a.tempo);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      z.neu = false;
    }
  };
  laeufer.add((ms) => {
    if (ms - rollt < 250 || document.hidden || html.classList.contains('gesperrt') || html.classList.contains('intro') || $('dialog[open]')) {
      nebelPause += ms - (nebelLetzt || ms); nebelLetzt = ms;
      male(ms, true);                   // auch in der Pause: eine Leinwand, die neu ins Bild kommt, nie leer zeigen
      return true;
    }
    nebelLetzt = ms;
    if (ms - zuletzt < (innerWidth < 900 ? 42 : 32)) { male(ms, true); return true; }
    zuletzt = ms; male(ms, false);
    return true;
  });
}
function tiefe() {
  // Am Handy steht das Startbild still und scrollt einfach mit der Seite (18.12.2026, 20:19, er: stockt am Handy „immer noch“):
  // Eine Verschiebung beim Scrollen hängt dort vom Browser ab (Safari rechnet sie nicht auf der Grafikkarte) und zittert gegen die Seite.
  if (ruhig || GROB) return;
  const nacht = $('.nacht');
  if (nacht.classList.contains('kulisse-an') && SCROLL_ZEIT) {
    // Alles im Startbild wandert gemeinsam mit 0,22 der Scrollstrecke, bis das Startbild aus dem Blick ist (wie bisher, nur ohne Skript je Bild)
    const st = scrollStil('stil-tiefe');
    let h0 = 0;
    const setzen = () => {
      const h = nacht.offsetHeight; if (!h || h === h0) return; h0 = h;
      const r = `animation-timeline:scroll(root block);animation-range:0px ${h}px`;
      st.textContent = `@keyframes tiefe{from{translate:0 0}to{translate:0 ${(h * .22).toFixed(1)}px}}`
        + `.nacht.kulisse-an>*{animation:tiefe linear both;${r}}`
        + `.nacht.kulisse-an>.mondlicht{animation:mondatem 11s ease-in-out infinite alternate,tiefe linear both;animation-timeline:auto,scroll(root block);animation-range:normal,0px ${h}px}`
        + `html.intro .nacht.kulisse-an>.mondlicht{animation-play-state:paused,running}`;
    };
    setzen(); addEventListener('resize', setzen); if ('ResizeObserver' in window) new ResizeObserver(setzen).observe(nacht);
    return;
  }
  const schichten = nacht.classList.contains('kulisse-an') ? [...nacht.children].map((e) => ({ e, t: .22 })) : $$('[data-t]', nacht).map((e) => ({ e, t: +e.dataset.t }));
  let letztes = -1;
  laeufer.add(() => {
    const sy = Math.round(scrollY);
    if (sy === letztes || html.classList.contains('in-ansicht') || sy > nacht.offsetHeight || ruhig) return true;
    letztes = sy;
    for (const s of schichten) s.e.style.transform = `translate3d(0,${(sy * s.t).toFixed(1)}px,0)`;
    return true;
  });
}
function kurve(p0, p1, p2, p3, u) {
  const v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u;
  const x = a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], y = a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1];
  const dx = 3 * v * v * (p1[0] - p0[0]) + 6 * v * u * (p2[0] - p1[0]) + 3 * u * u * (p3[0] - p2[0]);
  const dy = 3 * v * v * (p1[1] - p0[1]) + 6 * v * u * (p2[1] - p1[1]) + 3 * u * u * (p3[1] - p2[1]);
  return [x, y, dx, dy];
}
function setze(b, x, y, rot, s, schlag) {
  b.g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})`);
  const k = `scale(${schlag.toFixed(3)} 1)`;
  b.l.setAttribute('transform', k); b.r.setAttribute('transform', k);
}
const schlag = (ms, hz, phase = 0) => .63 + .37 * Math.cos(ms / 1000 * hz * 6.2832 + phase);
function neuesTier(svg, farbe) {
  const g = document.createElementNS(NS, 'g');
  g.innerHTML = `<path class="l" d="${FM.l}"/><path class="r" d="${FM.r}"/>`;
  g.setAttribute('fill', farbe);
  svg.appendChild(g);
  return { g, l: g.firstChild, r: g.lastChild };
}
function logoTiere() {
  const logo = $('.logo-gross'), mond = $('#mond');
  const tiere = $$('.fm', logo).map((g, i) => ({ g, l: $('.l', g), r: $('.r', g), x: +g.dataset.x, y: +g.dataset.y, rot: +g.dataset.rot, i, frei: true }));
  BEREIT.then(() => setTimeout(() => html.classList.add('ware-auf'), 550));
  if (ruhig || (siteHash() && siteHash()!=='oben') || performance.getEntriesByType?.('navigation')[0]?.type==='back_forward') { html.classList.add('ware-auf');const h=document.createElement('div');h.className='logo-rahmen';logo.replaceWith(h);h.append(logo);return; }
  const zuLogo = (cx, cy) => { const m = logo.getScreenCTM().inverse(); return [m.a * cx + m.c * cy + m.e, m.b * cx + m.d * cy + m.f]; };
  tiere.forEach((b) => { b.g.style.opacity = 0; });
  const rahmen = document.createElement('div'), oben = logo.cloneNode(false), feld = document.createElement('div');
  rahmen.className = 'logo-rahmen'; oben.setAttribute('class', 'logo-tiere'); oben.setAttribute('aria-hidden', 'true'); oben.removeAttribute('role'); feld.className = 'schwarm';
  logo.replaceWith(rahmen); rahmen.append(logo, feld, oben);
  tiere.forEach((b) => oben.appendChild(b.g));
  logo.classList.add('wartet');
  const schwaerme = Array.from({ length: innerWidth < 640 ? 9 : 15 }, (_, i) => {
    const e = document.createElement('b');
    e.innerHTML = `<i><svg viewBox="0 0 100 ${FM_HOCH}"><use href="#fm" width="100" height="${FM_HOCH}"/></svg></i>`;
    e.style.cssText = `--t:${(.5 + Math.random() * .5).toFixed(2)}s;--d:${(-Math.random()).toFixed(2)}s;--s:${(.07 + Math.random() * .05).toFixed(3)}s;color:${i % 3 ? '#d6589b' : '#f3f2f4'}`;
    feld.appendChild(e);
    return { e, ox: Math.random() - .5, oy: Math.random() - .62, w: .022 + Math.random() * .034, mx: Math.random() - .5, my: Math.random() - .5, hx: .3 + Math.random() * .5, hy: .6 + Math.random() * 1.6 };
  });
  BEREIT.then(() => setTimeout(() => logo.classList.remove('wartet'), 3200));
  const A = 460, B = 930, C = 610, T = A + B + C, zug = 'cubic-bezier(.45,0,.55,1)';
  function schwarm() {
    const r = rahmen.getBoundingClientRect(), mr = mond.getBoundingClientRect(), W = r.width, H = r.height;
    const mx = mr.left + mr.width / 2 - r.left, my = mr.top + mr.height / 2 - r.top, cy = H * .29;
    html.classList.add('intro');
    logo.classList.remove('wartet');
    const a1 = logo.animate([{ opacity: 0, transform: 'translate3d(0,22px,0)' }, { opacity: 1, transform: 'translate3d(0,0,0)' }],
      { duration: 910, delay: T * .11, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' });
    const fertig = () => { rahmen.classList.add('frei'); };
    a1.finished.then(fertig).catch(fertig);
    // Scrollt jemand während des Auftakts, ist der Name sofort ganz da und fliegt in die Kopfleiste (vorher blieb er beim ersten Scrollen stehen)
    auftaktEnde = () => { auftaktEnde = null; a1.finish(); html.classList.add('ware-auf'); html.classList.remove('intro'); };
    setTimeout(() => html.classList.remove('intro'), A + B + C + 2600);
    html.classList.add('ware-auf');
    const glatt = (pkt, n) => {
      const roh = [];
      for (let k = 0; k < pkt.length - 1; k++) {
        const p0 = pkt[Math.max(0, k - 1)], p1 = pkt[k], p2 = pkt[k + 1], p3 = pkt[Math.min(pkt.length - 1, k + 2)];
        for (let j = 0; j < 40; j++) {
          const t = j / 40, t2 = t * t, t3 = t2 * t;
          roh.push([0, 1].map((a) => .5 * (2 * p1[a] + (-p0[a] + p2[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t2 + (-p0[a] + 3 * p1[a] - 3 * p2[a] + p3[a]) * t3)));
        }
      }
      roh.push(pkt[pkt.length - 1]);
      const len = [0]; for (let k = 1; k < roh.length; k++) len.push(len[k - 1] + Math.hypot(roh[k][0] - roh[k - 1][0], roh[k][1] - roh[k - 1][1]));
      const ges = len[len.length - 1], aus = [];
      for (let i = 0; i <= n; i++) {
        const u = i / n, s = u * u * (1.6 - .6 * u) / 1, ziel = Math.min(1, s) * ges;
        let k = 1; while (k < len.length - 1 && len[k] < ziel) k++;
        const f = (ziel - len[k - 1]) / Math.max(1e-6, len[k] - len[k - 1]);
        aus.push([roh[k - 1][0] + (roh[k][0] - roh[k - 1][0]) * f, roh[k - 1][1] + (roh[k][1] - roh[k - 1][1]) * f, u]);
      }
      return aus;
    };
    schwaerme.forEach((z, i) => {
      const e = z.e, ox = z.ox * W * .26, oy = z.oy * H * .45, versatz = Math.random() * 260;
      e.style.setProperty('--w', (W * z.w).toFixed(1) + 'px');
      const bahn = glatt([
        [mx + z.mx * 30, my + z.my * 30],
        [W * (1.02 + z.ox * .1) + ox * .4, cy + oy - H * .12],
        [W * .5 + ox, cy + oy],
        [-.1 * W + ox, cy + oy - H * .25],
        [-.12 * W + ox - W * z.hx, cy + oy - H * z.hy],
      ], 48);
      const p = (x, y, sk) => `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${sk.toFixed(3)})`;
      e.animate(bahn.map(([x, y, u]) => ({
        transform: p(x, y, u < .3 ? .12 + .88 * Math.pow(u / .3, .8) : u < .75 ? 1 : 1 + .5 * (u - .75) / .25),
        opacity: u < .08 ? u / .08 : u > .86 ? Math.max(0, 1 - (u - .86) / .14) : 1, offset: u,
      })), { duration: T + 400, delay: versatz, easing: 'linear', fill: 'both' }).finished.then(() => e.remove()).catch(() => e.remove());
    });
  }
  function flug(b, p0, p1, p2, dauer, s0, landen = true) {
    b.frei = false;
    const p3 = [b.x, b.y], start = performance.now(), hz = 5.2 + b.i * .7;
    laeufer.add((ms) => {
      const u = klemm((ms - start) / dauer, 0, 1), e = 1 - Math.pow(1 - u, 2.2);
      const [x, y, dx, dy] = kurve(p0, p1, p2, p3, e);
      const s = landen ? misch(s0, 1, Math.pow(e, 1.5)) : 1 + .14 * Math.sin(e * Math.PI);
      const neig = klemm(Math.atan2(dy, dx) * 57.3, -70, 70) * .36;
      const ende = weich(klemm((u - .72) / .28, 0, 1));
      b.g.style.opacity = landen ? klemm(u * 7, 0, 1) : 1;
      if (u < 1) { setze(b, x, y, misch(neig, b.rot, ende), s, schlag(ms, hz)); return true; }
      const nach = (ms - start - dauer) / 620;
      if (nach < 1) { setze(b, b.x, b.y, b.rot, 1, 1 - .42 * Math.abs(Math.sin(nach * 9.42)) * (1 - nach)); return true; }
      setze(b, b.x, b.y, b.rot, 1, 1); b.frei = true;
      return false;
    });
  }
  function anflug() {
    if(html.classList.contains('in-ansicht') || !logo.getScreenCTM() || !logo.getBoundingClientRect().width) {
      logo.classList.remove('wartet');
      tiere.forEach(b=>b.g.style.opacity=1);
      feld.remove();
      return;
    }
    const r = mond.getBoundingClientRect(), m = zuLogo(r.left + r.width / 2, r.top + r.height / 2);
    schwarm();
    tiere.forEach((b, i) => setTimeout(() => {
      const p0 = [m[0] + (i - 1) * 26, m[1] + (i - 1) * 14];
      flug(b, p0, [p0[0] - 330 - 150 * i, p0[1] + 30 + 90 * i], [b.x - 210 + 90 * i, b.y - 250 - 30 * i], 1850 + i * 300, .16);
    }, 1740 + i * 220));
  }
  function hopser() {
    const frei = tiere.filter((b) => b.frei);
    if (frei.length === tiere.length && !document.hidden && scrollY < innerHeight * .6 && !html.classList.contains('in-ansicht')) {
      const b = frei[Math.floor(Math.random() * frei.length)], w = (Math.random() < .5 ? -1 : 1);
      flug(b, [b.x, b.y], [b.x - 150 * w, b.y - 230], [b.x + 170 * w, b.y - 190], 1700, 1, false);
    }
    setTimeout(hopser, 9000 + Math.random() * 7000);
  }
  const los = () => BEREIT.then(() => new Promise((r) => setTimeout(r, 250))).then(() => requestAnimationFrame(() => requestAnimationFrame(anflug)));
  los();
  setTimeout(hopser, 12000);
}
function ausflug(bau) {
  if (ruhig) return;
  const svg = $('#ausflug'), sr = svg.getBoundingClientRect(), br = bau.getBoundingClientRect();
  const tor = [br.left - sr.left + br.width / 2, br.top - sr.top + br.height * .72];
  for (let i = 0; i < 7; i++) setTimeout(() => {
    const b = neuesTier(svg, i % 3 ? '#0c0910' : '#d6589b'), seite = (i % 2 ? 1 : -1) * (.4 + Math.random());
    const p3 = [tor[0] + seite * sr.width * .7, -80 - Math.random() * 120];
    const p1 = [tor[0] + seite * 40, tor[1] - 60], p2 = [tor[0] + seite * sr.width * .5, tor[1] - br.height * (.5 + Math.random() * .5)];
    const dauer = 1900 + Math.random() * 1200, start = performance.now(), hz = 7 + Math.random() * 3, ph = Math.random() * 6, gross = .5 + Math.random() * .5;
    laeufer.add((ms) => {
      const u = Math.max(0, (ms - start) / dauer);
      if (u >= 1) { b.g.remove(); return false; }
      const e = Math.pow(u, 1.25), [x, y, dx, dy] = kurve(tor, p1, p2, p3, e);
      b.g.style.opacity = klemm(u * 8, 0, 1);
      setze(b, x, y, klemm(Math.atan2(dy, Math.abs(dx)) * 57.3, -50, 50) * .5 * (dx < 0 ? -1 : 1), misch(.08, gross, Math.pow(u, .6)), schlag(ms, hz, ph));
      return true;
    });
  }, 650 + i * 150 + Math.random() * 120);
}
const finde = k=>DATEN.find(d=>d.kurz===k);
const bildHtml = (d) => d.foto ? `<span class="ware-bild foto${d.klein ? ' klein' : ''}" style="--f:var(--foto-${d.kurz})" aria-hidden="true"></span>` : '';
const neuHtml = (d) => d.neu ? '<span class="neu-wort">Neu</span>' : '';
const inhaltVon = (d) => ((d.daten || []).find(([k]) => k === 'Inhalt') || [])[1] || '';
function angaben(d) {
  const z = Object.fromEntries(d.daten);
  const h = HERSTELLER[d.spiel] || {};
  const [sprache, ...auflage] = String(z['Ausgabe'] || '').split(', ');
  const umfang = d.set_umfang;
  const tag = z['Erschienen'] ? ['Erschienen', z['Erschienen']] : z['Erscheint'] ? ['Erscheint', z['Erscheint']] : null;
  const ok = (l) => l.filter((r) => r && r[1]);
  const steckbrief = ok([['Set-Kürzel', d.kuerzel], ['Sprache', sprache], ['Auflage', auflage.join(', ')], tag, ['EAN', d.ean], ['Altersempfehlung', d.alter]]);
  const alle = ok([['Hersteller', h.marke], ['Spiel', h.spiel], ['Produktart', d.typ], ['Set', d.voll || d.name], ['Set-Kürzel', d.kuerzel], ['Sprache', sprache],
    ['Auflage', auflage.join(', ')], ['Inhalt', z['Inhalt']], ['Setumfang', umfang ? umfang + ' verschiedene Karten' : ''], ['EAN', d.ean], ['Altersempfehlung', d.alter], tag]);
  return {steckbrief, alle};

}
const seltenheitZu = (k) => SELTENHEITEN.find(([nm]) => k === nm || k.replace(/s$/, '') === nm || k === 'Als ' + nm);
const steckbriefHtml = (l, klasse = 'steckbrief') => l.length ? `<dl class="${klasse} sp${l.length === 4 ? 2 : Math.min(l.length, 3)}">${l.map(([k, w]) => `<div><dt>${k}</dt><dd>${w}</dd></div>`).join('')}</dl>` : '';
const seltenHtml = (l) => l.length ? `<ul class="drin-extra">${l.map(([k, w]) => { const r = seltenheitZu(k);
  return `<li><b>${r ? `<i class="sa sa-${r[1]}" aria-hidden="true"></i>` : ''}${k}</b><span>${w}</span></li>`; }).join('')}</ul>` : '';
function herstellerHtml(d, titel = true) {
  const h = HERSTELLER[d.spiel];
  if (!h) return '';
  const k = h.kontakt.replace(/^https:\/\//, '');
  return `${titel ? '<h2 class="klein-titel">Herstellerangaben</h2>' : ''}<dl class="fakten hersteller">
    <dt>Hersteller</dt><dd>${h.name}<br>${h.anschrift}</dd>
    <dt>Niederlassung in der EU</dt><dd>${h.eu}</dd>
    <dt>Kontakt</dt><dd><a href="${h.kontakt}" target="_blank" rel="noopener">${k}</a></dd>
    ${d.warnung ? `<dt>Warnhinweise</dt><dd>${d.warnung}</dd>` : ''}</dl>`;
}
const faktenHtml = (zeilen) => zeilen.map(([k, w]) => { const r = seltenheitZu(k); return `<dt>${r ? `<i class="sa sa-${r[1]}" aria-hidden="true"></i>` : ''}${k}</dt><dd>${w}</dd>`; }).join('');
const zweiTon = (t) => { const i = t.lastIndexOf(' '); return i < 0 ? t : `${t.slice(0, i)} <span class="hohl">${t.slice(i + 1)}</span>`; };
const plakette = (d) => d.neu ? '<span class="plakette">Neu</span>' : '';
function rahmenFoto(d,bild){
  const [breite,hoehe]=bild?bild.slice(1):d.mass;
  const foto=bild?`url('${W}galerie/${bild[0]}')`:`var(--foto-${d.kurz})`;
  const motiv=bild?bild[0].replace('.webp',''):d.kurz;
  return `<span class="ware-bild foto eingepasst" data-motiv="${motiv}" style="--f:${foto};--r:${(breite/hoehe).toFixed(6)};--maxw:${Math.round(breite*1.5)}px" aria-hidden="true"></span>`;
}
const galerieListe = (d) => d.foto && d.galerie && d.galerie.length ? [null, ...d.galerie.filter((b) => /^[\w.-]+\.webp$/.test(b[0]))] : [];
function daumenHtml(d) {
  const liste = galerieListe(d); if (!liste.length) return '';
  return `<div class="daumen" role="group" aria-label="Bilder">${liste.map((b, i) => `<button type="button" aria-pressed="${i ? 'false' : 'true'}" aria-label="${motiv(d,b)}, Bild ${i + 1} von ${liste.length}" data-i="${i}">${b
    ? `<img src="${W}galerie/${b[0]}" alt="" width="${b[1]}" height="${b[2]}" loading="lazy" decoding="async">`
    : `<span class="mini-bild" style="--f:var(--foto-${d.kurz})"></span>`}</button>`).join('')}</div>`;
}
const nischeHtml = (d, licht = '') => {
  const bild=d.foto && d.mass ? rahmenFoto(d) : bildHtml(d);
  return `<div class="nische"><span class="wand"></span><span class="glut"></span>${licht}<span class="boden-schatten"></span>${bild}${plakette(d)}</div>`;
};
const sprache = (d) => String(((d.daten || []).find(([k]) => k === 'Ausgabe') || [])[1] || '').split(', ')[0].replace(/\s*\(.*\)$/, '');
const artSprache = (d) => [d.typ, sprache(d)].filter(Boolean).join(' · ');
function karteHtml(d, i = 0, ebene = 'h3') {
  return `<article class="ware-karte" style="--i:${i}">
    <div class="nische-rahmen">${nischeHtml(d)}
    </div>
    <div class="schild"><${ebene} class="name"><a href="#p-${d.kurz}">${d.name}</a></${ebene}><p class="inhalt">${artSprache(d)}</p></div></article>`;
}
const MONATE = ['januar', 'februar', 'märz', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'dezember'];
const erschienen = (d) => {
  const w = ((d.daten || []).find(([k]) => k === 'Erschienen') || [])[1] || '', m = /(\d+)\.\s*(\S+)\s+(\d{4})/.exec(w);
  const i = m ? MONATE.indexOf(m[2].toLowerCase()) : -1;
  return i < 0 ? 0 : new Date(+m[3], i, +m[1]).getTime();
};
const NEUESTE = DATEN.filter((d) => !d.bald).sort((a, b) => (b.neu - a.neu) || (erschienen(b) - erschienen(a)));
const MEHRZAHL = { Tuckbox: 'Tuckboxen', Display: 'Displays', Booster: 'Booster' };
const artName = (sp, a) => { const t = [...new Set(DATEN.filter((d) => d.spiel === sp && d.art === a).map((d) => d.typ))]; return (t.length === 1 && MEHRZAHL[t[0]]) || WARENARTEN[a]; };
function arten() {
  const feld = $('#arten');
  const teile = IM_SHOP.flatMap((sp) => [...new Set(DATEN.filter((d) => d.spiel === sp).map((d) => d.art))].map((a) => ({ sp, a, l: DATEN.filter((d) => d.spiel === sp && d.art === a) })));
  if (!feld || teile.length < 2) return;
  $('#arten-titel').innerHTML = zweiTon(IM_SHOP.length === 1 ? `Alles von ${SPIELE[IM_SHOP[0]]}` : 'Sortiment');
  $('#arten-raster').innerHTML = teile.map(({ sp, a, l }) => {
    const zeig = l.filter((d) => d.foto).slice(0, 3), platz = zeig.length === 1 ? ['m'] : zeig.length === 2 ? ['2l', '2r'] : ['m', 'l', 'r'];
    return `<a class="portal" href="#${listenPfad(IM_SHOP.length > 1 ? sp : null, a, 'alle')}"><div class="portal-tor"><span class="wand"></span><span class="portal-licht"></span>${zeig.map((d, k) => `<span class="portal-ware p${platz[k]}">${bildHtml(d)}</span>`).join('')}<span class="portal-boden"></span></div>
      <div class="portal-schild"><h3>${IM_SHOP.length > 1 ? SPIELE[sp] + ' ' : ''}${artName(sp, a)}</h3><p>${anzahlText(l.length)}</p></div></a>`;
  }).join('');
  feld.hidden = false;
}
// Das Foto bleibt im Dialog. Im Zoom wird der Ausschnitt nativ gescrollt.
const motive={
  'cori-1':'Booster mit Yugi', 'cori-2':'Fünf Beispielkarten aus dem Set',
  'mams-1':'Sechs Beispielkarten aus dem Set', 'mams-2':'Drei Karten mit erweitertem Bild',
  'mams-3':'Übersicht zur Verteilung der Karten in den Boostern', 'mams-4':'Übersicht zu den zusätzlichen Secret Rares',
  'yac1-1':'Kartenmotiv in Gold und Rot', 'yac1-2':'Kartenmotiv mit grünem Insekt', 'yac1-3':'Kartenmotiv mit Harpyie', 'yac1-4':'Kartenmotiv mit weißem Drachen'
};
function motiv(d,b){
  return b ? motive[b[0].replace('.webp','')]||'Produktfoto' : d.typ;
}
const lupenIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7.5"/><path d="M16 16l5 5M7.5 10.5h6"/><path class="plus" d="M10.5 7.5v6"/></svg>';
function bildMass(w,h,b,t,zoom){
  const fit=Math.min(w/b,h/t);
  // Bei breiten Infografiken auf dem Handy auch die kleine Schrift lesbar machen.
  const faktor=zoom ? klemm(1/fit,2,4.5) : 1;
  return [Math.max(1,Math.floor(b*fit*faktor)),Math.max(1,Math.floor(t*fit*faktor))];
}
function fotoLupe(dialog){
  const rahmen=$('.foto-fenster',dialog), bild=$('.ware-bild',rahmen), lupe=$('.foto-lupe',dialog);
  let quelle=[1,1], nah=false, griff=null, gezogen=false;
  function punkt(ev){
    const r=bild.getBoundingClientRect();
    if(!r.width || !r.height || ev?.detail===0)return [.5,.5];
    const x=ev ? ev.clientX : rahmen.getBoundingClientRect().left+rahmen.clientWidth/2;
    const y=ev ? ev.clientY : rahmen.getBoundingClientRect().top+rahmen.clientHeight/2;
    return [klemm((x-r.left)/r.width,0,1),klemm((y-r.top)/r.height,0,1)];
  }
  function setzen(an,[x,y]=[.5,.5]){
    nah=an;
    rahmen.classList.toggle('nah',an);
    lupe.setAttribute('aria-label',an?'Ganzes Bild zeigen':'Ausschnitt vergrößern');
    lupe.classList.toggle('nah',an);
    const w=rahmen.clientWidth,h=rahmen.clientHeight;
    if(!w||!h)return;
    const [b,t]=bildMass(w,h,...quelle,an);
    bild.style.width=b+'px';
    bild.style.height=t+'px';
    rahmen.scrollLeft=Math.round(b*x-w/2);
    rahmen.scrollTop=Math.round(t*y-h/2);
  }
  rahmen.addEventListener('pointerdown',e=>{
    gezogen=false;
    if(!nah || e.pointerType!=='mouse' || e.button!==0)return;
    griff=[e.clientX,e.clientY,rahmen.scrollLeft,rahmen.scrollTop];
  });
  rahmen.addEventListener('pointermove',e=>{
    if(!griff)return;
    if(!(e.buttons&1)){griff=null;return;}
    const dx=e.clientX-griff[0],dy=e.clientY-griff[1];
    if(!gezogen && Math.hypot(dx,dy)<5)return;
    if(!gezogen)rahmen.setPointerCapture?.(e.pointerId);
    gezogen=true;
    rahmen.scrollLeft=griff[2]-dx;
    rahmen.scrollTop=griff[3]-dy;
  });
  for(const name of ['pointerup','pointercancel','lostpointercapture'])rahmen.addEventListener(name,()=>{griff=null;});
  bild.addEventListener('click',ev=>{
    if(!gezogen)setzen(!nah,punkt(ev));
  });
  lupe.addEventListener('click',()=>setzen(!nah));
  let beobachter;
  if('ResizeObserver' in window){
    beobachter=new ResizeObserver(()=>{if(dialog.open)setzen(nah,punkt());});
    beobachter.observe(rahmen);
    dialog.addEventListener('close',()=>beobachter.disconnect(),{once:true});
  }
  return {
    aktiv:()=>nah,
    zeigen(mass){quelle=mass;gezogen=false;setzen(false);},
    taste(e){
      if(e.metaKey||e.ctrlKey||e.altKey)return false;
      if(['+','=','-','0'].includes(e.key))setzen(e.key==='+'||e.key==='=');
      else if(nah&&e.key.startsWith('Arrow')){
        const dx=(e.key==='ArrowRight')-(e.key==='ArrowLeft');
        const dy=(e.key==='ArrowDown')-(e.key==='ArrowUp');
        rahmen.scrollBy(dx*Math.round(rahmen.clientWidth*.3),dy*Math.round(rahmen.clientHeight*.3));
      }else return false;
      e.preventDefault();
      return true;
    }
  };
}

function wischen(flaeche,wechsel,frei=()=>true){
  let start=null;
  flaeche.addEventListener('touchstart',ev=>{
    const t=ev.touches[0];
    start=frei()&&ev.touches.length===1 ? {x:t.clientX,y:t.clientY}:null;
  },{passive:true});
  flaeche.addEventListener('touchcancel',()=>start=null,{passive:true});
  flaeche.addEventListener('touchend',ev=>{
    if(!start||ev.touches.length)return;
    const t=ev.changedTouches[0], dx=t.clientX-start.x,dy=t.clientY-start.y;
    start=null;
    if(Math.abs(dx)<38||Math.abs(dx)<Math.abs(dy)*1.5)return;
    if(ev.cancelable)ev.preventDefault();
    wechsel(dx<0?1:-1);
  },{passive:false});
}
function fotosEinrichten(v,d,zustand={}){
  const bild=$('.galerie .nische-rahmen',v), fotos=galerieListe(d);
  if(!fotos.length)fotos.push(null);
  const anzahl=fotos.length, knoepfe=$$('.daumen button',v);
  const beschriftung=i=>d.name+' · '+motiv(d,fotos[i])+(anzahl>1?' · Bild '+(i+1)+' von '+anzahl:'');
  let aktuell=0, lupe;
  const dialog=$('#foto-dialog');
  const quelle=()=>aktuell?`url('${W}galerie/${fotos[aktuell][0]}')`:`var(--foto-${d.kurz})`;
  function gross(){
    lupe.zeigen(aktuell?fotos[aktuell].slice(1):d.mass);
    $('.ware-bild',dialog).style.setProperty('--f',quelle());
    $('.ware-bild',dialog).setAttribute('aria-label',beschriftung(aktuell));
    $('.foto-stand',dialog).textContent=anzahl>1?`${aktuell+1} / ${anzahl}`:'';
  }
  function setzen(i){
    const neu=(i+anzahl)%anzahl;
    if(neu===aktuell)return;
    aktuell=neu;
    zustand.bild=aktuell;
    bild.classList.toggle('motiv',aktuell>0);
    bild.classList.toggle('papier',aktuell>0 && ['gftp','gfp2'].includes(d.kurz));
    knoepfe.forEach((k,n)=>k.setAttribute('aria-pressed',String(n===aktuell)));
    const vorher=$('.ware-bild',bild);
    vorher.outerHTML=rahmenFoto(d,fotos[aktuell]);
    bild.setAttribute('aria-label',beschriftung(aktuell)+' vergrößern');
    if(!ruhig&&!dialog.open)$('.ware-bild',bild).animate?.([{opacity:.55},{opacity:1}],{duration:155});
    if(dialog.open)gross();
  }
  const wechsel=delta=>setzen(aktuell+delta);
  function tasten(e){
    if(anzahl===1||e.altKey||e.ctrlKey||e.metaKey)return;
    const richtung={ArrowLeft:-1,ArrowRight:1,Home:-aktuell,End:anzahl-1-aktuell}[e.key];
    if(!Number.isInteger(richtung))return;
    e.preventDefault();
    wechsel(richtung);
    if(knoepfe.includes(e.target))knoepfe[aktuell].focus({preventScroll:true});
  }
  function oeffnen(){
    if(dialog.open)return;
    const pfeil='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
    dialog.innerHTML=`<button type="button" class="ik foto-zu" aria-label="Foto schließen" autofocus>${ICON_ZU}</button>
      <button type="button" class="ik foto-lupe" aria-label="Ausschnitt vergrößern" aria-controls="foto-fenster">${lupenIcon}</button>
      <div class="foto-fenster" id="foto-fenster"><span class="ware-bild foto" role="img"></span></div>
      <div class="foto-navi" ${anzahl===1?'hidden':''}>
      <button type="button" class="ik" data-schritt="-1" aria-label="Voriges Bild">${pfeil}</button>
      <span class="foto-stand" role="status"></span>
      <button type="button" class="ik" data-schritt="1" aria-label="Nächstes Bild">${pfeil}</button></div>`;
    dialog.setAttribute('aria-label',d.voll);
    dialog.onclick=(e)=>{
      const knopf=e.target.closest('button');
      if(knopf?.dataset.schritt){wechsel(+knopf.dataset.schritt);return;}
      if(knopf?.classList.contains('foto-zu') || e.target===dialog || e.target===fenster)dialog.close();
    };
    const fenster=$('.foto-fenster',dialog);
    lupe=fotoLupe(dialog);
    dialog.onkeydown=e=>{if(!lupe.taste(e))tasten(e);};
    if(anzahl>1)wischen(fenster,wechsel,()=>!lupe.aktiv());
    dialog.showModal();
    gross();
  }
  bild.setAttribute('role','button');
  bild.setAttribute('aria-haspopup','dialog');
  bild.setAttribute('aria-label',beschriftung(0)+' vergrößern');
  bild.tabIndex=0;
  bild.addEventListener('click',oeffnen);
  bild.addEventListener('keydown',ev=>{
    if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();oeffnen();}else tasten(ev);
  });
  if(anzahl>1)wischen(bild,wechsel);
  if(zustand.bild && zustand.bild<anzahl)setzen(zustand.bild);
  knoepfe.forEach((knopf,i)=>{
    knopf.addEventListener('click',()=>setzen(i));
    knopf.addEventListener('keydown',tasten);
  });
}

function sprachwahl(auswahl) {
  return `<div class="chips lang-chips" role="group" aria-label="Kartensprache">${[['alle','Alle','Alle Sprachen'],['ENG','ENG','Englisch'],['JP','JP','Japanisch']].map(([lang,titel,label])=>`<button type="button" data-lang="${lang}" aria-label="${label}" title="${label}" aria-pressed="${auswahl===lang}">${titel}</button>`).join('')}</div>`;
}
const klar = t=>String(t).toLowerCase().replace(/ß/g,'ss').normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim();
const enthaelt=(text,wort)=>text.includes(wort) || (wort.length>3 && text.includes(wort.replace(/([aou])e/g,'$1')));
const indexEintrag = d=>klar([d.name,d.voll,d.kuerzel,d.typ,d.lang,WARENARTEN[d.art],SPIELE[d.spiel],
  'yugioh ygo',d.lang==='JP'?'jp jpn japan japanisch japanese ocg':'en eng englisch english tcg',
  d.art==='box'?'box tuckboxen':'booster displays',d.schlagworte,d.text,d.zusatz,...(d.varianten||[]).flat(),...(d.verteilung||[]).flat(),...d.daten.flat()].join(' '));
const suchIndex=new Map(DATEN.map(d=>[d,indexEintrag(d)]));
const kuerzel=new Set(DATEN.map(d=>d.kurz));
const KARTEN_NR=new RegExp('\\b('+DATEN.map(d=>d.kurz).join('|')+') ?(en|jp|de) ?([0-9]{3})\\b','g');   // „MAMS-EN012“ wie „mams en 012“
function passtZu(d,q) {
  if(!q.trim())return true;
  const n=klar(q).replace(/\bgfp ?1\b/g,'gftp').replace(/\b(gfp|gftp|yac) ([12])\b/g,'$1$2')
    .replace(KARTEN_NR,'$1 $2 $3');
  if(!n)return false;
  const text=suchIndex.get(d);
  return n.split(' ').every(w=>{
    if(kuerzel.has(w))return d.kurz===w;
    if(['jp','jpn','japan','japanisch','japanese','ocg'].includes(w))return d.lang==='JP';
    if(['en','eng','englisch','english','tcg'].includes(w))return d.lang==='ENG';
    if(/^[12]$/.test(w) && n.includes('ghost'))return (d.kurz==='gfp2'&&w==='2')||(d.kurz==='gftp'&&w==='1');
    return enthaelt(text,w);
  });
}

function nischen() {
  const raster = $('#neu-raster');
  const e = $('#neu .kopfzeile'), link=$('a',e);
  link.insertAdjacentHTML('beforebegin', sprachwahl('alle'));
  const gruppe=$('.lang-chips',e);
  const anzeige = (spr) => {
    $$('.lang-chips button',e).forEach(b=>b.setAttribute('aria-pressed', b.dataset.lang===spr));
    const auswahl = NEUESTE.filter(d=>spr==='alle'||d.lang===spr);
    raster.innerHTML = auswahl.slice(0,4).map((d,i)=>karteHtml(d,i)).join('');
    link.href=spr==='alle' ? '#shop' : '#shop-'+spr.toLowerCase();
    link.textContent=spr==='alle' ? 'Alle Produkte' : spr==='JP' ? 'Alle auf Japanisch' : 'Alle auf Englisch';
    $('#neu-status').textContent=anzahlText(Math.min(4,auswahl.length))+' angezeigt';
  };
  gruppe.insertAdjacentHTML('afterend','<span id="neu-status" class="sr" role="status"></span>');
  gruppe.addEventListener('click',e=>{ const b=e.target.closest('button[data-lang]'); if(b) anzeige(b.dataset.lang); });
  anzeige('alle');
  if (ruhig) return;
  if(!('IntersectionObserver' in window))return;
  raster.classList.add('verdeckt');
  const io = new IntersectionObserver((es) => {
    if (!es.some((e) => e.isIntersecting)) return;
    io.disconnect(); raster.classList.add('da');
    setTimeout(() => raster.classList.remove('verdeckt', 'da'), 1700);
  }, { threshold: 0, rootMargin:'0px 0px 120px' });
  io.observe(raster);
}
const PFAD = { ygo: 'yugioh', db: 'dragonball', zub: 'zubehoer' };
const SPRACHE = { ENG: 'Englisch', JP: 'Japanisch' };
const IM_SHOP = [...new Set(DATEN.map((d) => d.spiel))];
const SEITEN = Object.create(null);

const listenPfad = (spiel, art, lang) => (spiel ? PFAD[spiel] : 'shop')
  + (art === 'alle' ? '' : '-' + art) + (lang === 'alle' ? '' : '-' + lang.toLowerCase());
for (const spiel of [null, ...IM_SHOP]) {
  const basis = DATEN.filter(d=>!spiel || d.spiel===spiel);
  for (const art of new Set(['alle', ...basis.map(d=>d.art)])) {
    const titel = art==='alle' ? (spiel ? SPIELE[spiel] : 'Alle Produkte')
      : (IM_SHOP.length>1 ? SPIELE[spiel || IM_SHOP[0]]+' ' : '')+artName(spiel || IM_SHOP[0],art);
    // Mit Sprache heißt die Seite wie der Eintrag oben (Englisch, Japanisch), nicht „Alle Produkte“
    for(const lang of ['alle','JP','ENG']) SEITEN[listenPfad(spiel,art,lang)]={titel: lang==='alle' ? titel : (art==='alle' ? '' : artName(spiel || IM_SHOP[0],art)+' ')+SPRACHE[lang],spiel,art,lang};
  }
}
function filterMerken(seite,wahl){
  const ziel=listenPfad(seite.spiel,wahl.art,wahl.lang);
  VERLAUF.at(-1).wahl={...wahl};
  if(ziel===siteHash())return;
  try {
    history.replaceState(history.state,'',ECHT?adresse(ziel):'#'+ziel);
    VERLAUF[VERLAUF.length-1].h=ziel;
  } catch {
    // Lokale Dateibetrachter können den Wechsel der Adresse sperren.
    // Auswahl und Sortierung bleiben im Seitenverlauf erhalten.
  }
}
function leerstand(basis,wahl){
  const angebot=basis.filter(d=>d.art===wahl.art);
  const sprache=basis.filter(d=>d.lang===wahl.lang);
  if(wahl.art==='box' && wahl.lang==='JP' && angebot.length && sprache.length &&
    angebot.every(d=>d.lang==='ENG') && sprache.every(d=>d.art==='display')){
    const box=angebot.length===1?'1 englische Tuckbox':angebot.length+' englische Tuckboxen';
    const display=sprache.length===1?'Japanisches Display':sprache.length+' japanische Displays';
    return `<div class="leer"><p role="status">Die Tuckboxen gibt es bei uns aktuell nur auf Englisch.</p>
      <div class="alternativen"><button type="button" class="textlink" id="jp-display">${display} ansehen</button>
      <button type="button" class="textlink" id="eng-box">${box} anzeigen</button></div></div>`;
  }
  return `<div class="leer"><p role="status">Keine passenden Produkte gefunden.</p><div class="alternativen">
    ${wahl.such ? '<button type="button" class="textlink" id="suche-leeren">Suche löschen</button>' : ''}
    <button class="textlink" type="button" id="alles-zeigen">Alle Produkte anzeigen</button></div></div>`;
}

const anzahlText = (n) => n === 1 ? '1 Produkt' : `${n} Produkte`;
const seitenband = () => `<div class="seitenband" aria-hidden="true">${KULISSE ? '<div class="sb-kulisse"></div>' : ''}<div class="sb-mond">${MONDSCHATTEN}</div><div class="sb-fern">${($('.ebene.fern') || { innerHTML: '' }).innerHTML}</div></div>`;
function liste(v, seite) {
  const wahl = VERLAUF.at(-1).wahl || {spiel:'alle',art:seite.art || 'alle',sort:'neu',such:'',lang:seite.lang || 'alle'};
  const basis = DATEN.filter((d) => !seite.spiel || d.spiel === seite.spiel);
  const arten = ['alle', ...new Set(basis.map((d) => d.art))];
  const spiele = seite.spiel || IM_SHOP.length < 2 ? [] : ['alle', ...IM_SHOP];
  const chip = (feld, wert, text) => `<button type="button" data-${feld}="${wert}" aria-pressed="${wert === wahl[feld]}">${text}</button>`;
  v.innerHTML = `${seitenband()}<div class="innen sortiment">
    <ol class="krumen"></ol>
    <div class="seitenkopf"><h1 class="marke-titel">${zweiTon(seite.titel)}</h1><p class="anzahl" id="anzahl" aria-live="polite"></p></div>
    <div class="werkzeug">
      ${spiele.length ? `<div class="chips spiel-chips" role="group" aria-label="Nach Spiel filtern">${spiele.map((k) => chip('spiel', k, k === 'alle' ? 'Alle Spiele' : SPIELE[k])).join('')}</div>` : ''}
      ${arten.length > 2 ? `<div class="chips art-chips" role="group" aria-label="Nach Art filtern">${arten.map((a) => chip('art', a, a === 'alle' ? 'Alle Arten' : (seite.spiel || IM_SHOP.length === 1) ? artName(seite.spiel || IM_SHOP[0], a) : WARENARTEN[a])).join('')}</div>` : ''}
      ${sprachwahl(wahl.lang)}
      <div class="werkzeug-rechts">
        <label class="suchfeld"><span class="sr">Produkt suchen</span>${ICON_SUCHE}<input id="feldsuche" type="search" autocorrect="off" spellcheck="false" placeholder="Name oder Set-Kürzel" autocomplete="off" enterkeyhint="search"></label>
        <select class="sortierung" aria-label="Sortieren"><option value="neu">Neueste zuerst</option><option value="az">Name A bis Z</option></select>
      </div>
    </div>
    <div class="raster" id="karten"></div></div>`;
  const zeige = () => {
    let l = basis.filter(d=>(wahl.spiel==='alle'||d.spiel===wahl.spiel) && (wahl.art==='alle'||d.art===wahl.art) && (wahl.lang==='alle'||d.lang===wahl.lang) && passtZu(d, wahl.such));
    l=wahl.sort==='az' ? l.sort((a,b)=>a.name.localeCompare(b.name,'de')) : NEUESTE.filter(d=>l.includes(d));
    $$('.chips button',v).forEach(b=>b.setAttribute('aria-pressed', ['art','spiel','lang'].some(k=>b.dataset[k]===wahl[k])));
    const ueberschrift = SEITEN[listenPfad(seite.spiel,wahl.art,wahl.lang)].titel;
    $('.seitenkopf h1',v).innerHTML=zweiTon(ueberschrift);
    const oben=listenPfad(IM_SHOP.length>1?seite.spiel:null,'alle',wahl.lang);   // nur ein Spiel im Shop: kein Zwischenschritt „Yu-Gi-Oh!“
    const oberseite=wahl.art!=='alle'?`<li><a href="#${oben}">${SEITEN[oben].titel}</a></li>`:'';
    const hier=ueberschrift;
    $('.krumen',v).innerHTML=`<li><a href="#oben">Start</a></li>${oberseite}<li aria-current="page">${hier}</li>`;
    document.title=TITEL[siteHash()]||ueberschrift+' | Kartenfriedhof';

    filterMerken(seite,wahl);
    const kategorie=wahl.art==='alle' && !seite.spiel ? '' : listenPfad(seite.spiel || IM_SHOP[0],wahl.art,'alle');
    kopfMarkieren();
    $('#anzahl', v).textContent = anzahlText(l.length);
    const ziel = $('#karten', v);
    ziel.innerHTML = l.length ? l.map((d, i) => karteHtml(d, i, 'h2')).join('') : leerstand(basis,wahl);
    if(l.length)return;
    const wechseln=(button,art,lang,fokus)=>{
      $(button,ziel)?.addEventListener('click',()=>{
        Object.assign(wahl,{such:'',art,lang,spiel:'alle'});
        $('#feldsuche',v).value='';
        zeige();
        $(fokus,v)?.focus({preventScroll:true});
      });
    };
    wechseln('#alles-zeigen','alle','alle','#feldsuche');
    wechseln('#suche-leeren',wahl.art,wahl.lang,'#feldsuche');
    wechseln('#jp-display','display','JP','[data-art="display"]');
    wechseln('#eng-box','box','ENG','[data-lang="ENG"]');
  };
  for (const feld of ['spiel','art','lang']) $$(`.${feld}-chips button`, v).forEach(b=>b.addEventListener('click',()=>{
    wahl[feld]=b.dataset[feld];
    zeige();
  }));
  $('#feldsuche', v).value=wahl.such; $('.sortierung',v).value=wahl.sort;
  $('.sortierung', v).addEventListener('change', (e) => { wahl.sort = e.target.value; zeige(); });
  const feld=$('#feldsuche',v);
  feld.addEventListener('input',e=>{wahl.such=e.target.value;zeige();});
  feld.addEventListener('keydown',e=>{
    if(e.isComposing)return;
    if(e.key==='Escape'&&feld.value){
      e.preventDefault();
      feld.value=wahl.such='';
      zeige();
    }else if(e.key==='Enter'||e.key==='ArrowDown'){
      e.preventDefault();
      const treffer=$('#karten a, #karten button',v);
      treffer?.focus({preventScroll:true});
      const r=treffer?.closest('.ware-karte, .leer')?.getBoundingClientRect();
      if(r && r.bottom>innerHeight)treffer.closest('.ware-karte, .leer').scrollIntoView({block:'nearest',behavior:ruhig?'instant':'smooth'});
    }
  });
  zeige();

}
function artikel(v, d) {
  const vorher=VERLAUF.at(-1).auswahl?.h, sv=Object.hasOwn(SEITEN,vorher) ? SEITEN[vorher] : null;
  // Aus der Liste „Displays“ über „Weitere Produkte“ zu einer Tuckbox: Der Pfad zeigt dann nicht mehr „Displays“ (Fehler bis 21.12.2026)
  const ausListe=!!sv && (sv.art==='alle'||sv.art===d.art) && (sv.lang==='alle'||sv.lang===d.lang) && (!sv.spiel||sv.spiel===d.spiel);
  const zurListe=ausListe ? vorher : 'shop';
  const eltern=ausListe ? SEITEN[vorher].titel : IM_SHOP.length>1 ? SPIELE[d.spiel] : 'Alle Produkte';
  const pfad = `<li><a href="#oben">Start</a></li><li><a href="#${ausListe ? zurListe : IM_SHOP.length>1 ? PFAD[d.spiel] : 'shop'}">${eltern}</a></li>`;
  const a=angaben(d);
  const drin=drinHtml(d);

  const datenblatt = `<dl class="fakten">${faktenHtml(a.alle)}</dl>`;
  const tafeln = [drin.set,datenblatt,herstellerHtml(d,false)];
  const rechts = `<div class="art-reiter" aria-label="Produktinformationen" role="tablist">${['Set', 'Produktdetails', 'Hersteller'].map((t,i)=>`<button type="button" role="tab" id="tab-${i}" aria-controls="panel-${i}" tabindex="${i?-1:0}" aria-selected="${i===0}" data-r="${i}">${t}</button>`).join('')}</div>
    <div class="art-tafeln">${tafeln.map((inh,i)=>`<div role="tabpanel" class="art-tafel${i?' aus':''}" tabindex="${i?-1:0}" aria-labelledby="tab-${i}" id="panel-${i}" data-r="${i}"${i?' inert aria-hidden="true"':''}>${inh}</div>`).join('')}</div>`;
  const aehnlich = DATEN.filter((x) => x.kurz !== d.kurz).map((x, i) => [x, (x.art === d.art ? 0 : 4) + (x.bald ? 2 : 0) + (x.neu ? 0 : 1), i])
    .sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(([x]) => x).slice(0, 4);
  v.innerHTML = `<div class="innen produktseite">
    <a class="listenlink" href="#${zurListe}">${ausListe ? 'Zurück zur Auswahl' : 'Alle Produkte'}</a>
    <ol class="krumen">${pfad}<li aria-current="page">${d.voll}</li></ol>
    <div class="artikel${d.foto ? ' mit-licht' : ''}"${d.foto ? ` style="--f:var(--foto-${d.kurz})"` : ''}>
      <div class="galerie"><div class="nische-rahmen">${nischeHtml(d, '<span class="kegel"></span>')}</div>${daumenHtml(d)}<span class="sockel"></span></div>
      <div class="kauf">
        <h1 class="kauf-name${titelTeile(d)[0].length > 26 ? ' lang' : ''}">${titelTeile(d)[0]}</h1><p class="kauf-unter">${[d.typ, Object.fromEntries(d.daten)['Ausgabe'],d.kuerzel].filter(Boolean).join(' · ')}</p>
        <div class="kauf-kurz">${drin.kurz}</div>
        <div class="kauf-zeile" id="kauf-zeile"><a class="knopf primaer" href="${WHATNOT}" target="_blank" rel="noopener">Zum Whatnot-Kanal</a></div>
        ${rechts}
      </div>
    </div>
    ${d.karten ? kartenFeld() : ''}
    <section class="mehr-aus trenn" aria-labelledby="mehr-titel"><div class="kopfzeile"><h2 class="marke-titel" id="mehr-titel">Weitere <span class="hohl">Produkte</span></h2><a class="textlink" href="#shop">Alle Produkte ansehen</a></div>
      <div class="raster">${aehnlich.map((x, i) => karteHtml(x, i)).join('')}</div></section>
  </div>`;
  const zustand=VERLAUF.at(-1);
  fotosEinrichten(v,d,zustand);
  const tabs=$$('.art-reiter button',v);
  $('.art-reiter',v).addEventListener('keydown',e=>{
    const i=tabs.indexOf(e.target);
    const n={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key];
    if(i===-1||!Number.isInteger(n))return;
    e.preventDefault();tabs[n].click();tabs[n].focus();
  });
  $$('.art-reiter button', v).forEach((b) => b.addEventListener('click', () => {
    zustand.reiter=b.dataset.r;
    tabs.forEach(x=>{x.setAttribute('aria-selected', x===b); x.tabIndex=x===b?0:-1;});
    $$('.art-tafel', v).forEach((t) => { const aus = t.dataset.r !== b.dataset.r; t.classList.toggle('aus', aus); t.inert = aus; t.tabIndex = aus ? -1 : 0; aus ? t.setAttribute('aria-hidden', 'true') : t.removeAttribute('aria-hidden'); });
  }));
  if(zustand.reiter)tabs[zustand.reiter]?.click();
  if(d.karten)kartenListe(v,d.kurz,{kuerzel:d.kuerzel,zustand,wort:KARTENWORT});
  KARTENWORT='';
  document.title = TITEL['p-'+d.kurz]||`${d.voll} | Kartenfriedhof`;
}
/* Karten im Set (21.12.2026, sein Wunsch: „Kartenliste mit Bildern und dem Preis der Karte, so wie bei Cardmarket“).
   Jeder Druck ist ein Eintrag, weil jede Seltenheit ihren eigenen Preis hat. Daten: karten/<kurz>.json (abgleich/karten.py) und
   karten/preise.json (abgleich/preise.py, täglich aus der Preisliste von Cardmarket). Geladen wird erst auf der Artikelseite.
   Gezeigt wird der Trendpreis. Liegt er unter dem günstigsten Angebot oder fehlt er, steht das günstigste Angebot da („ab“).
   Die Liste zeigt das ganze Set, nicht den Inhalt einer Packung: deshalb der Satz darunter (sein Hinweis vom 17.12., 15:21). */
let KARTENWORT='';
const RANGFOLGE=['Grand Master Rare','Starlight Rare','Ghost Rare','Prismatic Secret Rare',"Collector's Rare",'Ultimate Rare','Secret Rare Special Red','Secret Rare','Ultra Rare','Super Rare','Rare','Normal Parallel Rare','Common'];
const KARTEN_DATEN=new Map();
const ladeKarten=(datei)=>{
  if(!KARTEN_DATEN.has(datei))KARTEN_DATEN.set(datei,fetch(W+'karten/'+datei+'.json',{cache:'no-cache'}).then(a=>{if(!a.ok)throw a.status;return a.json();}).catch(e=>{KARTEN_DATEN.delete(datei);throw e;}));
  return KARTEN_DATEN.get(datei);
};
const rein=(t)=>String(t??'').replace(/[<>&"]/g,z=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'})[z]);
const euro=(c)=>(c/100).toLocaleString('de-DE',{style:'currency',currency:'EUR'});
// Karte, von der es noch kein Bild gibt (kommende Sets): nur der Rahmen mit der Fledermaus aus dem Logo
const LEERE_KARTE='<span class="sk-leerbild" aria-hidden="true"></span>';
const kartenFeld=()=>`<section class="set-karten trenn" id="set-karten" aria-labelledby="sk-titel" hidden></section>`;
function preisVon(k,p){
  const alle=(k.cs||[k.c]).map(i=>p[i]).filter(Boolean);
  if(!alle.length)return null;
  const [t,a,m]=k.cs ? [null,Math.min(...alle.map(x=>x[1]||x[0]||Infinity)),null] : alle[0];
  const wert=t&&(!a||t>=a) ? t : Number.isFinite(a)&&a ? a : m;
  return wert ? {wert,ab:wert===a&&wert!==t,trend:t,guenstig:Number.isFinite(a)?a:null,schnitt:m} : null;
}
const preisText=(q)=>q ? (q.ab?'ab ':'')+euro(q.wert) : '';
const farbeVon=(selten)=>({'Grand Master Rare':'gmr','Prismatic Secret Rare':'secret','Secret Rare Special Red':'secret','Ultimate Rare':'ultra','Rare':'super'})[selten]||seltenheitZu(selten)?.[1]||'common';
async function kartenListe(v,kurz,{kuerzel='',zustand={},wort='',release=false,kommt=false,deck=false}={}){
  const feld=$('#set-karten',v);
  let daten,preise={p:{}};
  try{
    [daten,preise]=await Promise.all([ladeKarten(kurz),ladeKarten('preise').catch(()=>preise)]);
  }catch{return;}
  if(!feld.isConnected||!daten?.karten?.length)return;
  const mitBild=daten.karten.some(k=>k.b);
  const l=daten.karten.map((k,i)=>({...k,i,q:preisVon(k,preise.p||{}),
    such:klar([k.n,k.e,k.d,k.s,k.f].join(' '))}));
  const mitPreis=l.some(k=>k.q);
  for(const k of l) k.s=k.s||'';
  const selten=[...new Set(l.flatMap(k=>k.s.split(', ')))].filter(Boolean).sort((a,b)=>RANGFOLGE.indexOf(a)-RANGFOLGE.indexOf(b));
  const karten=new Set(l.map(k=>k.n||k.e)).size;
  const w=zustand.karten??={s:'alle',such:wort,sort:mitPreis?'preis':'nummer',mehr:!!wort};
  const ERSTE=mitBild?12:24;
  feld.innerHTML=`<div class="kopfzeile"><h2 class="marke-titel" id="sk-titel">Karten <span class="hohl">im ${deck?'Deck':'Set'}</span></h2><p class="anzahl">${karten} Karten${kommt?' bekannt':''}${l.length>karten?`, ${l.length} Versionen`:''}</p></div>
    <div class="sk-leiste">
      <label class="suchfeld"><span class="sr">Karte suchen</span>${ICON_SUCHE}<input type="search" autocorrect="off" spellcheck="false" autocomplete="off" placeholder="Karte oder Nummer" enterkeyhint="search"></label>
      <select class="sortierung sk-selten" aria-label="Seltenheit"${selten.length<2?' hidden':''}><option value="alle">Alle Seltenheiten</option>${selten.map(t=>`<option value="${rein(t)}">${rein(t)} (${l.filter(k=>k.s.split(', ').includes(t)).length})</option>`).join('')}</select>
      <select class="sortierung sk-sort" aria-label="Sortieren">${mitPreis?'<option value="preis">Teuerste zuerst</option><option value="billig">Günstigste zuerst</option>':''}<option value="nummer">Nach Nummer</option><option value="az">Name A bis Z</option></select>
    </div>
    <span class="sr" role="status"></span>
    <div class="sk-raster${mitBild?'':' nur-text'}"></div>
    <div class="sk-fuss"><button type="button" class="knopf zweit sk-mehr"></button>
    ${release&&!mitPreis?'':`<p class="sk-hinweis">${mitPreis?`Preise für Einzelkarten bei Cardmarket, Stand ${new Date(preise.stand+'T00:00').toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'})}. „ab“ ist das günstigste Angebot. `:''}${deck?'':'Welche Karten in einer Packung liegen, ist Zufall.'}</p>`}</div>`;
  feld.hidden=false;
  const raster=$('.sk-raster',feld),mehr=$('.sk-mehr',feld),eingabe=$('input',feld),wahlS=$('.sk-selten',feld),wahlO=$('.sk-sort',feld);
  eingabe.value=w.such;wahlS.value=w.s;wahlO.value=w.sort;
  let sicht=[];
  const kachel=(k,i)=>mitBild
    ? `<button type="button" class="sk" data-i="${i}" aria-haspopup="dialog"><span class="sk-bild s-${farbeVon(k.s)}">${k.b?`<img src="${W}karten/bilder/${kurz}/${k.b}" alt="" width="360" height="525" loading="lazy" decoding="async">`:LEERE_KARTE}</span>
        <span class="sk-name">${rein(k.e)}</span><span class="sk-unter">${k.s?`<i class="sa sa-${farbeVon(k.s)}" aria-hidden="true"></i>`:''}${rein(k.s)}${k.f?', '+rein(k.f):''}</span>
        <span class="sk-preis">${preisText(k.q)}</span></button>`
    : `<div class="sk-zeile"><span class="sk-nr">${rein(k.n)}</span><span class="sk-name">${rein(k.e)}${k.d?`<small>${rein(k.d)}</small>`:''}</span><span class="sk-unter">${rein(k.s)}${k.f?', '+rein(k.f):''}${k.q?`<b>${preisText(k.q)}</b>`:''}</span></div>`;
  const zeigen=()=>{
    const teile=klar(w.such).split(' ').filter(Boolean);
    sicht=l.filter(k=>(w.s==='alle'||k.s.split(', ').includes(w.s))&&teile.every(t=>k.such.includes(t)));
    const rang=k=>RANGFOLGE.indexOf(k.s),wert=k=>k.q?k.q.wert:0;
    sicht.sort({preis:(a,b)=>wert(b)-wert(a)||rang(a)-rang(b)||a.i-b.i,billig:(a,b)=>(wert(a)||1e9)-(wert(b)||1e9)||a.i-b.i,
      nummer:(a,b)=>(a.n||'ZZ').localeCompare(b.n||'ZZ')||rang(b)-rang(a),az:(a,b)=>a.e.localeCompare(b.e,'de')||rang(b)-rang(a)}[w.sort]);
    const offen=w.mehr||sicht.length<=ERSTE*1.5;
    raster.innerHTML=(offen?sicht:sicht.slice(0,ERSTE)).map(kachel).join('')||'<p class="sk-leer">Keine Karte gefunden.</p>';
    mehr.hidden=offen;
    mehr.textContent=`Alle ${sicht.length} ${l.length>karten?'Versionen':'Karten'} zeigen`;
    $('[role=status]',feld).textContent=sicht.length===1?'1 Treffer':sicht.length+' Treffer';
  };
  eingabe.addEventListener('input',()=>{w.such=eingabe.value;zeigen();});
  wahlS.addEventListener('change',()=>{w.s=wahlS.value;zeigen();});
  wahlO.addEventListener('change',()=>{w.sort=wahlO.value;zeigen();});
  mehr.addEventListener('click',()=>{const n=$$('.sk,.sk-zeile',raster).length;w.mehr=true;zeigen();$$('.sk',raster)[n]?.focus({preventScroll:true});});
  raster.addEventListener('click',e=>{const b=e.target.closest('.sk');if(b)karteGross(kurz,l,sicht,+b.dataset.i,b,kuerzel);});
  zeigen();
  if(wort)requestAnimationFrame(()=>feld.scrollIntoView({block:'start',behavior:'instant'}));
}
const karteDialog=$('#karte-dialog');
function karteGross(kurz,alle,sicht,i,knopf){
  const zeige=(k)=>{
    const drucke=alle.filter(x=>x.e===k.e),q=k.q;
    const zeile=(t,c)=>c?`<div><dt>${t}</dt><dd>${euro(c)}</dd></div>`:'';
    karteDialog.innerHTML=`<div class="kd">
      <button class="ik kd-zu" type="button" aria-label="Schließen">${ICON_ZU}</button>
      <div class="kd-bild s-${farbeVon(k.s)}">${k.b?`<img src="${W}karten/bilder/${kurz}/${k.b}" alt="${rein(k.e)}" width="360" height="525">`:LEERE_KARTE}</div>
      <div class="kd-text">
        <h2 id="kd-name">${rein(k.e)}</h2>${k.d?`<p class="kd-de" lang="de">${rein(k.d)}</p>`:''}
        <p class="kd-unter"><i class="sa sa-${farbeVon(k.s)}" aria-hidden="true"></i>${rein(k.s)}${k.f?', '+rein(k.f):''}${k.n?` · <span class="kd-nr">${rein(k.n)}</span>`:''}</p>
        ${q?`<p class="kd-preis">${preisText(q)}</p><dl class="kd-zahlen">${zeile('Günstigstes Angebot',q.guenstig)}${zeile('Trend',q.trend)}${zeile('Schnitt 30 Tage',q.schnitt)}</dl><p class="kd-quelle">Cardmarket</p>`:'<p class="kd-quelle">Noch kein Preis bei Cardmarket</p>'}
        ${k.v?`<p class="kd-quelle">Das Bild zeigt die ${rein(k.v)}.</p>`:''}
        ${drucke.length>1?`<div class="kd-drucke" role="group" aria-label="Fassungen dieser Karte">${drucke.map(x=>`<button type="button" data-k="${x.i}" aria-pressed="${x===k}"><span>${rein(x.s)}${x.f?', '+rein(x.f):''}</span><b>${preisText(x.q)||'kein Preis'}</b></button>`).join('')}</div>`:''}
      </div>
      <button class="ik kd-vor" type="button" aria-label="Vorige Karte"${i>0?'':' disabled'}>‹</button><button class="ik kd-nach" type="button" aria-label="Nächste Karte"${i<sicht.length-1?'':' disabled'}>›</button>
    </div>`;
  };
  const weiter=(n)=>{if(!sicht[i+n])return;i+=n;zeige(sicht[i]);$(n<0?'.kd-vor':'.kd-nach',karteDialog)?.focus();};
  zeige(sicht[i]);
  karteDialog.setAttribute('aria-labelledby','kd-name');
  karteDialog.onclick=e=>{
    if(e.target===karteDialog||e.target.closest('.kd-zu'))return karteDialog.close();
    if(e.target.closest('.kd-vor'))return weiter(-1);
    if(e.target.closest('.kd-nach'))return weiter(1);
    const d=e.target.closest('[data-k]');
    if(d){zeige(alle[+d.dataset.k]);$(`[data-k="${d.dataset.k}"]`,karteDialog)?.focus();}
  };
  karteDialog.onkeydown=e=>{if(e.key==='ArrowLeft')weiter(-1);if(e.key==='ArrowRight')weiter(1);};
  karteDialog.onclose=()=>{html.classList.remove('gesperrt');knopf.isConnected&&knopf.focus({preventScroll:true});};
  let x0=null;
  karteDialog.onpointerdown=e=>{x0=e.pointerType==='touch'?e.clientX:null;};
  karteDialog.onpointerup=e=>{if(x0!==null&&Math.abs(e.clientX-x0)>60)weiter(e.clientX<x0?1:-1);x0=null;};
  html.classList.add('gesperrt');
  karteDialog.showModal();
}
function textseite(v, t) {
  v.innerHTML = `${seitenband()}<div class="innen"><ol class="krumen"><li><a href="#oben">Start</a></li><li aria-current="page">${t.titel}</li></ol>
    <article class="text"><h1 class="titel">${t.titel}</h1>${t.html}</article></div>`;
  document.title = `${t.titel} | Kartenfriedhof`;
}
let vtQuelle=null;
let letzterArtikel="";
const VERLAUF = [{ h: siteHash(), y: 0 }];
document.addEventListener('click', (e) => {
  const intern=e.target.closest?.('a[data-h]');
  if(intern)VERLAUF.at(-1).y=scrollY;
  const einfach=intern && !e.ctrlKey && !e.altKey && !e.metaKey && !e.shiftKey && !e.button;
  if(einfach && intern.dataset.h===siteHash() && !document.getElementById(siteHash())){
    e.preventDefault();
    requestAnimationFrame(()=>{
      scrollTo({top:0,behavior:ruhig?'instant':'smooth'});
      $('h1',$('#ansicht'))?.focus({preventScroll:true});
    });
  }else if(einfach && ECHT && intern.dataset.h!=='inhalt'){
    e.preventDefault();
    const ziel=adresse(intern.dataset.h);
    setTimeout(()=>geh(ziel));          // erst schließen sich Menü und Suche, dann wechselt die Seite
  }
  const a = e.target.closest && e.target.closest('a[data-h^="p-"]');
  const karte = a && a.closest('.ware-karte, .relk, .geist, .su-treffer, .portal, .rampe-text, .bald-text');
  vtQuelle = (karte && karte.querySelector('.ware-bild')) || (a && a.closest('.rampe') && $('#rampe .ware-bild')) || (a && a.closest('.bald-bereich') && $('#bald .ware-bild')) || null;
}, true);
function ansicht() {
  const start = $('#start'), v = $('#ansicht'), kopf = $('#kopf');
  let zuletzt = null;
  const wechsel = () => {
    const quelle = vtQuelle; vtQuelle = null;
    const neu = siteHash();
    let y = null;
    const vorher=VERLAUF.at(-1);
    if(VERLAUF.at(-2)?.h===neu){
      VERLAUF.pop();
      y=VERLAUF.at(-1).y;
    }else{
      const schritt={h:neu,y:0};
      if(neu.startsWith('p-')){
        if(Object.hasOwn(SEITEN,vorher.h)){
          schritt.auswahl={h:vorher.h,y:vorher.y,wahl:{...vorher.wahl},anker:neu.slice(2)};
        }else if(vorher.auswahl){
          schritt.auswahl=vorher.auswahl;
        }
      }else if(vorher.auswahl?.h===neu){
        schritt.wahl={...vorher.auswahl.wahl};
        schritt.y=y=vorher.auswahl.y;
        letzterArtikel=vorher.auswahl.anker;
      }
      VERLAUF.push(schritt);
      if(VERLAUF.length>60)VERLAUF.shift();
    }
    if (!document.startViewTransition || ruhig || zuletzt === undefined || y !== null) return machen(y);
    if (quelle && quelle.isConnected) quelle.style.viewTransitionName = 'ware';
    try {
      document.startViewTransition(() => {
        if (quelle) quelle.style.viewTransitionName = '';
        machen();
        const ziel = quelle && $('.galerie .ware-bild', v);
        if (ziel) ziel.style.viewTransitionName = 'ware';
      }).finished.then(() => { const z = $('.galerie .ware-bild', v); if (z) z.style.viewTransitionName = ''; }).catch(() => {});
    } catch (e) { machen(); }
  };
  const machen = (zurueck = null) => {
    const h = siteHash();
    if($('#suche').open)SUCHE.zu();
    if($('#menue').open)$('[data-menue-zu]').click();
    const fotoDialog=$('#foto-dialog');if(fotoDialog.open)fotoDialog.close();
    if(karteDialog.open)karteDialog.close();
    const rel = h.startsWith('r-') ? releases().find((r) => r.weg === h.slice(2)) : null;
    const d = h.startsWith('p-') ? finde(h.slice(2)) : null, seite = Object.hasOwn(SEITEN,h) ? SEITEN[h] : null;
    kopfMarkieren();
    if (d || seite || Object.hasOwn(TEXTE,h) || (h === 'kalender' && RELEASES.length) || rel || (h.startsWith('r-') && v.dataset.fest === h)) {
      start.hidden = true; v.hidden = false; html.classList.add('in-ansicht');
      if(d)letzterArtikel=d.kurz;
      kopf.classList.add('marke', 'fest');
      if (d) artikel(v, d); else if (seite) liste(v, seite); else if (TEXTE[h]) textseite(v, TEXTE[h]); else if (h === 'kalender') kalenderSeite(v); else if (rel) releaseSeite(v, rel);
      if (rel || !h.startsWith('r-')) delete v.dataset.fest;          // sonst bleibt der fertige Text der Seite stehen (Release nicht mehr im Kalender)
      if (!ruhig && !document.startViewTransition) { v.classList.remove('wechsel'); void v.offsetWidth; v.classList.add('wechsel'); }
      scrollTo({ top: zurueck || 0, behavior: 'instant' });
      const titel=$('h1',v);
      if(titel && zurueck===null){titel.tabIndex=-1;titel.focus({preventScroll:true});}
      zuletzt = h;
      if(zurueck!==null&&seite&&letzterArtikel){
        const anker=$('#karten a[data-h="p-'+letzterArtikel+'"]',v);
        if(anker)anker.focus({preventScroll:true});
      }
    } else {
      const warAnsicht = zuletzt !== null;
      start.hidden = false; v.hidden = true; v.textContent = ''; html.classList.remove('in-ansicht'); document.title = 'Kartenfriedhof | Yu-Gi-Oh! aus Berlin';
      zuletzt = null;
      if(warAnsicht){dispatchEvent(new Event('resize'));}
      if(zurueck!==null&&letzterArtikel){
        const links=$$('a[data-h="p-'+letzterArtikel+'"]',start);
        requestAnimationFrame(()=>{
          const link=links.find(el=>{const r=el.getBoundingClientRect();return r.top>=0&&r.top<innerHeight&&r.height>0;});
          link?.focus({preventScroll:true});
        });
      }
      const ziel = h && document.getElementById(h);
      if (zurueck !== null) scrollTo({ top: zurueck, behavior: 'instant' });
      else if (ziel) requestAnimationFrame(() => ziel.scrollIntoView({ behavior: warAnsicht || ruhig ? 'instant' : 'smooth' }));
      else if (warAnsicht) scrollTo({ top: 0, behavior: 'instant' });
      dispatchEvent(new Event('scroll'));
    }
  };
  addEventListener(ECHT ? 'popstate' : 'hashchange', wechsel);
  if (ECHT) addEventListener('ortswechsel', wechsel);
  addEventListener('kalender-da', () => machen(scrollY));
  machen();
}
const TERMIN = '';
function gruft() {
  const bau = $('#bau'), stellen = $$('#uhr b'), uhr = $('#uhr'), termin = $('#termin'), szene = $('#gruft-szene');
  // Das Tor geht auf, sobald man bei der Gruft angekommen ist, dann fliegen die Fledermäuse heraus. Die zweite Fassung des Bilds lädt erst kurz davor.
  const laden = () => $$('[data-src],[data-srcset]', szene).forEach((e) => { if (e.dataset.srcset) e.srcset = e.dataset.srcset; if (e.dataset.src) e.src = e.dataset.src; e.removeAttribute('data-src'); e.removeAttribute('data-srcset'); });
  new IntersectionObserver((es, io) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); laden(); } }, { rootMargin: '900px 0px' }).observe(szene);
  const auf = () => { if (szene.classList.contains('offen')) return; laden(); const b = $('.auf img', szene); const los = () => { szene.classList.add('offen'); ausflug(bau); }; b.decode ? b.decode().then(los, los) : los(); };
  new IntersectionObserver((es, io) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); setTimeout(auf, 450); } }, { threshold: .6 }).observe(bau);
  bau.addEventListener('focus', auf); bau.addEventListener('pointerenter', auf);
  if(!TERMIN || !(new Date(TERMIN).getTime()>Date.now()))return;
  uhr.hidden=false;$('.show-label').hidden=false;

  const ziel = new Date(TERMIN);
  termin.textContent = ziel.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' }) + ', ' + ziel.getHours() + ' Uhr';
  let minute = -1;
  const tick = () => {
    if(Date.now()>=ziel){uhr.hidden=true;$('.show-label').hidden=true;termin.textContent='Die nächste Show steht auf dem Whatnot-Kanal.';return;}
    const s = Math.max(0, Math.floor((ziel - Date.now()) / 1000));
    const werte = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
    werte.forEach((w, i) => { const t = String(Math.min(w, 99)).padStart(2, '0'); if (stellen[i].textContent !== t) stellen[i].textContent = t; });
    if (werte[2] !== minute) { minute = werte[2]; uhr.setAttribute('aria-label', `Noch ${werte[0]} Tage, ${werte[1]} Stunden und ${werte[2]} Minuten`); }
  };
  tick(); setInterval(tick, 1000);
}
/* Kopfleiste (18.12.2026, sein Wunsch: „Start“, „Alle Produkte“ und „Yu-Gi-Oh!“ oben waren nicht durchdacht, Englisch und Japanisch fehlten).
   Fünf Fassungen zum Wählen (KOPF in bau.py, im Entwurf unten links umschaltbar): 1 Logo links, Englisch, Japanisch, Kalender;
   2 Logo links, Sortiment als großes Menü; 3 Logo mittig; 4 mit Infozeile (nächster Release) und allen Arten; 5 Suchfeld in der Mitte.
   Überall: Das Logo führt zur Startseite (kein „Start“ mehr), auf der Startseite erscheint es erst, wenn der große Name weg ist.
   Kein Eintrag „Yu-Gi-Oh!“, solange nur ein Spiel im Shop ist. Whatnot ist der eine Knopf rechts, bei Live rot. */
const KOPF_VARIANTEN = ['1', '2', '3', '4', '5', '6', '7', '8'];
const MITTIG = ['3', '6', '7', '8'];   // Logo in der Mitte
const SCHRIFT_OBEN = '1';
const RAUSCHEN = '1';
function kopfMarkieren() {
  const h = siteHash(), seite = Object.hasOwn(SEITEN, h) ? SEITEN[h] : null;
  $$('#kb-nav [data-ziel], #kb-nav2 [data-ziel], #kb-panel [data-ziel]').forEach((a) => {
    const z = a.dataset.ziel;
    const ja = z === h || (seite && ((z === 'lang-' + seite.lang) || (z === 'art-' + seite.art) || (z === 'sortiment')));
    ja ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  });
}
function kopfInfo() {
  const el = $('#kb-info-links'); if (!el) return;
  const r = releases().find((x) => x.n >= 0);
  const wann = (x) => x.ungefaehr ? x.ungefaehr : x.n === 0 ? 'heute' : x.n === 1 ? 'morgen' : `in ${x.n} Tagen`;
  el.innerHTML = r ? `<span>Nächster Release</span><b>${r.name}</b><span>${WELT[r.welt]}, ${wann(r)}</span>` : '<b>Release-Kalender</b>';
}
/* Beim Scrollen fliegt der große Name aus dem Startbild in die Kopfleiste (18.12.2026, sein Wunsch: „perfekt oben landen“).
   Es fliegt das Logo der Kopfleiste selbst: Es liegt zuerst genau über dem Namen im Startbild (der dann unsichtbar wird),
   wird beim Scrollen kleiner und gleitet an seinen Platz. Ganz oben und während des Auftakts bleibt der Name im Startbild. */
function logoFlug() {
  const gross = $('.buehne .logo-gross'), ziel = $('.kb-logo .kopf-logo'), halter = $('.kb-logo'), tiere = () => $('.logo-tiere');
  const WORT = [(-106 + 251.4) / 259.4, (6 + 251.4) / 259.4];        // Lage des Schriftzugs im großen Logo (viewBox 2.3 -251.4 1361.8 259.4)
  const kl = (k, v) => [$('#kopf'), $('.nacht')].forEach((el) => el && el.classList.toggle(k, v));   // Zustände an Kopfleiste und Startbild, nicht am Dokument
  const ende = (fertig) => { kl('flug', false); kl('flug-fertig', fertig); kl('name-weg', fertig); ziel.style.transform = ''; const t = tiere(); if (t) t.style.opacity = ''; };
  // Am Handy fliegt der Name wieder (18.12.2026, 20:50, sein Wunsch). Kurz war er dort aus (20:28), das Stocken kam aber vom Browser
  // Aloha, der beim Scrollen das Fenster verändert (dagegen heldFest()), in Safari lief es ruhig.
  if (!gross || !ziel || ruhig) {
    if (gross && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => kl('name-weg', !e.isIntersecting), { rootMargin: '-80px 0px 0px 0px' }).observe(gross);
    else kl('name-weg', true);
    return;
  }
  if ($('.nacht.kulisse-an')) return logoFlugZeit(gross, ziel, WORT);
  let letzt = '';
  laeufer.add(() => {
    const sy = Math.max(0, scrollY), zustand = sy + '|' + innerWidth + '|' + html.className.length;
    if (zustand === letzt) return true;
    letzt = zustand;
    if (html.classList.contains('in-ansicht')) { ende(true); return true; }
    if (sy < 1 || html.classList.contains('intro')) { ende(false); return true; }
    ziel.style.transform = 'none';
    const h = halter.getBoundingClientRect(), z = ziel.getBoundingClientRect(), g = gross.getBoundingClientRect();
    const T = { l: z.left, t: z.top, b: z.width };
    if (!g.width || !T.b) return true;
    const W = { l: g.left, t: g.top + g.height * WORT[0], b: g.width };
    const start = W.t + sy * .78;                                          // wo der Name ganz oben stand (Startbild wandert mit 0,78)
    const weg = Math.max(160, (start - T.t) * .85);
    const p = Math.min(1, sy / weg);
    if (p >= 1) { ende(true); return true; }
    const e = p * p * (3 - 2 * p);
    const l = W.l + (T.l - W.l) * e, t = W.t + (T.t - W.t) * e, b = W.b + (T.b - W.b) * e;
    ziel.style.transform = `translate(${(l - T.l).toFixed(2)}px,${(t - T.t).toFixed(2)}px) scale(${(b / T.b).toFixed(4)})`;
    kl('flug', true); kl('flug-fertig', false); kl('name-weg', false);
    const f = tiere(); if (f) f.style.opacity = Math.max(0, 1 - p * 3).toFixed(3);
    return true;
  });
}
/* Flug des Namens in die Kopfleiste. Das Skript misst nur, wenn sich die Lage wirklich ändert (Größe, Szene gesetzt, Schrift geladen),
   und rechnet die Bahn in 24 Stützstellen vor (Name wandert mit 0,78 nach oben, das Logo gleitet nach smoothstep zum Platz in der Kopfleiste).
   Mit Scroll-Zeitleiste fährt die Grafikkarte die Bahn, sonst setzt ein Läufer sie aus den gemerkten Werten, ohne Layout zu lesen.
   Beim Scrollen schaltet das Skript nur noch die Zustände (Name sichtbar, im Flug, gelandet), und zwar an Kopfleiste und Startbild,
   nicht am ganzen Dokument (18.12.2026, 20:08, er: „auf Handy stockt das Main-Bild beim Scrollen, mehrfach“). */
function logoFlugZeit(gross, ziel, WORT) {
  const st = scrollStil('stil-flug'), nacht = $('.nacht'), kopf = $('#kopf');
  const faktor = GROB ? 0 : .22;                          // so weit wandert das Startbild beim Scrollen mit (am Handy steht es still: 0)
  let weg = Infinity, geo = null, schluessel = '', stand = '', schmutzig = true, text = '', letztY = -1;
  const messen = () => {
    if (html.classList.contains('in-ansicht')) return;
    ziel.style.animation = 'none'; ziel.style.transform = 'none';   // nur das Logo selbst, kein Umschalten am Dokument
    const z = ziel.getBoundingClientRect(), g = gross.getBoundingClientRect();
    ziel.style.animation = ''; ziel.style.transform = '';
    if (!g.width || !z.width) return;
    schmutzig = false;
    const nh = nacht.offsetHeight, sy = Math.max(0, scrollY), T = { l: z.left, t: z.top, b: z.width };
    const W0 = { l: g.left, t: g.top + g.height * WORT[0] + sy - faktor * Math.min(sy, nh), b: g.width };   // Lage des Namens ganz oben
    weg = Math.max(160, (W0.t - T.t) * .85);
    geo = { W0, T, nh };
    const N = 24, k = [];
    for (let i = 0; i <= N; i++) k.push(i === N ? '100%{transform:none}' : `${(i / N * 100).toFixed(3)}%{transform:${bahn(i / N * weg)}}`);
    const r = 'animation-timeline:scroll(root block);animation-range:0px ';
    const neu = !SCROLL_ZEIT ? '' : `@keyframes flugbahn{${k.join('')}}@keyframes tiere-weg{to{opacity:0}}`
      + `html:not(.in-ansicht) .kb-logo .kopf-logo{animation:flugbahn linear both;${r}${weg.toFixed(1)}px}`
      + `html:not(.in-ansicht) .logo-tiere{animation:tiere-weg linear both;${r}${(weg / 3).toFixed(1)}px}`
      // Grund der Kopfleiste blendet mit dem Flug des Logos ein, statt bei 8 px auf einen Schlag dazustehen (18.12.2026, 19:21)
      + `@keyframes kopf-ein{from{opacity:0}to{opacity:1}}html:not(.in-ansicht) .kopf.kopf-zeit::before{transition:none;animation:kopf-ein linear both;${r}${weg.toFixed(1)}px}`;
    if (neu !== text) { text = neu; st.textContent = neu; }        // nur bei echter Änderung, sonst rechnet der Browser alle Stile neu
    if (SCROLL_ZEIT) kopf.classList.add('kopf-zeit');
  };
  const bahn = (sy) => {
    const { W0, T, nh } = geo, p = Math.min(1, sy / weg), e = p * p * (3 - 2 * p);
    const wt = W0.t - sy + faktor * Math.min(sy, nh);
    const l = W0.l + (T.l - W0.l) * e, t = wt + (T.t - wt) * e, b = W0.b + (T.b - W0.b) * e;
    return `translate(${(l - T.l).toFixed(2)}px,${(t - T.t).toFixed(2)}px) scale(${(b / T.b).toFixed(4)})`;
  };
  const setz = (flug, fertig) => {
    const s = flug + '' + fertig; if (s === stand) return; stand = s;
    for (const el of [kopf, nacht]) { el.classList.toggle('flug', flug); el.classList.toggle('flug-fertig', fertig); el.classList.toggle('name-weg', fertig); }
  };
  const zustand = () => {
    if (html.classList.contains('in-ansicht')) return setz(false, true);
    const sy = Math.max(0, scrollY);
    if (sy >= 1 && html.classList.contains('laedt')) zeigen();
    if (sy >= 1 && html.classList.contains('intro') && auftaktEnde) { auftaktEnde(); schmutzig = true; }
    if (sy < 1 || html.classList.contains('intro')) return setz(false, false);
    if (schmutzig || !geo) messen();
    setz(sy < weg, sy >= weg);
  };
  const neuMessen = () => { schmutzig = true; if (scrollY < 1 || stand !== 'truefalse') { messen(); zustand(); } };
  addEventListener('scroll', zustand, { passive: true });
  if ('ResizeObserver' in window) { const ro = new ResizeObserver(neuMessen); ro.observe(gross); ro.observe(ziel); ro.observe(nacht); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(neuMessen);
  addEventListener('kulisse-gesetzt', neuMessen);
  addEventListener('load', neuMessen);
  laeufer.add(() => {
    // Auftakt vorbei, Ansicht gewechselt, Fenster breiter oder schmaler: neu messen. Die Höhe des Fensters zählt hier nicht: Am Handy
    // ändert sie sich beim Scrollen mit der Adressleiste, das Startbild aber nicht (svh); echte Höhenänderungen meldet der ResizeObserver.
    const s = innerWidth + '|' + html.classList.contains('intro') + '|' + html.classList.contains('in-ansicht') + '|' + html.classList.contains('laedt');
    if (s !== schluessel) { schluessel = s; stand = ''; neuMessen(); }
    if (!SCROLL_ZEIT && geo && stand === 'truefalse') {              // ohne Scroll-Zeitleiste: Bahn aus den gemerkten Werten, ohne Layout zu lesen
      const sy = Math.round(scrollY);
      if (sy !== letztY) { letztY = sy; ziel.style.transform = bahn(sy); const t = $('.logo-tiere'); if (t) t.style.opacity = Math.max(0, 1 - sy / weg * 3).toFixed(3); }
    } else if (!SCROLL_ZEIT && letztY !== -1 && stand !== 'truefalse') { letztY = -1; ziel.style.transform = ''; const t = $('.logo-tiere'); if (t) t.style.opacity = ''; }
    return true;
  });
}
function kopf() {
  const k = $('#kopf'), nav = $('#kb-nav'), panel = $('#kb-panel');
  const sp = IM_SHOP[0], nur1 = IM_SHOP.length === 1;
  const zahl = (f) => DATEN.filter(f).length;
  const langs = [['ENG', 'Englisch'], ['JP', 'Japanisch']].filter(([l]) => zahl((d) => d.lang === l));
  const arten = [...new Set(DATEN.map((d) => d.art))];
  const link = (href, text, ziel, v) => `<a href="${href}" data-ziel="${ziel}" data-v="${v}">${text}</a>`;
  const pfeil = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>';
  const lupe = (v) => `<button type="button" class="ik kb-lupe-links" data-suche data-v="${v}" aria-label="Produkte, Karten und Releases suchen">${ICON_SUCHE}</button>`;
  nav.innerHTML = lupe('6 7') + link('#neu', 'Neu', 'neu', '4 6')
    + `<button type="button" class="kb-sortiment" data-ziel="sortiment" data-v="2" aria-expanded="false" aria-controls="kb-panel">Sortiment${pfeil}</button>`
    + langs.map(([l, t]) => link('#' + listenPfad(null, 'alle', l), t, 'lang-' + l, '1 3 4 5 6 7 8')).join('')
    + arten.map((a) => link('#' + listenPfad(null, a, 'alle'), artName(sp, a), 'art-' + a, '4')).join('')
    + (RELEASES.length ? link('#kalender', 'Release-Kalender', 'kalender', '1 2 3 7 8') + link('#kalender', 'Kalender', 'kalender', '4 5') : '');
  // Rechts neben dem Logo (Fassungen 6 bis 8): links steht, was es gibt, rechts, wann etwas passiert und wo man kauft
  $('#kb-nav2').innerHTML = (RELEASES.length ? link('#kalender', 'Release-Kalender', 'kalender', '6') : '')
    + arten.map((a) => link('#' + listenPfad(null, a, 'alle'), artName(sp, a), 'art-' + a, '7')).join('')
    + `<button type="button" class="kb-wort-suche" data-suche data-v="8">${ICON_SUCHE}Suche</button>`
    + link('#live', 'Live', 'live', '6 8');
  $$('[data-suche]', k).forEach((b) => b.addEventListener('click', () => SUCHE.auf()));
  // Großes Menü (Fassung 2): Sprache, Art, Neu mit Fotos
  const tag = (d) => { const t = erschienen(d); return t ? +t : 0; };
  const neu = DATEN.filter((d) => d.foto).sort((a, b) => (b.neu ? 1 : 0) - (a.neu ? 1 : 0) || tag(b) - tag(a)).slice(0, 3);
  const spalte = (t, inhalt) => `<div class="kbp-spalte"><h3>${t}</h3>${inhalt}</div>`;
  const plink = (href, text, ziel, n) => `<a href="${href}" data-ziel="${ziel}"><span>${text}</span><small>${n}</small></a>`;
  panel.innerHTML = `<div class="innen kbp">${spalte('Sprache', langs.map(([l, t]) => plink('#' + listenPfad(null, 'alle', l), t, 'lang-' + l, zahl((d) => d.lang === l))).join(''))}`
    + spalte('Art', arten.map((a) => plink('#' + listenPfad(null, a, 'alle'), artName(sp, a), 'art-' + a, zahl((d) => d.art === a))).join('')
      + plink('#shop', 'Alle Produkte', 'shop', DATEN.length))
    + `<div class="kbp-spalte"><h3>Neu im Sortiment</h3><div class="kbp-waren">${neu.map((d) => `<a class="kbp-ware" href="#p-${d.kurz}"><span class="bild" style="--f:var(--foto-${d.kurz})" aria-hidden="true"></span><b>${d.name}</b><small>${artSprache(d)}</small></a>`).join('')}</div></div></div>`;
  const sortiment = $('.kb-sortiment', nav);
  const panelAuf = (an) => { panel.hidden = !an; sortiment.setAttribute('aria-expanded', an); k.classList.toggle('panel-auf', an); };
  let weg = 0;
  const fein = matchMedia('(hover: hover) and (pointer: fine)').matches;
  sortiment.addEventListener('click', () => panelAuf(panel.hidden));
  if (fein) for (const el of [sortiment, panel]) {
    el.addEventListener('mouseenter', () => { clearTimeout(weg); panelAuf(true); });
    el.addEventListener('mouseleave', () => { weg = setTimeout(() => panelAuf(false), 260); });
  }
  panel.addEventListener('click', (e) => { if (e.target.closest('a')) panelAuf(false); });
  document.addEventListener('click', (e) => { if (!panel.hidden && !panel.contains(e.target) && e.target !== sortiment && !sortiment.contains(e.target)) panelAuf(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { panelAuf(false); sortiment.focus(); } });
  for (const w of ['hashchange', 'popstate', 'ortswechsel']) addEventListener(w, () => panelAuf(false));
  // Fassung setzen; im Entwurf unten links umschaltbar, online nie
  const setzen = (v) => {
    KOPF_VARIANTEN.forEach((n) => html.classList.toggle('kv' + n, n === v));
    $$('#kb-nav [data-v], #kb-nav2 [data-v]').forEach((a) => { a.hidden = !a.dataset.v.split(' ').includes(v); });
    html.classList.toggle('kv-mittig', MITTIG.includes(v));
    panelAuf(false);
    $$('#kb-probe button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.n === v));
  };
  setzen(KOPF_VARIANTEN.includes(String(KOPF)) ? String(KOPF) : '8');
  // Schrift der Einträge oben: 1 wie bisher (seine Wahl 18.12.2026, 18:37), 2 Outfit gesperrt, 3 Outfit fett mit Umriss in Magenta, 4 mit wachsendem Strich
  ['1', '2', '3', '4'].forEach((x) => html.classList.toggle('ks' + x, x === SCHRIFT_OBEN));
  kopfInfo();
  logoFlug();
  const fs = $('#fuss-shop');
  if (fs) fs.insertAdjacentHTML('beforeend', langs.map(([l, t]) => `<a href="#${listenPfad(null, 'alle', l)}">${t}</a>`).join('')
    + arten.map((a) => `<a href="#${listenPfad(null, a, 'alle')}">${artName(sp, a)}</a>`).join('') + (RELEASES.length ? '<a href="#kalender">Release-Kalender</a>' : ''));
  kopfMarkieren();
  const roll = () => k.classList.toggle('fest', scrollY > 8 || html.classList.contains('in-ansicht'));
  addEventListener('scroll', roll, { passive: true }); roll();
  $('#suche-auf').addEventListener('click', () => SUCHE.auf());
  const ml = $('#menue-liste'), punkt = (href, text, zahl) => `<a href="${href}"><span>${text}</span>${zahl ? `<small>${zahl}</small>` : ''}</a>`;
  ml.innerHTML = punkt('#neu', 'Neu') + langs.map(([l, t]) => punkt('#' + listenPfad(null, 'alle', l), t, zahl((d) => d.lang === l))).join('')
    + arten.map((a) => punkt('#' + listenPfad(null, a, 'alle'), artName(sp, a), zahl((d) => d.art === a))).join('')
    + punkt('#shop', 'Alle Produkte', DATEN.length) + (RELEASES.length ? punkt('#kalender', 'Release-Kalender') : '') + punkt('#live', 'Live auf Whatnot');
  const menue = $('#menue'), mk = $('#menue-auf');
  function markiereMenue(){
    const hash=siteHash(), k=SEITEN[hash];
    const ziel = k ? (k.lang!=='alle' ? listenPfad(null,'alle',k.lang) : k.art!=='alle' ? listenPfad(null,k.art,'alle') : 'shop') : hash||'oben';
    $$('#menue-liste a').forEach(a=>{
      if(a.getAttribute('href')==='#'+ziel)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    ml.scrollTop=0;
  }
  const menueZu=()=>{
    if(!menue.open)return;
    menue.classList.remove('auf');
    html.classList.remove('gesperrt');
    mk.setAttribute('aria-expanded','false');
    menue.close();
    menue.hidden=true;
    mk.focus({preventScroll:true});
  };
  mk.addEventListener('click',()=>{
    if(menue.open)return;
    markiereMenue();
    menue.hidden=false;
    html.classList.add('gesperrt');
    mk.setAttribute('aria-expanded','true');
    menue.showModal();
    ml.scrollTop=0;
    requestAnimationFrame(()=>{if(menue.open)menue.classList.add('auf');});
  });
  $$('[data-menue-zu], a',menue).forEach(x=>x.addEventListener('click',menueZu));
  menue.addEventListener('cancel',e=>{e.preventDefault();menueZu();});
  const jahr = $('#jahr'); if (jahr) jahr.textContent = new Date().getFullYear();
}
for (const el of [$('#menue'),$('#suche')]) el.addEventListener('keydown', ev=>{
  if(ev.key!=='Tab')return;
  const knoepfe=$$('a[href],input,button',el).filter(x=>!x.hidden&&x.getClientRects().length);
  const anfang=knoepfe[0], ende=knoepfe.at(-1);
  if(ev.shiftKey&&document.activeElement===anfang){ev.preventDefault();ende?.focus();}
  if(!ev.shiftKey&&document.activeElement===ende){ev.preventDefault();anfang?.focus();}
});
// Termine sind eigene Treffer. Sie öffnen die Details des Kalenders.
const normalerTitel = t=>String(t).toLowerCase().replace(/ß/g,'ss').normalize('NFKD').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
function passendeTermine(q){
  const n=normalerTitel(q);
  if(n.length<2)return [];
  const teile=n.split(' ');
  return releases().filter(r=>{
    if(r.kurz && finde(r.kurz))return false;
    const titel=normalerTitel([r.name,r.jp||'',r.art,vollerTag(r),r.datum,r.id,WELT[r.welt]].join(' '));
    const details=normalerTitel(r.info);
    return teile.every(w=>{
      if(['jp','jpn','japan','japanisch','japanese','ocg'].includes(w))return r.welt==='ocg';
      if(['tcg','eu','europa'].includes(w))return r.welt==='tcg';
      if(['en','eng','englisch','english'].includes(w))return false;
      if(MONATE.some(name=>normalerTitel(name)===w))return normalerTitel(MONAT[r.tag.getMonth()])===w;
      return enthaelt(titel,w) || (w.length>=3 && !/^\d+$/.test(w) && enthaelt(details,w));
    });
  }).sort((a,b)=>a.n<0&&b.n<0 ? b.n-a.n : (a.n<0)-(b.n<0)||a.n-b.n);
}
function terminTreffer(r){
  const bild=r.foto?bildHtml({kurz:r.foto,foto:true}):`<img src="${W}${r.bild}" alt="" loading="lazy" decoding="async">`;
  return `<a class="su-treffer su-termin" href="#${relZiel(r)}">
    <span class="su-mini" data-motiv="${r.id}" aria-hidden="true">${bild}</span>
    <span class="su-text"><small>${WELT[r.welt]} · ${vollerTag(r)}${r.ungefaehr?' · vorläufig':''}</small><b>${r.name}</b></span>
  </a>`;
}


const SUCHE = {
  auf() {
    if($('#suche').open)return;
    this.anpassen=()=>document.documentElement.style.setProperty('--sichtfeld',(window.visualViewport?.height||innerHeight)+'px');
    this.anpassen();
    window.visualViewport?.addEventListener('resize',this.anpassen);
    const s = $('#suche'), e = $('#su-eingabe');
    this.vorher = document.activeElement;
    s.hidden = false; html.classList.add('gesperrt');
    e.value='';this.zeige('');
    s.showModal();
    requestAnimationFrame(()=>{if(s.open)s.classList.add('auf');});
    e.focus({preventScroll:true});
  },
  zu() {
    const s = $('#suche');
    if (!s.open) return;
    s.classList.remove('auf'); html.classList.remove('gesperrt');
    if(this.anpassen)window.visualViewport?.removeEventListener('resize',this.anpassen);
    s.close();s.hidden=true;
    if (this.vorher && this.vorher.focus) this.vorher.focus({ preventScroll: true });
  },
  zeige(q) {
    const w=q.trim(), wort=klar(w), daten=passendeTermine(w);
    const rang=d=>[d.kuerzel,d.name,d.voll].some(t=>klar(t)===wort) ? 0 :
      [d.name,d.voll].some(t=>klar(t).startsWith(wort)) ? 1 : 2;
    const l=NEUESTE.filter(d=>passtZu(d,w)).sort((a,b)=>rang(a)-rang(b));
    const liste=$('#su-liste');
    const anzahl=daten.length===1?'1 Termin':daten.length+' Termine';
    $('#su-kopf').textContent=!w?'Alle Produkte':l.length?anzahlText(l.length)+(daten.length?' · '+anzahl:''):daten.length?'Release-Kalender · '+anzahl:'Nichts gefunden';
    const produkte=l.map(d=>`<a class="su-treffer" href="#p-${d.kurz}"><span class="su-mini">${bildHtml(d)}</span>
      <span class="su-text"><small>${d.typ} · ${d.lang}</small><b>${d.voll}</b></span><em>${d.kuerzel}</em></a>`).join('');
    const trennung=daten.length&&l.length ? '<h2 class="su-trenner">Release-Kalender</h2>' : '';
    liste.innerHTML=produkte+trennung+daten.map(terminTreffer).join('') ||
      '<p class="su-leer"><button type="button" class="textlink" id="su-neu">Suche zurücksetzen</button></p>';
    liste.scrollTop=0;
    $('#su-neu',liste)?.addEventListener('click',()=>{
      const feld=$('#su-eingabe');
      feld.value='';
      this.zeige('');
      feld.focus();
    });
    $$('#su-liste a').forEach((a) => a.addEventListener('click', () => {
      const d=DATEN.find(x=>'p-'+x.kurz===a.dataset.h);
      if(d&&d.karten&&wort.length>2&&!klar([d.name,d.voll,d.kuerzel,d.typ,d.lang].join(' ')).includes(wort))KARTENWORT=w;   // gesucht wurde eine Karte
      this.zu();
      const feld=KARTENWORT&&siteHash()===a.dataset.h&&$('#set-karten:not([hidden]) input');   // schon auf dieser Seite: gleich in der Liste suchen
      if(feld){feld.value=KARTENWORT;KARTENWORT='';feld.dispatchEvent(new Event('input'));setTimeout(()=>feld.closest('.set-karten').scrollIntoView({block:'start',behavior:ruhig?'instant':'smooth'}),80);}
    }));
  },
};
function suche() {
  const s = $('#suche'), e = $('#su-eingabe');
  s.addEventListener('cancel',ev=>{ev.preventDefault();SUCHE.zu();});
  e.addEventListener('input', () => SUCHE.zeige(e.value));
  e.addEventListener('keydown',ev=>{
    if(ev.key!=='Enter'||ev.isComposing)return;
    const ziel=$('#su-liste .su-treffer');
    if(ziel){ev.preventDefault();ziel.click();}
  });
  $$('[data-su-zu]', s).forEach((x) => x.addEventListener('click', () => SUCHE.zu()));
  s.addEventListener('keydown', (ev) => {
    if (ev.isComposing || (ev.key !== 'ArrowDown' && ev.key !== 'ArrowUp')) return;
    const l = $$('#su-liste .su-treffer'); if (!l.length) return;
    const i = l.indexOf(document.activeElement);
    ev.preventDefault();
    if (ev.key === 'ArrowDown') (l[i + 1] || l[l.length - 1]).focus(); else (i <= 0 ? e : l[i - 1]).focus();
  });
  addEventListener('keydown', (ev) => {
    const tippt = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if (!tippt && s.hidden && !html.classList.contains("gesperrt") && !$("dialog[open]") && (ev.key === '/' || ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k'))) { ev.preventDefault(); SUCHE.auf(); }
  });
}
const RELEASES = [{"datum": "2026-11-12", "name": "Magnificent Maestros", "welt": "tcg", "art": "Set", "info": "3 Packs mit je 5 Karten.", "bild": "bilder/tcg-magnificent-maestros.webp", "id": "mams", "ziel": "magnificent-maestros/", "foto": "mams", "kurz": "mams"}, {"datum": "2026-11-21", "name": "Revolution Booster", "welt": "ocg", "art": "Konzept-Pack", "jp": "方界・マリンセス・ゴーストリック", "id": "jp-rv02", "info": "15 Packs mit je 5 Karten. 69 Karten im Set.", "bild": "bilder/ocg-revolution-booster.png", "karten": 69}, {"datum": "2026-12", "ungefaehr": "Ende Dezember", "name": "Art Expansion Box: Mouser", "welt": "ocg", "art": "Box", "jp": "鉄獣式撃滅兵装“Mouser”", "id": "jp-cg2116", "info": "Nur bei Konami Style.", "bild": "bilder/ocg-art-expansion-box-mouser.webp"}, {"datum": "2026-12-03", "name": "Glorious Victors", "welt": "tcg", "art": "Booster", "info": "60 Karten im Set. 7 Karten je Pack.", "bild": "bilder/tcg-glorious-victors.webp", "id": "glvi", "karten": 60}, {"datum": "2026-12-05", "name": "The Chronicles Deck DX", "welt": "ocg", "art": "Structure Deck", "jp": "マギストス", "id": "jp-ch03", "info": "55 Karten je Deck.", "bild": "bilder/ocg-the-chronicles-deck-dx.png", "karten": 60}, {"datum": "2026-12-10", "name": "Structure Deck: Seto Kaiba", "welt": "tcg", "art": "Structure Deck", "info": "45 Karten je Deck.", "bild": "bilder/tcg-structure-deck-seto-kaiba.webp", "id": "sdks", "karten": 44}, {"datum": "2026-12-10", "name": "Structure Deck: Yugi Muto", "welt": "tcg", "art": "Structure Deck", "info": "45 Karten je Deck.", "bild": "bilder/tcg-structure-deck-yugi-muto.webp", "id": "sdmy", "karten": 45}, {"datum": "2026-12-19", "name": "Premium Pack 2027", "welt": "ocg", "art": "Konzept-Pack", "id": "jp-27pp", "info": "10 Packs mit je 4 Karten. 32 Karten im Set. Nur auf der Jump Festa und im Versandhandel.", "bild": "bilder/ocg-premium-pack-2027.png", "karten": 32}, {"datum": "2026-12-19", "name": "The Dark Side of Dimensions 10th Anniversary Movie Box", "welt": "ocg", "art": "Special Pack", "id": "jp-mvb1", "info": "10 Packs mit je 5 Karten. 56 Karten im Set.", "bild": "bilder/ocg-the-dark-side-of-dimensions-10th-anniversary-movie-box.png"}, {"datum": "2027-01-23", "name": "Pride and Soul", "welt": "ocg", "art": "Booster", "id": "jp-paso", "info": "30 Packs mit je 5 Karten. 80 Karten im Set.", "bild": "bilder/ocg-pride-and-soul.png", "karten": 48}, {"datum": "2027-01-28", "name": "Unsterblicher Phönix", "welt": "tcg", "art": "Booster", "bild": "bilder/tcg-unsterblicher-phoenix.webp", "id": "imph", "karten": 24, "foto": "imph", "voll": "Immortal Phoenix"}, {"datum": "2027-02-25", "name": "Structure Deck: HERO Force", "welt": "tcg", "art": "Structure Deck", "info": "55 Karten je Deck.", "bild": "bilder/tcg-structure-deck-hero-force.webp", "id": "sdhf", "karten": 25}, {"datum": "2027-02-27", "name": "Rarity Collection: Climax Scene Edition", "welt": "ocg", "art": "Special Pack", "id": "jp-rc05", "info": "15 Packs mit je 4 Karten. 80 Karten im Set.", "bild": "bilder/ocg-rarity-collection-climax-scene-edition.png", "karten": 14}, {"datum": "2027-03", "ungefaehr": "Ende März", "name": "Complete File", "welt": "ocg", "art": "Special Pack", "jp": "罪宝狩りの悪魔", "id": "jp-cg2156", "info": "Nur bei Konami Style.", "bild": "bilder/ocg-complete-file.png", "karten": 78}, {"datum": "2027-03-18", "name": "Maze of Machines", "welt": "tcg", "art": "Booster", "info": "153 Karten im Set. 7 Karten je Pack.", "bild": "bilder/tcg-maze-of-machines-display.webp", "id": "mzmc", "karten": 52}, {"datum": "2027-04-29", "name": "Pride and Soul", "welt": "tcg", "art": "Booster", "bild": "bilder/tcg-pride-and-soul.webp", "id": "paso"}];
let KALENDER_STAND = '22.12.2026';
const WELT = { tcg: 'TCG Europa', ocg: 'OCG Japan' };
const MONAT_KURZ = ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sep.', 'Okt.', 'Nov.', 'Dez.'];
const MONAT = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const TAG_KURZ = ['So.', 'Mo.', 'Di.', 'Mi.', 'Do.', 'Fr.', 'Sa.'];
// Adresse eines Releases: aus dem Namen, japanische mit dem Zusatz -japan (dieselbe Regel in abgleich/seiten.py)
const relWeg = (r) => r.name.toLowerCase().replace(/&amp;/g, '&').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + (r.welt === 'ocg' ? '-japan' : '');
const kennung = (r) => r.id || (r.welt + '-' + String(r.name).toLowerCase().replace(/[^a-z0-9]+/g, '-')).slice(0, 40);
function releases() {
  const heute = new Date(); heute.setHours(0, 0, 0, 0);
  const l = RELEASES.filter((r) => r.foto || r.bild).map((r) => {
    const tag = r.datum.length === 7 ? new Date(+r.datum.slice(0, 4), +r.datum.slice(5, 7), 0) : new Date(r.datum + 'T00:00');
    return { ...r, id: kennung(r), weg: relWeg(r), info: r.info || '', tag, n: Math.round((tag - heute) / 864e5) };
  }).sort((a, b) => a.tag - b.tag);
  const erste = l.find((r) => r.n >= 0);
  if(erste)l.forEach(r=>r.naechste=r.datum===erste.datum);
  return l;
}
let region='alle', zeigeArchiv=false;
function vollerTag(r){
  if(r.ungefaehr)return r.ungefaehr+' '+r.tag.getFullYear();
  return r.tag.toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'});
}
function ics(r) {
  const clean = t=>t.replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/([,;])/g,'\\$1');
  const next = new Date(r.datum+'T00:00:00Z');
  next.setUTCDate(next.getUTCDate()+1);
  const zeilen = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Kartenfriedhof//Releases//DE','BEGIN:VEVENT',
    'UID:'+r.id+'-'+r.datum+'@kartenfriedhof.de',
    'DTSTAMP:'+new Date().toISOString().slice(0,19).replace(/[-:]/g,'')+'Z',
    'DTSTART;VALUE=DATE:'+r.datum.replaceAll('-',''),
    'DTEND;VALUE=DATE:'+next.toISOString().slice(0,10).replaceAll('-',''),
    'SUMMARY:'+clean(r.name+' · '+WELT[r.welt]),'TRANSP:TRANSPARENT',
    'DESCRIPTION:'+clean(r.info||''),'END:VEVENT','END:VCALENDAR',''];
  return zeilen.map(z=>z.replace(/(.{35})(?=.)/gu,'$1\r\n ')).join('\r\n');
}
const relZiel=(r)=>r.kurz&&finde(r.kurz)?'p-'+r.kurz:'r-'+r.weg;
function relKarte(r, i = 0) {
  const wann = r.n<0?'Erschienen':r.ungefaehr?'Vorläufig':r.n===0?'Heute':r.n===1?'Morgen':`in ${r.n} Tagen`;
  const bild = r.foto?`<span class="relk-ware">${bildHtml({kurz:r.foto,foto:true})}</span>`
    : `<img class="relk-foto" src="${W}${r.bild}" alt="" loading="lazy" decoding="async">`;
  return `<article class="relk${r.n<0?' vorbei':''}${r.naechste?' naechste':''}" data-welt="${r.welt}" data-datum="${r.datum}" style="--i:${i}">
    <div class="relk-bild" aria-hidden="true"><span class="relk-licht"></span>
      <div class="relk-datum"><b>${r.ungefaehr?'Ende':r.tag.getDate()}</b><span>${r.ungefaehr?MONAT[r.tag.getMonth()]:TAG_KURZ[r.tag.getDay()]+' '+MONAT_KURZ[r.tag.getMonth()]}</span></div>
      <div class="relk-motiv" data-motiv="${r.id}">${bild}</div>
    </div>
    <div class="relk-text">
      <time class="termin-kurz" datetime="${r.datum}" aria-hidden="true">${vollerTag(r)}</time>
      <h3><a class="relk-auf" href="#${relZiel(r)}">${r.name}<span class="sr">, ${WELT[r.welt]}, ${vollerTag(r)}</span></a></h3>
      ${r.jp?`<span class="rel-jp" lang="ja">${r.jp}</span>`:''}
      ${r.motiv?`<small class="hinweis">Ankündigungsmotiv</small>`:''}
      <div class="relk-fuss"><span class="relk-welt w-${r.welt}">${WELT[r.welt]}</span><span class="relk-wann">${wann}</span></div>
    </div></article>`;
}
/* Eigene Seite je Release (21.12.2026, „damit die Leute mich finden“): kartenfriedhof.de/release/<name>/. Dieselbe Seite baut
   abgleich/seiten.py beim wöchentlichen Abgleich als fertigen Text für Suchmaschinen. Angaben nur von den offiziellen Seiten. */
function releaseSeite(v,r){
  const zahlen=[];
  if(r.n>1&&!r.ungefaehr)zahlen.push([r.n,'Tage bis zum Release']);
  for(const satz of (r.info||'').split('. ')){
    const m=/^(\d+) Packs mit je (\d+) Karten/.exec(satz), e=/^(\d+) (Karten [\wä ]+?)\.?$/.exec(satz);
    if(m)zahlen.push([m[1],'Packs'],[m[2],'Karten pro Pack']);
    else if(e)zahlen.push([e[1],e[2].replace('je Pack','pro Pack').replace('je Deck','im Deck')]);
  }
  const rest=(r.info||'').split('. ').filter(t=>/^Nur /.test(t)).join('. ');
  const bild=r.foto?`<span class="rel-gross" style="--f:var(--foto-${r.foto})" aria-hidden="true"></span>`:r.bild?`<img class="rel-gross" src="${W}${r.bild}" alt="${rein(r.name)}">`:'';
  const wann=r.n<0?'Erschienen am ':r.ungefaehr?'Vorläufig: ':r.n===0?'Erscheint heute, ':'Erscheint am ';
  const datei=r.n>=0&&!r.ungefaehr?`<a class="knopf primaer" download="${r.weg}.ics" href="data:text/calendar;charset=utf-8,${encodeURIComponent(ics(r))}">Im Kalender speichern</a>`:'';
  const andere=releases().filter(x=>x.weg!==r.weg&&x.n>=0).sort((a,b)=>(a.welt!==r.welt)-(b.welt!==r.welt)||a.n-b.n).slice(0,4).sort((a,b)=>a.n-b.n);
  v.innerHTML=`<div class="innen produktseite release">
    <a class="listenlink" href="#kalender">Ganzer Kalender</a>
    <ol class="krumen"><li><a href="#oben">Start</a></li><li><a href="#kalender">Release-Kalender</a></li><li aria-current="page">${r.name}</li></ol>
    <div class="artikel">
      <div class="galerie"><div class="nische-rahmen"><div class="nische"><span class="wand"></span><span class="glut"></span><span class="kegel"></span><span class="boden-schatten"></span>${bild}</div></div></div>
      <div class="kauf">
        <h1 class="kauf-name${r.name.length>26?' lang':''}">${r.name}</h1>
        <p class="kauf-unter">${[r.art,WELT[r.welt],/^[a-z0-9]{3,5}$/.test(r.id)?r.id.toUpperCase():''].filter(Boolean).join(' · ')}${r.jp?`<br><span lang="ja">${r.jp}</span>`:''}</p>
        <p class="rel-termin">${wann}<time datetime="${r.datum}">${vollerTag(r)}</time></p>
        ${zahlen.length?`<div class="kauf-kurz"><div class="drin-zahlen">${zahlen.slice(0,4).map(([z,t])=>`<div><b>${z}</b><span>${t}</span></div>`).join('')}</div>${rest?`<p class="produkt-text anmerkung">${rest}</p>`:''}</div>`:rest?`<p class="kauf-kurz produkt-text anmerkung">${rest}</p>`:''}
        <div class="kauf-zeile">${r.kurz&&finde(r.kurz)?`<a class="knopf primaer" href="#p-${r.kurz}">Zum Produkt</a>`:datei||`<a class="knopf primaer" href="#kalender">Zum Release-Kalender</a>`}</div>
      </div>
    </div>
    ${r.karten?kartenFeld():''}
    ${andere.length?`<section class="mehr-aus trenn" aria-labelledby="mehr-titel"><div class="kopfzeile"><h2 class="marke-titel" id="mehr-titel">Weitere <span class="hohl">Releases</span></h2><a class="textlink" href="#kalender">Ganzer Kalender</a></div>
      <div class="relk-raster rel-weitere">${andere.map((x,i)=>relKarte(x,i)).join('')}</div></section>`:''}
  </div>`;
  if(r.karten)kartenListe(v,'r-'+r.weg,{zustand:VERLAUF.at(-1),release:true,kommt:r.n>=0,deck:/deck/i.test(r.art)});
  document.title=`${r.name}${r.welt==='ocg'?' (Japan)':''}: Release${r.karten?', Kartenliste':''} | Kartenfriedhof`;
}
function kalender() {
  const feld = $('#kalender-start');
  const kommend = releases().filter((r) => r.n >= 0);
  const l = kommend.slice(0,3);
  if (!feld || !l.length) return;
  $('#kal-vorschau').innerHTML = l.map((r, i) => relKarte(r, i)).join('');
  feld.hidden = false;
}
function kalenderSeite(v) {
  const l = releases(), vorbeiZahl = l.filter((r) => r.n < 0).length;
  const monate = [];
  for (const r of l) {
    const k = r.tag.getFullYear() + '-' + r.tag.getMonth();
    let m = monate.find((x) => x.k === k);
    if (!m) { m = { k, jahr: r.tag.getFullYear(), monat: r.tag.getMonth(), l: [] }; monate.push(m); }
    m.l.push(r);
  }
  const heute = new Date(), jetzt = heute.getFullYear() + '-' + heute.getMonth();
  v.innerHTML = `${seitenband()}<div class="innen">
    <ol class="krumen"><li><a href="#oben">Start</a></li><li aria-current="page">Release-Kalender</li></ol>
    <div class="seitenkopf"><h1 class="marke-titel">Release-<span class="hohl">Kalender</span></h1><p class="anzahl">Stand ${KALENDER_STAND}</p></div>
    <div class="werkzeug kal-werkzeug">
      <div class="chips" role="group" aria-label="Nach Region filtern" id="kal-filter"><button type="button" data-welt="alle" aria-pressed="true">Alle</button><button type="button" data-welt="tcg" aria-pressed="false">TCG Europa</button><button type="button" data-welt="ocg" aria-pressed="false">OCG Japan</button></div>
      <div class="chips kal-monate" role="group" aria-label="Zum Monat springen">${monate.map((m) => `<button type="button" data-monat="${m.k}" aria-controls="m-${m.k}" aria-label="${MONAT[m.monat]} ${m.jahr}"${m.l.every((r) => r.n < 0) ? ' data-vorbei' : ''}>${MONAT_KURZ[m.monat]} ${String(m.jahr).slice(2)}</button>`).join('')}</div>
      ${vorbeiZahl ? `<button class="kal-alt" id="kal-alt" type="button" aria-pressed="false">Erschienene zeigen (${vorbeiZahl})</button>` : ''}
    </div>
    <span class="sr" id="kal-status" role="status"></span>
    <div class="kal-seite" id="kal-seite" data-filter="alle">${monate.map((m) => `<section class="monat${m.l.every((r) => r.n < 0) ? ' ganz-vorbei' : ''}${m.k === jetzt ? ' jetzt' : ''}" id="m-${m.k}" aria-label="${MONAT[m.monat]} ${m.jahr}">
      <h2 class="monat-titel">${MONAT[m.monat]} <span class="hohl">${m.jahr}</span></h2>
      <div class="relk-raster">${m.l.map((r, i) => relKarte(r, i)).join('')}</div></section>`).join('')}</div></div>`;
  const seite = $('#kal-seite', v), alt = $('#kal-alt', v);
  const leiste=$('.kal-werkzeug',v);
  function zurUebersicht(){
    const kopf=$('#kopf').getBoundingClientRect().bottom;
    if(leiste.getBoundingClientRect().top<=kopf+1 && seite.getBoundingClientRect().top<leiste.getBoundingClientRect().bottom-1){
      leiste.style.position='static';
      leiste.scrollIntoView({block:'start',behavior:'instant'});
      leiste.style.position='';
    }
  }
  function setzen(){
    const aktiv=l.filter(r=>region==='alle'||region===r.welt);
    const altZahl=aktiv.filter(r=>r.n<0).length;
    const nurAlt=altZahl===aktiv.length;
    const zeigen=zeigeArchiv||nurAlt;
    seite.classList.toggle('alt',zeigen);
    seite.dataset.filter=region;
    const naechster=aktiv.find(r=>r.n>=0)?.datum;
    $$('.relk',seite).forEach(k=>{
      k.classList.toggle('naechste', k.dataset.datum===naechster && (region==='alle' || region===k.dataset.welt));
    });
    const sichtbar=aktiv.filter(r=>zeigen||r.n>=0);
    $('#kal-status',v).textContent=(region==='alle'?'Alle Regionen':WELT[region])+' · '+sichtbar.length+(sichtbar.length===1?' Termin':' Termine');
    $$('#kal-filter button',v).forEach(b=>b.setAttribute('aria-pressed', region===b.dataset.welt));
    if(alt){
      alt.hidden=!altZahl||nurAlt;
      alt.textContent=zeigen ? 'Erschienene ausblenden' : `Erschienene zeigen (${altZahl})`;
      alt.setAttribute('aria-pressed',zeigen);
    }
    monate.forEach(m=>{
      const monat=$('#m-'+m.k,v), btn=$('[data-monat="'+m.k+'"]',v);
      btn.hidden=monat.hidden=!m.l.some(r=>aktiv.includes(r)&&(r.n>=0||zeigen));
    });
  }
  alt?.addEventListener('click',()=>{zurUebersicht();zeigeArchiv=!zeigeArchiv;setzen();});
  $$('#kal-filter button',v).forEach(b=>b.addEventListener('click',()=>{if(region!==b.dataset.welt){zurUebersicht();region=b.dataset.welt;setzen();}}));
  setzen();
  $$('.kal-monate button',v).forEach(b=>b.addEventListener('click',()=>{
    const z=$('#m-'+b.dataset.monat,v);
    if(z.hidden)return;
    const platz=getComputedStyle(leiste).position==='sticky' ? leiste.getBoundingClientRect().height : 0;
    z.style.scrollMarginTop=platz+'px';
    z.scrollIntoView({behavior:ruhig?'instant':'smooth',block:'start'});
    const titel=$('.monat-titel',z);
    titel.tabIndex=-1;
    titel.focus({preventScroll:true});
  }));
  document.title = TITEL.kalender;
}
/* Wöchentlicher Abgleich (abgleich/kalender.py als GitHub Action): kalender.json neben der Seite ersetzt den eingebauten Kalender.
   Nur auf der echten Seite (http/https), Texte werden entschärft, Bilder nur aus dem eigenen Ordner bilder/. */
const KALENDER_DATEI = W + 'kalender.json';
function kalenderNeu() {
  if (!KALENDER_DATEI || !/^https?:$/.test(location.protocol)) return;
  const rein = (t) => String(t ?? '').replace(/[<>&"]/g, (z) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[z]).slice(0, 200);
  fetch(KALENDER_DATEI, { cache: 'no-cache' }).then((r) => r.ok ? r.json() : null).then((j) => {
    if (!j || !Array.isArray(j.releases)) return;
    const l = j.releases.filter((r) => r && /^\d{4}-\d{2}(-\d{2})?$/.test(r.datum) && r.name && (r.welt === 'tcg' || r.welt === 'ocg')).slice(0, 80)
      .map((r) => { const o = {}; for (const k of ['datum', 'name', 'welt', 'art', 'info', 'jp', 'kurz', 'voll', 'bild', 'id', 'ungefaehr', 'karten']) if (r[k] != null) o[k] = rein(r[k]); return o; })
      .map((o) => { if (o.bild && !/^bilder\/[\w-]+\.(webp|jpg|png)$/.test(o.bild)) delete o.bild; if (o.id && !/^[\w-]+$/.test(o.id)) delete o.id; return o; });
    if (l.length < 3) return;
    // Was der eingebaute Kalender mehr weiß (eigenes Foto, Link zur eigenen Ware), bleibt erhalten
    const norm = (t) => String(t || '').toLowerCase().replace(/\s*\(.*\)\s*/g, '').replace(/[^a-z0-9äöüß]+/g, ' ').trim();
    for (const o of l) {
      const alt = RELEASES.find((r) => r.welt === o.welt && (norm(r.name) === norm(o.name) || (r.id && r.id === o.id)));
      if (alt) for (const k of ['jp', 'kurz', 'voll', 'foto', 'info']) if (!o[k] && alt[k]) o[k] = alt[k];
      if (!o.kurz) { const w = DATEN.find((d) => [d.name, d.voll].some((n) => n && norm(n) === norm(o.name))); if (w && o.welt === 'tcg') o.kurz = w.kurz; }
    }
    RELEASES.splice(0, RELEASES.length, ...l);
    if (/^\d{2}\.\d{2}\.\d{4}$/.test(j.stand || '')) KALENDER_STAND = j.stand;
    $('#kalender-start').hidden = true;
    kalender();
    if (siteHash() === 'kalender') kalenderSeite($('#ansicht'));
    else if (siteHash().startsWith('r-')) dispatchEvent(new Event('kalender-da'));
  }).catch(() => {});
}
let standTag=new Date().toDateString();
function tageswechsel(){
  const tag=new Date().toDateString();
  if(document.hidden||standTag===tag)return;
  standTag=tag;
  $('#kalender-start').hidden=true;
  kalender();
  if(siteHash()==='kalender')kalenderSeite($('#ansicht'));
}
document.addEventListener('visibilitychange',tageswechsel);
setInterval(tageswechsel,60000);
const SELTENHEITEN = [['Secret Rare', 'secret'], ['Ultra Rare', 'ultra'], ['Super Rare', 'super'], ['Common', 'common'], ['Starlight Rare', 'starlight'], ['Ghost Rare', 'ghost'], ["Collector's Rare", 'collector'], ['Extended Art', 'extended'], ['Grand Master Rare', 'gmr'], ['Prismatic Secret Rare', 'secret']];
function drinHtml(d) {
  const [booster,je,extra]=d.packung||[0,0,0];
  const zahlen=extra
    ? [[booster,`Booster mit je ${je} Karten`],[extra,'Secret Rares in Zellophan']]
    : [[booster,'Booster'],[je,'Karten pro Booster']];
  zahlen.push([booster*je+extra,'Karten insgesamt']);
  const zahlenHtml=`<div class="drin-zahlen">${zahlen.map(([zahl,titel])=>`<div><b>${zahl}</b><span>${titel}</span></div>`).join('')}</div>`;
  const teile=(d.verteilung||[]).map(([n,typ])=>({n,name:typ+'s',farbe:seltenheitZu(typ)?.[1]||'common'}));
  const balken=teile.length?`<div class="sa-balken" aria-hidden="true">${teile.map(t=>`<span class="sa sa-${t.farbe}" style="flex:${t.n}"></span>`).join('')}</div>
    <ul class="sa-legende" aria-label="Seltenheiten im gesamten Set">${teile.map(t=>`<li><i class="sa sa-${t.farbe}" aria-hidden="true"></i><b>${t.n}</b> ${t.name}</li>`).join('')}</ul>`:'';
  const notiz=d.zusatz?`<p class="produkt-text anmerkung">${d.zusatz}</p>`:'';
  const umfang=d.set_umfang;
  const html=`<h2 class="sr">Inhalt pro ${d.typ}</h2>${zahlenHtml}${notiz}
    ${umfang ? `<h2 class="klein-titel setumfang">${umfang} verschiedene Karten im Set</h2>` : ''}
    ${d.text ? `<p class="produkt-text">${d.text}</p>` : ''}${balken}${seltenHtml(d.varianten||[])}`;
  // Für die Artikelseite getrennt: was in der Packung ist (über dem Knopf) und was zum Set gehört (Reiter „Set“)
  const kurz=`<h2 class="sr">Inhalt pro ${d.typ}</h2>${zahlenHtml}${notiz}`;
  const set=`${umfang ? `<h2 class="klein-titel setumfang">${umfang} verschiedene Karten im Set</h2>` : ''}
    ${d.text ? `<p class="produkt-text">${d.text}</p>` : ''}${balken}${seltenHtml(d.varianten||[])}`;
  return {html,umfang,zahlenHtml,balken,kurz,set};
}

const MONDSCHATTEN='';
// Die Kerzen der Originalkulisse liegen auf der vorderen Kante des Steins.
const WACHS = {
  quer:[
    [1180,937,28,86,1194,950],[1209,963,22,65,1219,976],[1160,978,18,53,1169,993],
    [1634,969,23,70,1646,984],[1605,989,18,53,1614,1004]
  ],
  hoch:[
    [327,1362,25,81,339,1374],[353,1386,21,59,363,1399],[307,1400,18,51,316,1414],
    [752,1392,22,65,764,1406],[725,1411,17,49,733,1425]
  ]
};
function vorderlicht(n, a, ox, oy, sk) {
  const feld=$('.wachs',n), hoch=a===KULISSE.hoch;
  if(!feld)return;
  const gruppe=WACHS[hoch?'hoch':'quer'];
  feld.style.setProperty('--szene',hoch?'var(--hochformat)':'var(--panorama)');
  feld.style.setProperty('--szene-b',a.bild[0]*sk+'px');
  feld.style.setProperty('--szene-h',a.bild[1]*sk+'px');
  feld.innerHTML=gruppe.map(([x,y,w,h,fx,fy],i)=>{
    const sw=w*sk, sh=h*sk, cx=(fx-x)*sk, cy=(fy-y)*sk;
    const oben=(fy-y+6)*sk;
    const pfad=`polygon(0 ${oben+1}px, ${cx-2*sk}px ${oben-1}px,${cx-4*sk}px ${cy+sk}px,${cx-2*sk}px ${cy-6*sk}px,${cx+sk}px 0,${cx+4*sk}px ${cy-2*sk}px,${cx+2*sk}px ${oben-1}px,100% ${oben+sk}px,99% 96%,70% 100%,14% 99%,0 95%)`;
    return `<span style="left:${ox+x*sk}px;top:${oy+y*sk}px;width:${sw}px;height:${sh}px;--bx:${-x*sk}px;--by:${-y*sk}px;--kontur:${pfad};--kern:${cy}px;--phase:${-i*.83}s"></span>`;
  }).join('');
}
function buehnenMass(W,H,breite,kopf,oberkante,kompakt=false) {
  // Gut sichtbare Titelzeile auch in kurzen Querformaten.
  const luft=Math.max(16, Math.min(H*.03,36));
  const titelraum=kompakt?Math.min(101,Math.max(40,H*.18)):Math.min(klemm(W*.14,75,144),Math.max(52,H*.18));
  const maxBreite=Math.max(184,(oberkante-kopf-luft-titelraum-6)/.60);
  return Math.min(breite*.905,W*.88,maxBreite,kompakt?437:624);
}

function glimmen() {
  const a = $('.auferstehung');
  if (!a || ruhig) return;
  let s = '';
  for (let i = 0; i < 10; i++) s += `<i style="--l:${(22 + Math.random() * 56).toFixed(0)}%;--x:${(Math.random() * 60 - 30).toFixed(0)}px;--t:${(5 + Math.random() * 5).toFixed(1)}s;--d:${(-Math.random() * 10).toFixed(1)}s;--g:${(2 + Math.random() * 2.5).toFixed(1)}px"></i>`;
  a.insertAdjacentHTML('beforeend', `<div class="glimmen" aria-hidden="true">${s}</div>`);
}
function kulisse() {
  const n = $('.nacht'); if (!KULISSE || !n || !n.classList.contains('kulisse-an')) return;
  const img = $('.kulisse img', n), kerzen = $('.kerzen', n);
  const setze = () => {
    const a = KULISSE[matchMedia('(max-aspect-ratio: 4/5)').matches ? 'hoch' : 'quer']; if (!a) return;
    const V = HELD_V[html.dataset.held || HELD] || HELD_V['1'];
    n.style.setProperty('--k-awf', V.aw);
    n.dataset.held = Object.keys(HELD_V).find((k) => HELD_V[k] === V);
    const W = n.clientWidth, Hh = n.clientHeight;
    if (!W || !Hh) return;
    const cs = getComputedStyle(n), kompakt = cs.getPropertyValue('--kompakt').trim() === '1';
    const kurz = cs.getPropertyValue('--kurz').trim() === '1' && a === KULISSE.hoch;
    const bildbreite=img?.offsetWidth || W;
    // Hv: so hoch wäre das Startbild, wenn unten nichts abgeschnitten wäre. Am Handy (kurz) ragt das Bild um --k-unten unter den Rand,
    // damit der leere Nebel unter dem Sarg wegfällt und nicht der Himmel; gerechnet wird die Szene wie in einem Startbild der Höhe Hv.
    let Hv = Hh, basis, zoom, unten = 0;
    const mass = () => {
      basis = Math.max(bildbreite / a.bild[0], Hv / a.bild[1]);
      // Die seitlichen Packungen bleiben auch in kurzen Fenstern mindestens 44 px breit.
      const minZoom = 184 / (basis * a.bild[0] * (a.sarg.rechts-a.sarg.links) * .905);
      zoom = Math.min(V.zoom, Math.max(1.06,minZoom,Hv/(kompakt?328:469)));
      // Am Desktop richtet sich die Größe der Szene nach der Höhe des Startbilds: 700 px hoch zeigt sie in Maßstab 0,775 (so wie in seinem
      // hohen Fenster), flacher entsprechend kleiner, nie kleiner als nötig, um die Breite zu füllen (18.12.2026, „zu nah“).
      if (kompakt) zoom = Math.max(1, minZoom, Math.min(zoom, Hv / 903 / basis));
    };
    mass();
    if (kurz) for (let i = 0; i < 4; i++) {
      unten = Math.max(0, a.bild[1] * basis * zoom * (1 - a.sarg.unten) - 22);   // unter dem Sockel des Sargs bleiben 22 px Boden
      Hv = Hh + unten; mass();
    }
    n.style.setProperty('--k-unten', unten.toFixed(1) + 'px');
    const sk = basis * zoom;
    n.style.setProperty('--k-zoom',zoom);
    const dw = a.bild[0] * sk, dh = a.bild[1] * sk, ox = (W - dw) / 2, oy = Hv - dh, P = (u, v) => [ox + dw * u, oy + dh * v];
    const m = P(a.mond[0], a.mond[1]), cx = P((a.sarg.links + a.sarg.rechts) / 2, 0)[0];
    const kopf = ($('.kopf') || { offsetHeight: 64 }).offsetHeight, mw = ($('.mond', n) || { offsetWidth: 80 }).offsetWidth;
    m[0] = Math.min(Math.max(m[0], mw / 2 + 16), W - mw / 2 - 16);
    m[1] = Math.max(m[1], kopf + mw / 2 + 14);
    const werte = { '--k-x': cx, '--k-deckel': oy + dh * (a.sarg.oben + .012), '--k-b': dw * (a.sarg.rechts - a.sarg.links), '--k-mx': m[0], '--k-my': m[1] };
    for (const k in werte) n.style.setProperty(k, werte[k].toFixed(1) + 'px');
    const maxY=oy+dh*(a.flaeche[0]+a.flaeche[1])/2;
    n.style.setProperty('--gruppe',buehnenMass(W,Hv,werte['--k-b'],kopf,maxY,kompakt).toFixed(2)+'px');
    vorderlicht(n,a,ox,oy,sk);

    requestAnimationFrame(() => {
      const auf = $('.auferstehung', n), gs = $$('.geist.echt', n); if (!auf || !gs.length || !W || !Hh) return;
      const y0 = (e) => { let y = 0; while (e && e !== n) { y += e.offsetTop; e = e.offsetParent; } return y; };
      const gr = $('.geister', n), f = a.flaeche;
      if (gr && f) {
        const unten = y0(gr) + gr.offsetHeight, tiefe = (f[1] - f[0]) * dh;
        gs.forEach((g) => {
          const r = Math.abs(parseFloat(getComputedStyle(g).getPropertyValue('--r')) || 0) * Math.PI / 180, w = g.offsetWidth, h = g.offsetHeight;
          const ziel = oy + dh * f[0] + tiefe * (V.reihe ? (g.classList.contains("zentrum") ? .5 : .41) : g.classList.contains('zentrum') ? .42 : .72) - V.hub * dw * (a.sarg.rechts - a.sarg.links);
          const ecke = h / 2 * (Math.cos(r) - 1) + w / 2 * Math.sin(r);
          g.style.bottom = (unten - ziel + ecke).toFixed(1) + 'px';
        });
        n.style.setProperty('--k-hub', (V.hub * dw * (a.sarg.rechts - a.sarg.links)).toFixed(1) + 'px');
      }
      const oben = Math.min(...gs.map((g) => {
        const r = Math.abs(parseFloat(getComputedStyle(g).getPropertyValue('--r')) || 0) * Math.PI / 180, w = g.offsetWidth, h = g.offsetHeight;
        return y0(g) + h / 2 - (h / 2 * Math.cos(r) + w / 2 * Math.sin(r)) - 14;
      })), luft = Math.min(36, Math.max(18, Hh * .03));
      const platz = oben - luft - (kopf + 18), logoB = Math.min(kompakt ? 434 * Math.min(1, Hh / 700) : 620, W - 32, platz * 4.4);
      n.style.setProperty('--k-logo-b', Math.max(160, logoB).toFixed(1) + 'px');
      const lh = ($('.logo-rahmen', n) || { offsetHeight: 100 }).offsetHeight, mitte = kopf + (oben - kopf) * .47;
      const unterkante = Math.min(oben - luft, Math.max(mitte + lh / 2, kopf + 18 + lh));
      n.style.setProperty('--k-logo', (Hh - unterkante).toFixed(1) + 'px');
      dispatchEvent(new Event('kulisse-gesetzt'));
    });
    if (kerzen) kerzen.innerHTML = a.flammen.slice(5).map(([u, v], i) => { const [x, y] = P(u, v);
      return `<i style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;--g:${(dw * .045).toFixed(1)}px;--d:${(-i * .73).toFixed(2)}s"></i>`; }).join('');
  };
  let aenderung, mass = '';
  const neuMessen=()=>{
    if(aenderung || n.closest('[hidden]'))return;
    aenderung=requestAnimationFrame(()=>{
      aenderung=0;
      // Nur wenn sich das Startbild selbst ändert: Am Handy blendet die Adressleiste beim Scrollen ein und aus und meldet jedes Mal
      // eine neue Fenstergröße, das Startbild (svh) bleibt gleich. Vorher wurde die Szene dabei jedes Mal neu gesetzt (18.12.2026, Stocken).
      const m = n.clientWidth + 'x' + n.clientHeight + (matchMedia('(max-aspect-ratio: 4/5)').matches ? 'h' : 'q');
      if (m === mass) return; mass = m; setze();
    });
  };
  setze(); mass = n.clientWidth + 'x' + n.clientHeight + (matchMedia('(max-aspect-ratio: 4/5)').matches ? 'h' : 'q'); addEventListener('resize', neuMessen, { passive:true });
  if (img && !img.complete) img.addEventListener('load', setze, { once: true });
  addEventListener('held', setze);
}
const HELD_V = { '1': { zoom: 1.28, aw: .96, hub: 0 }, '2': { zoom: 1.28, aw: 1, hub: 0, reihe: true }, '3': { zoom: 1.28, aw: .98, hub: .05 }, '4': { zoom: 1, aw: 1.14, hub: .07 } };
let FOTOS_BEREIT = Promise.resolve(), BEREIT = Promise.resolve(), auftaktEnde = null;
function zeigen() {
  if (!html.classList.contains('laedt')) return;
  html.classList.remove('laedt');
  if (!ruhig) { html.classList.add('nacht-ein'); setTimeout(() => html.classList.remove('nacht-ein'), 900); }
}
function vorladen() {
  const cs = getComputedStyle(html), warten = [];
  ['mamo','cori','mams'].forEach((k) => {
    const m = /^url\(["']?(.*?)["']?\)$/.exec(cs.getPropertyValue('--foto-' + k).trim());
    if (m) { const i = new Image(); i.src = m[1]; if (i.decode) warten.push(i.decode().catch(() => {})); }
  });
  const k = $('.kulisse img'); if (k && k.decode) warten.push(k.decode().catch(() => {}));
  FOTOS_BEREIT = Promise.all(warten);
  BEREIT = Promise.race([FOTOS_BEREIT, new Promise((r) => setTimeout(r, 3500))]).then(() => new Promise((r) => requestAnimationFrame(() => r())));
  BEREIT.then(zeigen);
  addEventListener('scroll', zeigen, { once: true, passive: true });   // wer schon scrollt, bekommt sofort, was da ist
}
// Rauschen: 1 feines Filmkorn (seine Wahl 18.12.2026, 19:29), 2 kräftiger, 3 aus. Umschalter ist raus, die Fassungen bleiben als Einstellung.
function rauschen() {
  const setzen = (v) => {
    ['1', '2', '3'].forEach((x) => html.classList.toggle('rk' + x, x === v));
    $$('#rk-probe button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.n === v)));
  };
  setzen(['1', '2', '3'].includes(RAUSCHEN) ? RAUSCHEN : '1');
  $$('#rk-probe button').forEach((b) => b.addEventListener('click', () => setzen(b.dataset.n)));
}
/* Am Handy steht die Höhe des Startbilds fest, sobald die Seite da ist (18.12.2026, 20:46, er: das Stocken gibt es nur im Browser
   „Aloha“, nicht in Safari). Manche Browser am iPhone machen beim Scrollen ihre Leisten kleiner, indem sie das ganze Fenster verändern;
   dann ändert sich auch svh, das Startbild wurde bei jedem Ein- und Ausblenden neu gesetzt und stockte. Neu nur, wenn sich die Breite
   ändert (Drehen). */
function heldFest() {
  const n = $('.nacht'); if (!n || !GROB) return;
  let breite = 0;
  const setzen = () => {
    if (innerWidth === breite) return;
    breite = innerWidth;
    n.style.height = n.style.minHeight = n.style.maxHeight = '';
    const h = n.getBoundingClientRect().height;
    if (h) { n.style.height = h.toFixed(1) + 'px'; n.style.minHeight = '0'; n.style.maxHeight = 'none'; }
  };
  setzen(); addEventListener('resize', setzen, { passive: true });
}
for (const f of [heldFest, rauschen, kulisse, vorladen, nebel, tiefe, logoTiere, glimmen, nischen, arten, kalender, gruft, kopf, suche, ansicht, kalenderNeu]) { try { f(); } catch (e) { console.error(f.name, e); } }
(function bild(ms) { for (const f of laeufer) { try { if (!f(ms)) laeufer.delete(f); } catch (e) { laeufer.delete(f); console.error(e); } } if(!ruhig && laeufer.size)requestAnimationFrame(bild); })(performance.now());
})();

