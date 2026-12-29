"use strict";
// Programme de lecture de la Bible (d’après la brochure « Lecture de la Bible – Programme »).
// s = [livre (0 à 65), premier chapitre, dernier chapitre, libellé facultatif] ; m = R (losange rouge), B (rond bleu).
const BIBLE_LIVRES=[["Genèse", "Gen%C3%A8se", 50], ["Exode", "exode", 40], ["Lévitique", "L%C3%A9vitique", 27], ["Nombres", "nombres", 36], ["Deutéronome", "Deut%C3%A9ronome", 34], ["Josué", "Josu%C3%A9", 24], ["Juges", "juges", 21], ["Ruth", "ruth", 4], ["1 Samuel", "1-samuel", 31], ["2 Samuel", "2-samuel", 24], ["1 Rois", "1-rois", 22], ["2 Rois", "2-rois", 25], ["1 Chroniques", "1-chroniques", 29], ["2 Chroniques", "2-chroniques", 36], ["Esdras", "esdras", 10], ["Néhémie", "N%C3%A9h%C3%A9mie", 13], ["Esther", "esther", 10], ["Job", "job", 42], ["Psaumes", "psaumes", 150], ["Proverbes", "proverbes", 31], ["Ecclésiaste", "Eccl%C3%A9siaste", 12], ["Chant de Salomon", "chant-de-salomon", 8], ["Isaïe", "Isa%C3%AFe", 66], ["Jérémie", "J%C3%A9r%C3%A9mie", 52], ["Lamentations", "lamentations", 5], ["Ézéchiel", "%C3%89z%C3%A9chiel", 48], ["Daniel", "daniel", 12], ["Osée", "Os%C3%A9e", 14], ["Joël", "Jo%C3%ABl", 3], ["Amos", "amos", 9], ["Abdias", "abdias", 1], ["Jonas", "jonas", 4], ["Michée", "Mich%C3%A9e", 7], ["Nahum", "nahum", 3], ["Habacuc", "habacuc", 3], ["Sophonie", "sophonie", 3], ["Aggée", "Agg%C3%A9e", 2], ["Zacharie", "zacharie", 14], ["Malachie", "malachie", 4], ["Matthieu", "matthieu", 28], ["Marc", "marc", 16], ["Luc", "luc", 24], ["Jean", "jean", 21], ["Actes", "actes", 28], ["Romains", "romains", 16], ["1 Corinthiens", "1-corinthiens", 16], ["2 Corinthiens", "2-corinthiens", 13], ["Galates", "galates", 6], ["Éphésiens", "%C3%89ph%C3%A9siens", 6], ["Philippiens", "philippiens", 4], ["Colossiens", "colossiens", 4], ["1 Thessaloniciens", "1-thessaloniciens", 5], ["2 Thessaloniciens", "2-thessaloniciens", 3], ["1 Timothée", "1-Timoth%C3%A9e", 6], ["2 Timothée", "2-Timoth%C3%A9e", 4], ["Tite", "tite", 3], ["Philémon", "Phil%C3%A9mon", 1], ["Hébreux", "H%C3%A9breux", 13], ["Jacques", "jacques", 5], ["1 Pierre", "1-pierre", 5], ["2 Pierre", "2-pierre", 3], ["1 Jean", "1-jean", 5], ["2 Jean", "2-jean", 1], ["3 Jean", "3-jean", 1], ["Jude", "jude", 1], ["Révélation", "R%C3%A9v%C3%A9lation", 22]];
const BIBLE_LECTURES=[{"s":[[0,1,3,"1-3"]],"m":""},{"s":[[0,4,7,"4-7"]],"m":""},{"s":[[0,8,11,"8-11"]],"m":""},{"s":[[0,12,15,"12-15"]],"m":"R"},{"s":[[0,16,18,"16-18"]],"m":"R"},{"s":[[0,19,22,"19-22"]],"m":"R"},{"s":[[0,23,24,"23-24"]],"m":"R"},{"s":[[0,25,27,"25-27"]],"m":"R"},{"s":[[0,28,30,"28-30"]],"m":"R"},{"s":[[0,31,32,"31-32"]],"m":"R"},{"s":[[0,33,34,"33-34"]],"m":"R"},{"s":[[0,35,37,"35-37"]],"m":"R"},{"s":[[0,38,40,"38-40"]],"m":"R"},{"s":[[0,41,42,"41-42"]],"m":"R"},{"s":[[0,43,45,"43-45"]],"m":"R"},{"s":[[0,46,48,"46-48"]],"m":"R"},{"s":[[0,49,50,"49-50"]],"m":"R"},{"s":[[1,1,4,"1-4"]],"m":"R"},{"s":[[1,5,7,"5-7"]],"m":"R"},{"s":[[1,8,10,"8-10"]],"m":"R"},{"s":[[1,11,13,"11-13"]],"m":"R"},{"s":[[1,14,15,"14-15"]],"m":"R"},{"s":[[1,16,18,"16-18"]],"m":"R"},{"s":[[1,19,21,"19-21"]],"m":"R"},{"s":[[1,22,25,"22-25"]],"m":""},{"s":[[1,26,28,"26-28"]],"m":""},{"s":[[1,29,30,"29-30"]],"m":""},{"s":[[1,31,33,"31-33"]],"m":"R"},{"s":[[1,34,35,"34-35"]],"m":"R"},{"s":[[1,36,38,"36-38"]],"m":""},{"s":[[1,39,40,"39-40"]],"m":""},{"s":[[2,1,4,"1-4"]],"m":""},{"s":[[2,5,7,"5-7"]],"m":""},{"s":[[2,8,10,"8-10"]],"m":""},{"s":[[2,11,13,"11-13"]],"m":""},{"s":[[2,14,15,"14-15"]],"m":""},{"s":[[2,16,18,"16-18"]],"m":""},{"s":[[2,19,21,"19-21"]],"m":""},{"s":[[2,22,23,"22-23"]],"m":""},{"s":[[2,24,25,"24-25"]],"m":""},{"s":[[2,26,27,"26-27"]],"m":""},{"s":[[3,1,3,"1-3"]],"m":""},{"s":[[3,4,6,"4-6"]],"m":""},{"s":[[3,7,9,"7-9"]],"m":""},{"s":[[3,10,12,"10-12"]],"m":"R"},{"s":[[3,13,15,"13-15"]],"m":"R"},{"s":[[3,16,18,"16-18"]],"m":"R"},{"s":[[3,19,21,"19-21"]],"m":"R"},{"s":[[3,22,24,"22-24"]],"m":"R"},{"s":[[3,25,27,"25-27"]],"m":"R"},{"s":[[3,28,30,"28-30"]],"m":""},{"s":[[3,31,32,"31-32"]],"m":"R"},{"s":[[3,33,36,"33-36"]],"m":"R"},{"s":[[4,1,2,"1-2"]],"m":""},{"s":[[4,3,4,"3-4"]],"m":"R"},{"s":[[4,5,7,"5-7"]],"m":""},{"s":[[4,8,10,"8-10"]],"m":""},{"s":[[4,11,13,"11-13"]],"m":""},{"s":[[4,14,16,"14-16"]],"m":""},{"s":[[4,17,19,"17-19"]],"m":""},{"s":[[4,20,22,"20-22"]],"m":""},{"s":[[4,23,26,"23-26"]],"m":""},{"s":[[4,27,28,"27-28"]],"m":""},{"s":[[4,29,31,"29-31"]],"m":"R"},{"s":[[4,32,32,"32"]],"m":"R"},{"s":[[4,33,34,"33-34"]],"m":"R"},{"s":[[5,1,4,"1-4"]],"m":"R"},{"s":[[5,5,7,"5-7"]],"m":"R"},{"s":[[5,8,9,"8-9"]],"m":"R"},{"s":[[5,10,12,"10-12"]],"m":"R"},{"s":[[5,13,15,"13-15"]],"m":"R"},{"s":[[5,16,18,"16-18"]],"m":"R"},{"s":[[5,19,21,"19-21"]],"m":"R"},{"s":[[5,22,24,"22-24"]],"m":"R"},{"s":[[6,1,2,"1-2"]],"m":"R"},{"s":[[6,3,5,"3-5"]],"m":"R"},{"s":[[6,6,7,"6-7"]],"m":"R"},{"s":[[6,8,9,"8-9"]],"m":"R"},{"s":[[6,10,11,"10-11"]],"m":"R"},{"s":[[6,12,13,"12-13"]],"m":"R"},{"s":[[6,14,16,"14-16"]],"m":"R"},{"s":[[6,17,19,"17-19"]],"m":"R"},{"s":[[6,20,21,"20-21"]],"m":"R"},{"s":[[7,1,4,"1-4"]],"m":"R"},{"s":[[8,1,2,"1-2"]],"m":""},{"s":[[8,3,6,"3-6"]],"m":"R"},{"s":[[8,7,9,"7-9"]],"m":"R"},{"s":[[8,10,12,"10-12"]],"m":"R"},{"s":[[8,13,14,"13-14"]],"m":"R"},{"s":[[8,15,16,"15-16"]],"m":"R"},{"s":[[8,17,18,"17-18"]],"m":"R"},{"s":[[8,19,21,"19-21"]],"m":"R"},{"s":[[8,22,24,"22-24"]],"m":"R"},{"s":[[8,25,27,"25-27"]],"m":"R"},{"s":[[8,28,31,"28-31"]],"m":"R"},{"s":[[9,1,2,"1-2"]],"m":"R"},{"s":[[9,3,5,"3-5"]],"m":"R"},{"s":[[9,6,8,"6-8"]],"m":"R"},{"s":[[9,9,12,"9-12"]],"m":"R"},{"s":[[9,13,14,"13-14"]],"m":""},{"s":[[9,15,16,"15-16"]],"m":"R"},{"s":[[9,17,18,"17-18"]],"m":""},{"s":[[9,19,20,"19-20"]],"m":"R"},{"s":[[9,21,22,"21-22"]],"m":""},{"s":[[9,23,24,"23-24"]],"m":"R"},{"s":[[10,1,2,"1-2"]],"m":""},{"s":[[10,3,5,"3-5"]],"m":"R"},{"s":[[10,6,7,"6-7"]],"m":"R"},{"s":[[10,8,8,"8"]],"m":"R"},{"s":[[10,9,10,"9-10"]],"m":"R"},{"s":[[10,11,12,"11-12"]],"m":"R"},{"s":[[10,13,14,"13-14"]],"m":""},{"s":[[10,15,17,"15-17"]],"m":"R"},{"s":[[10,18,19,"18-19"]],"m":"R"},{"s":[[10,20,21,"20-21"]],"m":""},{"s":[[10,22,22,"22"]],"m":"R"},{"s":[[11,1,3,"1-3"]],"m":""},{"s":[[11,4,5,"4-5"]],"m":"R"},{"s":[[11,6,8,"6-8"]],"m":""},{"s":[[11,9,10,"9-10"]],"m":"R"},{"s":[[11,11,13,"11-13"]],"m":""},{"s":[[11,14,15,"14-15"]],"m":"R"},{"s":[[11,16,17,"16-17"]],"m":"R"},{"s":[[11,18,19,"18-19"]],"m":"R"},{"s":[[11,20,22,"20-22"]],"m":"R"},{"s":[[11,23,25,"23-25"]],"m":""},{"s":[[12,1,2,"1-2"]],"m":""},{"s":[[12,3,5,"3-5"]],"m":""},{"s":[[12,6,7,"6-7"]],"m":""},{"s":[[12,8,10,"8-10"]],"m":""},{"s":[[12,11,12,"11-12"]],"m":""},{"s":[[12,13,15,"13-15"]],"m":""},{"s":[[12,16,17,"16-17"]],"m":""},{"s":[[12,18,20,"18-20"]],"m":""},{"s":[[12,21,23,"21-23"]],"m":""},{"s":[[12,24,26,"24-26"]],"m":""},{"s":[[12,27,29,"27-29"]],"m":""},{"s":[[13,1,3,"1-3"]],"m":""},{"s":[[13,4,6,"4-6"]],"m":""},{"s":[[13,7,9,"7-9"]],"m":""},{"s":[[13,10,14,"10-14"]],"m":""},{"s":[[13,15,18,"15-18"]],"m":""},{"s":[[13,19,22,"19-22"]],"m":""},{"s":[[13,23,25,"23-25"]],"m":""},{"s":[[13,26,28,"26-28"]],"m":""},{"s":[[13,29,30,"29-30"]],"m":""},{"s":[[13,31,33,"31-33"]],"m":""},{"s":[[13,34,36,"34-36"]],"m":""},{"s":[[14,1,3,"1-3"]],"m":"R"},{"s":[[14,4,7,"4-7"]],"m":""},{"s":[[14,8,10,"8-10"]],"m":"R"},{"s":[[15,1,3,"1-3"]],"m":""},{"s":[[15,4,6,"4-6"]],"m":"R"},{"s":[[15,7,8,"7-8"]],"m":""},{"s":[[15,9,10,"9-10"]],"m":"R"},{"s":[[15,11,13,"11-13"]],"m":""},{"s":[[16,1,4,"1-4"]],"m":"R"},{"s":[[16,5,10,"5-10"]],"m":"R"},{"s":[[17,1,5,"1-5"]],"m":""},{"s":[[17,6,9,"6-9"]],"m":""},{"s":[[17,10,14,"10-14"]],"m":""},{"s":[[17,15,18,"15-18"]],"m":""},{"s":[[17,19,20,"19-20"]],"m":""},{"s":[[17,21,24,"21-24"]],"m":""},{"s":[[17,25,29,"25-29"]],"m":""},{"s":[[17,30,31,"30-31"]],"m":""},{"s":[[17,32,34,"32-34"]],"m":""},{"s":[[17,35,38,"35-38"]],"m":""},{"s":[[17,39,42,"39-42"]],"m":""},{"s":[[18,1,8,"1-8"]],"m":""},{"s":[[18,9,16,"9-16"]],"m":""},{"s":[[18,17,19,"17-19"]],"m":""},{"s":[[18,20,25,"20-25"]],"m":""},{"s":[[18,26,31,"26-31"]],"m":""},{"s":[[18,32,35,"32-35"]],"m":""},{"s":[[18,36,38,"36-38"]],"m":""},{"s":[[18,39,42,"39-42"]],"m":""},{"s":[[18,43,47,"43-47"]],"m":""},{"s":[[18,48,52,"48-52"]],"m":""},{"s":[[18,53,58,"53-58"]],"m":""},{"s":[[18,59,64,"59-64"]],"m":""},{"s":[[18,65,68,"65-68"]],"m":""},{"s":[[18,69,72,"69-72"]],"m":""},{"s":[[18,73,77,"73-77"]],"m":""},{"s":[[18,78,79,"78-79"]],"m":""},{"s":[[18,80,86,"80-86"]],"m":""},{"s":[[18,87,90,"87-90"]],"m":""},{"s":[[18,91,96,"91-96"]],"m":""},{"s":[[18,97,103,"97-103"]],"m":""},{"s":[[18,104,105,"104-105"]],"m":""},{"s":[[18,106,108,"106-108"]],"m":""},{"s":[[18,109,115,"109-115"]],"m":""},{"s":[[18,116,119,"116-119:63"]],"m":""},{"s":[[18,119,119,"119:64-176"]],"m":""},{"s":[[18,120,129,"120-129"]],"m":""},{"s":[[18,130,138,"130-138"]],"m":""},{"s":[[18,139,144,"139-144"]],"m":""},{"s":[[18,145,150,"145-150"]],"m":""},{"s":[[19,1,4,"1-4"]],"m":""},{"s":[[19,5,8,"5-8"]],"m":""},{"s":[[19,9,12,"9-12"]],"m":""},{"s":[[19,13,16,"13-16"]],"m":""},{"s":[[19,17,19,"17-19"]],"m":""},{"s":[[19,20,22,"20-22"]],"m":""},{"s":[[19,23,27,"23-27"]],"m":""},{"s":[[19,28,31,"28-31"]],"m":""},{"s":[[20,1,4,"1-4"]],"m":""},{"s":[[20,5,8,"5-8"]],"m":""},{"s":[[20,9,12,"9-12"]],"m":""},{"s":[[21,1,8,"1-8"]],"m":""},{"s":[[22,1,4,"1-4"]],"m":""},{"s":[[22,5,7,"5-7"]],"m":""},{"s":[[22,8,10,"8-10"]],"m":""},{"s":[[22,11,14,"11-14"]],"m":""},{"s":[[22,15,19,"15-19"]],"m":""},{"s":[[22,20,24,"20-24"]],"m":""},{"s":[[22,25,28,"25-28"]],"m":""},{"s":[[22,29,31,"29-31"]],"m":""},{"s":[[22,32,35,"32-35"]],"m":""},{"s":[[22,36,37,"36-37"]],"m":""},{"s":[[22,38,40,"38-40"]],"m":""},{"s":[[22,41,43,"41-43"]],"m":""},{"s":[[22,44,47,"44-47"]],"m":""},{"s":[[22,48,50,"48-50"]],"m":""},{"s":[[22,51,55,"51-55"]],"m":""},{"s":[[22,56,58,"56-58"]],"m":""},{"s":[[22,59,62,"59-62"]],"m":""},{"s":[[22,63,66,"63-66"]],"m":""},{"s":[[23,1,3,"1-3"]],"m":""},{"s":[[23,4,5,"4-5"]],"m":""},{"s":[[23,6,7,"6-7"]],"m":""},{"s":[[23,8,10,"8-10"]],"m":""},{"s":[[23,11,13,"11-13"]],"m":""},{"s":[[23,14,16,"14-16"]],"m":""},{"s":[[23,17,20,"17-20"]],"m":""},{"s":[[23,21,23,"21-23"]],"m":""},{"s":[[23,24,26,"24-26"]],"m":""},{"s":[[23,27,29,"27-29"]],"m":""},{"s":[[23,30,31,"30-31"]],"m":""},{"s":[[23,32,33,"32-33"]],"m":""},{"s":[[23,34,36,"34-36"]],"m":""},{"s":[[23,37,39,"37-39"]],"m":""},{"s":[[23,40,42,"40-42"]],"m":""},{"s":[[23,43,44,"43-44"]],"m":""},{"s":[[23,45,48,"45-48"]],"m":""},{"s":[[23,49,50,"49-50"]],"m":""},{"s":[[23,51,52,"51-52"]],"m":""},{"s":[[24,1,2,"1-2"]],"m":""},{"s":[[24,3,5,"3-5"]],"m":""},{"s":[[25,1,3,"1-3"]],"m":""},{"s":[[25,4,6,"4-6"]],"m":""},{"s":[[25,7,9,"7-9"]],"m":""},{"s":[[25,10,12,"10-12"]],"m":""},{"s":[[25,13,15,"13-15"]],"m":""},{"s":[[25,16,16,"16"]],"m":""},{"s":[[25,17,18,"17-18"]],"m":""},{"s":[[25,19,21,"19-21"]],"m":""},{"s":[[25,22,23,"22-23"]],"m":""},{"s":[[25,24,26,"24-26"]],"m":""},{"s":[[25,27,28,"27-28"]],"m":""},{"s":[[25,29,31,"29-31"]],"m":""},{"s":[[25,32,33,"32-33"]],"m":""},{"s":[[25,34,36,"34-36"]],"m":""},{"s":[[25,37,38,"37-38"]],"m":""},{"s":[[25,39,40,"39-40"]],"m":""},{"s":[[25,41,43,"41-43"]],"m":""},{"s":[[25,44,45,"44-45"]],"m":""},{"s":[[25,46,48,"46-48"]],"m":""},{"s":[[26,1,2,"1-2"]],"m":""},{"s":[[26,3,4,"3-4"]],"m":""},{"s":[[26,5,7,"5-7"]],"m":""},{"s":[[26,8,10,"8-10"]],"m":""},{"s":[[26,11,12,"11-12"]],"m":""},{"s":[[27,1,7,"1-7"]],"m":""},{"s":[[27,8,14,"8-14"]],"m":""},{"s":[[28,1,3,"1-3"]],"m":""},{"s":[[29,1,5,"1-5"]],"m":""},{"s":[[29,6,9,"6-9"]],"m":""},{"s":[[30,1,1],[31,1,4]],"m":""},{"s":[[32,1,7,"1-7"]],"m":""},{"s":[[33,1,3],[34,1,3]],"m":""},{"s":[[35,1,3],[36,1,2]],"m":""},{"s":[[37,1,7,"1-7"]],"m":""},{"s":[[37,8,11,"8-11"]],"m":""},{"s":[[37,12,14,"12-14"]],"m":""},{"s":[[38,1,4,"1-4"]],"m":""},{"s":[[39,1,4,"1-4"]],"m":""},{"s":[[39,5,7,"5-7"]],"m":""},{"s":[[39,8,10,"8-10"]],"m":""},{"s":[[39,11,13,"11-13"]],"m":""},{"s":[[39,14,17,"14-17"]],"m":""},{"s":[[39,18,20,"18-20"]],"m":""},{"s":[[39,21,23,"21-23"]],"m":""},{"s":[[39,24,25,"24-25"]],"m":""},{"s":[[39,26,26,"26"]],"m":""},{"s":[[39,27,28,"27-28"]],"m":""},{"s":[[40,1,3,"1-3"]],"m":"B"},{"s":[[40,4,5,"4-5"]],"m":"B"},{"s":[[40,6,8,"6-8"]],"m":"B"},{"s":[[40,9,10,"9-10"]],"m":"B"},{"s":[[40,11,13,"11-13"]],"m":"B"},{"s":[[40,14,16,"14-16"]],"m":"B"},{"s":[[41,1,2,"1-2"]],"m":""},{"s":[[41,3,5,"3-5"]],"m":""},{"s":[[41,6,7,"6-7"]],"m":""},{"s":[[41,8,9,"8-9"]],"m":""},{"s":[[41,10,11,"10-11"]],"m":""},{"s":[[41,12,13,"12-13"]],"m":""},{"s":[[41,14,17,"14-17"]],"m":""},{"s":[[41,18,19,"18-19"]],"m":""},{"s":[[41,20,22,"20-22"]],"m":""},{"s":[[41,23,24,"23-24"]],"m":""},{"s":[[42,1,3,"1-3"]],"m":""},{"s":[[42,4,5,"4-5"]],"m":""},{"s":[[42,6,7,"6-7"]],"m":""},{"s":[[42,8,9,"8-9"]],"m":""},{"s":[[42,10,12,"10-12"]],"m":""},{"s":[[42,13,15,"13-15"]],"m":""},{"s":[[42,16,18,"16-18"]],"m":""},{"s":[[42,19,21,"19-21"]],"m":""},{"s":[[43,1,3,"1-3"]],"m":"B"},{"s":[[43,4,6,"4-6"]],"m":"B"},{"s":[[43,7,8,"7-8"]],"m":"B"},{"s":[[43,9,11,"9-11"]],"m":"B"},{"s":[[43,12,14,"12-14"]],"m":"B"},{"s":[[43,15,16,"15-16"]],"m":"B"},{"s":[[43,17,19,"17-19"]],"m":"B"},{"s":[[43,20,21,"20-21"]],"m":"B"},{"s":[[43,22,23,"22-23"]],"m":"B"},{"s":[[43,24,26,"24-26"]],"m":"B"},{"s":[[43,27,28,"27-28"]],"m":"B"},{"s":[[44,1,3,"1-3"]],"m":""},{"s":[[44,4,7,"4-7"]],"m":""},{"s":[[44,8,11,"8-11"]],"m":""},{"s":[[44,12,16,"12-16"]],"m":""},{"s":[[45,1,6,"1-6"]],"m":""},{"s":[[45,7,10,"7-10"]],"m":""},{"s":[[45,11,14,"11-14"]],"m":""},{"s":[[45,15,16,"15-16"]],"m":""},{"s":[[46,1,6,"1-6"]],"m":""},{"s":[[46,7,10,"7-10"]],"m":""},{"s":[[46,11,13,"11-13"]],"m":""},{"s":[[47,1,6,"1-6"]],"m":""},{"s":[[48,1,6,"1-6"]],"m":""},{"s":[[49,1,4,"1-4"]],"m":""},{"s":[[50,1,4,"1-4"]],"m":""},{"s":[[51,1,5,"1-5"]],"m":""},{"s":[[52,1,3,"1-3"]],"m":""},{"s":[[53,1,6,"1-6"]],"m":""},{"s":[[54,1,4,"1-4"]],"m":""},{"s":[[55,1,3],[56,1,1]],"m":""},{"s":[[57,1,6,"1-6"]],"m":""},{"s":[[57,7,10,"7-10"]],"m":""},{"s":[[57,11,13,"11-13"]],"m":""},{"s":[[58,1,5,"1-5"]],"m":""},{"s":[[59,1,5,"1-5"]],"m":""},{"s":[[60,1,3,"1-3"]],"m":""},{"s":[[61,1,5,"1-5"]],"m":""},{"s":[[62,1,1],[63,1,1],[64,1,1]],"m":""},{"s":[[65,1,4,"1-4"]],"m":""},{"s":[[65,5,9,"5-9"]],"m":""},{"s":[[65,10,14,"10-14"]],"m":""},{"s":[[65,15,18,"15-18"]],"m":""},{"s":[[65,19,22,"19-22"]],"m":""}];

// ===== Rubrique « Lecture de la Bible » : programme, case à cocher, lien et audio jw.org =====
// Le suivi reste sur ce téléphone (localStorage). Aucune donnée n’est envoyée : jw.org reçoit seulement
// la demande du fichier audio du chapitre, comme quand on l’écoute sur son site.
const BIBLE_CLE="decodeMoiBible";
const BIBLE_PROGRAMMES={tout:{t:"Toute la Bible en un an",n:"une lecture par jour"},R:{t:"Histoire d’Israël",n:"chapitres marqués d’un losange rouge ◆"},B:{t:"L’assemblée chrétienne",n:"chapitres marqués d’un rond bleu ●"}};
const BIBLE_JW="https://www.jw.org/fr/biblioth%C3%A8que/bible/bible-d-etude/livres/";
function bibleJour(){const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function bibleEtat(){
 let e={};try{e=JSON.parse(localStorage.getItem(BIBLE_CLE))||{}}catch(_){}
 return{debut:/^\d{4}-\d{2}-\d{2}$/.test(e.debut)?e.debut:"",programme:BIBLE_PROGRAMMES[e.programme]?e.programme:"tout",faits:e.faits&&typeof e.faits==="object"?e.faits:{},heure:/^\d{2}:\d{2}$/.test(e.heure)?e.heure:"20:00"}
}
function bibleSauver(e){localStorage.setItem(BIBLE_CLE,JSON.stringify(e))}
function bibleListe(e){return BIBLE_LECTURES.map((l,i)=>i).filter(i=>e.programme==="tout"||BIBLE_LECTURES[i].m.includes(e.programme))}
function bibleAjouterJours(iso,n){const d=new Date(iso+"T12:00:00");d.setDate(d.getDate()+n);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function bibleEcart(a,b){return Math.round((new Date(b+"T12:00:00")-new Date(a+"T12:00:00"))/86400000)}
function bibleDateCourte(iso){return new Date(iso+"T12:00:00").toLocaleDateString("fr-FR",{weekday:"short",day:"numeric",month:"short"})}
function bibleTitre(i){
 const segs=BIBLE_LECTURES[i].s;
 if(segs.length>1)return segs.map(s=>BIBLE_LIVRES[s[0]][0]).join(", ");
 const s=segs[0],livre=BIBLE_LIVRES[s[0]][0];
 if(BIBLE_LIVRES[s[0]][2]===1)return livre;
 return livre+" "+(s[3]||(s[1]===s[2]?s[1]:s[1]+"-"+s[2]))
}
function bibleChapitres(i){const out=[];BIBLE_LECTURES[i].s.forEach(s=>{for(let c=s[1];c<=s[2];c++)out.push([s[0],c])});return out}
function bibleLien(b,c){return BIBLE_JW+BIBLE_LIVRES[b][1]+"/"+c+"/"}
function bibleNomChapitre(b,c){return BIBLE_LIVRES[b][2]===1?BIBLE_LIVRES[b][0]:BIBLE_LIVRES[b][0]+" "+c}
// Lecture du jour : la première pas encore cochée, avec la date prévue par le programme.
function bibleDuJour(e){
 e=e||bibleEtat();if(!e.debut)return null;
 const liste=bibleListe(e),pos=liste.findIndex(i=>!e.faits[i]);
 if(pos<0)return{fini:true,liste};
 const prevue=bibleAjouterJours(e.debut,pos),retard=Math.max(0,bibleEcart(prevue,bibleJour()));
 return{i:liste[pos],pos,liste,prevue,retard,avance:bibleEcart(bibleJour(),prevue)>0}
}
function bibleBadgeTexte(){
 const e=bibleEtat(),j=bibleDuJour(e);
 if(!j)return "📖 Lecture de la Bible";
 if(j.fini)return "📖 Programme de lecture terminé ✓";
 if(j.avance)return "📖 Lecture du jour faite ✓";
 return "📖 À lire : "+bibleTitre(j.i)
}
function bibleMajBadges(){document.querySelectorAll("[data-bible-badge]").forEach(b=>b.textContent=bibleBadgeTexte())}
// Lecteur audio : enchaîne les chapitres de la lecture (fichiers MP3 officiels de jw.org).
let bibleAudio={liste:[],n:0};
async function bibleUrlAudio(b,c){
 const r=await fetch("https://b.jw-cdn.org/apis/pub-media/GETPUBMEDIALINKS?output=json&pub=nwt&fileformat=MP3&alllangs=0&langwritten=F&txtCMSLang=F&booknum="+(b+1)+"&track="+c);
 if(!r.ok)throw new Error("audio");
 const j=await r.json(),f=j&&j.files&&j.files.F&&j.files.F.MP3&&j.files.F.MP3[0];
 if(!f||!f.file||!/^https:\/\/[a-z0-9.-]+\.jw-cdn\.org\//.test(f.file.url))throw new Error("audio");
 return f.file.url
}
async function bibleJouer(n){
 const el=document.getElementById("bibleAudioEl"),info=document.getElementById("bibleAudioInfo");if(!el)return;
 bibleAudio.n=n;const ch=bibleAudio.liste[n];if(!ch){info.textContent="Lecture terminée.";return}
 info.textContent="Chargement de "+bibleNomChapitre(ch[0],ch[1])+"…";
 try{el.src=await bibleUrlAudio(ch[0],ch[1]);await el.play().catch(()=>{});info.textContent="🎧 "+bibleNomChapitre(ch[0],ch[1])+(bibleAudio.liste.length>1?" ("+(n+1)+" sur "+bibleAudio.liste.length+")":"")}
 catch(_){info.innerHTML="Impossible de charger l’audio. Vérifiez la connexion, ou écoutez sur <a href=\""+bibleLien(ch[0],ch[1])+"\" target=\"_blank\" rel=\"noopener\">jw.org</a>."}
}
function bibleCocher(i,oui){const e=bibleEtat();if(oui)e.faits[i]=bibleJour();else delete e.faits[i];bibleSauver(e);bibleMajBadges()}
function bibleIcs(e,combien){
 const liste=bibleListe(e).filter(i=>!e.faits[i]),jd=bibleDuJour(e),auj=jd&&jd.prevue&&jd.prevue>bibleJour()?jd.prevue:bibleJour(),[h,m]=e.heure.split(":"),pad=v=>String(v).padStart(2,"0");
 const now=new Date(),stamp=now.getUTCFullYear()+pad(now.getUTCMonth()+1)+pad(now.getUTCDate())+"T"+pad(now.getUTCHours())+pad(now.getUTCMinutes())+"00Z";
 const lignes=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Dee Kreations//Decode-Moi//FR","CALSCALE:GREGORIAN"];
 const nett=s=>String(s).replace(/[\\,;]/g,c=>"\\"+c);
 liste.slice(0,combien).forEach((i,k)=>{
  const jour=bibleAjouterJours(auj,k).replace(/-/g,"");
  lignes.push("BEGIN:VEVENT","UID:lecture-"+i+"-"+jour+"@decodemoi","DTSTAMP:"+stamp,"DTSTART:"+jour+"T"+h+m+"00","DURATION:PT20M",
   "SUMMARY:"+nett("📖 Lecture de la Bible : "+bibleTitre(i)),"DESCRIPTION:"+nett("Ouvrez Décode-Moi pour écouter ou lire le passage, puis cochez « C’est lu »."),"URL:"+location.origin+"/",
   "BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+nett("Lecture de la Bible : "+bibleTitre(i)),"TRIGGER:PT0M","END:VALARM","END:VEVENT")
 });
 lignes.push("END:VCALENDAR");return lignes.join("\r\n")
}
function bibleTelecharger(nom,texte){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([texte],{type:"text/calendar;charset=utf-8"}));a.download=nom;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
function bibleListeHtml(e){
 const liste=bibleListe(e);let html="",livre=-1,ouvert=false;
 const j=bibleDuJour(e);
 liste.forEach((i,pos)=>{
  const b=BIBLE_LECTURES[i].s[0][0];
  if(b!==livre){if(ouvert)html+=`</div></details>`;livre=b;ouvert=true;
   const duLivre=liste.filter(k=>BIBLE_LECTURES[k].s[0][0]===b),faits=duLivre.filter(k=>e.faits[k]).length;
   html+=`<details class="bible-livre"${j&&!j.fini&&BIBLE_LECTURES[j.i].s[0][0]===b?" open":""}><summary>${esc(BIBLE_LIVRES[b][0])}${BIBLE_LECTURES[i].s.length>1?" et suivants":""} <span class="muted">${faits}/${duLivre.length}</span></summary><div>`}
  const m=BIBLE_LECTURES[i].m,marque=(m.includes("R")?`<span class="bible-r" title="Histoire d’Israël">◆</span>`:"")+(m.includes("B")?`<span class="bible-b" title="Assemblée chrétienne">●</span>`:"");
  const date=e.debut?bibleDateCourte(bibleAjouterJours(e.debut,pos)):"";
  html+=`<label class="bible-ligne"><input type="checkbox" data-bible-coche="${i}"${e.faits[i]?" checked":""}><span>${esc(bibleTitre(i))} ${marque}</span><small class="muted">${esc(date)}</small><a href="${bibleLien(...bibleChapitres(i)[0])}" target="_blank" rel="noopener" title="Lire sur jw.org">jw.org ↗</a></label>`
 });
 if(ouvert)html+=`</div></details>`;
 return html
}
function ouvrirLectureBible(){
 const e=bibleEtat();
 if(!e.debut){
  openModal("Lecture de la Bible","📖 Programme",`<p>Suivez le programme de lecture de la Bible : un passage par jour, avec un lien vers la Bible d’étude sur jw.org et la version audio.</p>
  <div class="field"><label for="bibleProgramme">Programme</label><select id="bibleProgramme">${Object.entries(BIBLE_PROGRAMMES).map(([k,p])=>`<option value="${k}">${esc(p.t)} — ${esc(p.n)}</option>`).join("")}</select></div>
  <div class="field"><label for="bibleDebut">Je commence le</label><input type="date" id="bibleDebut" value="${bibleJour()}"></div>
  <p class="muted" style="font-size:.85rem">Votre suivi reste sur ce téléphone.</p>
  <button class="primary" id="bibleCommencer">Commencer</button>`);
  document.getElementById("bibleCommencer").onclick=()=>{const d=document.getElementById("bibleDebut").value||bibleJour();bibleSauver({...e,debut:d,programme:document.getElementById("bibleProgramme").value});bibleMajBadges();ouvrirLectureBible()};
  return
 }
 const j=bibleDuJour(e),liste=bibleListe(e),nbFaits=liste.filter(i=>e.faits[i]).length,pct=Math.round(nbFaits/liste.length*100);
 let carte;
 if(j.fini)carte=`<div class="success"><strong>🎉 Programme terminé !</strong> Vous avez lu les ${liste.length} passages.</div>`;
 else{
  const chs=bibleChapitres(j.i),statut=j.retard>0?`<span style="color:var(--orange)">Prévue le ${esc(bibleDateCourte(j.prevue))} · ${j.retard} jour${j.retard>1?"s":""} de retard</span>`:j.avance?`<span>Prévue le ${esc(bibleDateCourte(j.prevue))} · vous avez de l’avance 👍</span>`:`<span>Prévue aujourd’hui</span>`;
  carte=`<div class="notice bible-jour"><div class="kicker">Lecture du jour</div><h3 style="margin:4px 0 2px">${esc(bibleTitre(j.i))}</h3><p class="muted" style="margin:0 0 10px;font-size:.86rem">${statut}</p>
  <div class="action-row"><button class="primary" id="bibleEcouter">🎧 Écouter</button><a class="secondary bible-btn" href="${bibleLien(...chs[0])}" target="_blank" rel="noopener">📖 Lire sur jw.org</a><button class="secondary" id="bibleLu">✓ C’est lu</button></div>
  ${chs.length>1?`<p class="muted" style="margin:10px 0 0;font-size:.85rem">Chapitres : ${chs.map(c=>`<a href="${bibleLien(c[0],c[1])}" target="_blank" rel="noopener">${esc(bibleNomChapitre(c[0],c[1]))}</a>`).join(" · ")}</p>`:""}
  ${(BIBLE_LECTURES[j.i].s[0][3]||"").includes(":")?`<p class="muted" style="margin:6px 0 0;font-size:.8rem">L’audio lit le chapitre entier : suivez les versets indiqués.</p>`:""}
  <div id="bibleLecteur" class="hidden" style="margin-top:12px"><audio id="bibleAudioEl" controls preload="none" style="width:100%"></audio><p class="muted" id="bibleAudioInfo" style="margin:6px 0 0;font-size:.85rem"></p></div></div>`
 }
 openModal("Lecture de la Bible","📖 "+BIBLE_PROGRAMMES[e.programme].t,`${carte}
 <div style="margin:14px 0"><strong>${nbFaits} / ${liste.length} lectures</strong> <span class="muted">· ${pct} %</span><div class="progress" style="margin-top:6px"><div style="width:${pct}%"></div></div></div>
 <details class="bible-reglages"><summary>⏰ Rappel chaque jour</summary>
  <p class="muted" style="font-size:.88rem">Ajoutez les prochaines lectures à l’agenda de votre téléphone : chaque jour, à l’heure choisie, un rappel indique le passage à lire.</p>
  <div class="field"><label for="bibleHeure">Heure du rappel</label><input type="time" id="bibleHeure" value="${e.heure}"></div>
  <div class="action-row"><button class="secondary" id="bibleIcs30">Les 30 prochains jours</button><button class="ghost" id="bibleIcsTout">Tout le programme</button></div>
  <p class="muted" style="font-size:.8rem;margin-top:8px">Le fichier s’ouvre avec l’agenda du téléphone. Si vous avez pris du retard, recalez d’abord le programme.</p>
 </details>
 <details class="bible-reglages"><summary>⚙️ Programme et date de début</summary>
  <div class="field"><label for="bibleProgramme2">Programme</label><select id="bibleProgramme2">${Object.entries(BIBLE_PROGRAMMES).map(([k,p])=>`<option value="${k}"${k===e.programme?" selected":""}>${esc(p.t)} — ${esc(p.n)}</option>`).join("")}</select></div>
  <div class="field"><label for="bibleDebut2">Date de début</label><input type="date" id="bibleDebut2" value="${e.debut}"></div>
  <div class="action-row"><button class="secondary" id="bibleEnregistrer">Enregistrer</button>${j&&!j.fini&&j.retard>0?`<button class="ghost" id="bibleRecaler">Recaler à partir d’aujourd’hui</button>`:""}</div>
  <p class="muted" style="font-size:.8rem;margin-top:8px">Les cases cochées sont gardées si vous changez de programme.</p>
 </details>
 <h3 style="margin:18px 0 6px;font-size:1rem">Tout le programme</h3>
 <p class="muted" style="font-size:.82rem;margin:0 0 8px">Cochez chaque passage après l’avoir lu. ◆ histoire d’Israël · ● assemblée chrétienne</p>
 <div id="bibleListe">${bibleListeHtml(e)}</div>`);
 const ec=document.getElementById("bibleEcouter");
 if(ec)ec.onclick=()=>{document.getElementById("bibleLecteur").classList.remove("hidden");bibleAudio={liste:bibleChapitres(j.i),n:0};const el=document.getElementById("bibleAudioEl");el.onended=()=>bibleJouer(bibleAudio.n+1);bibleJouer(0);ec.disabled=true};
 const lu=document.getElementById("bibleLu");
 if(lu)lu.onclick=()=>{bibleCocher(j.i,true);feedback("Bravo, lecture cochée !","success");ouvrirLectureBible()};
 document.getElementById("bibleHeure").onchange=ev=>{const x=bibleEtat();x.heure=ev.target.value||"20:00";bibleSauver(x)};
 document.getElementById("bibleIcs30").onclick=()=>bibleTelecharger("lecture-bible-30-jours.ics",bibleIcs(bibleEtat(),30));
 document.getElementById("bibleIcsTout").onclick=()=>bibleTelecharger("lecture-bible.ics",bibleIcs(bibleEtat(),400));
 document.getElementById("bibleEnregistrer").onclick=()=>{const x=bibleEtat();x.programme=document.getElementById("bibleProgramme2").value;x.debut=document.getElementById("bibleDebut2").value||x.debut;bibleSauver(x);bibleMajBadges();ouvrirLectureBible()};
 const rc=document.getElementById("bibleRecaler");
 if(rc)rc.onclick=()=>{const x=bibleEtat(),jj=bibleDuJour(x);x.debut=bibleAjouterJours(bibleJour(),-jj.pos);bibleSauver(x);bibleMajBadges();ouvrirLectureBible()};
 document.getElementById("bibleListe").onchange=ev=>{const c=ev.target.closest("[data-bible-coche]");if(!c)return;bibleCocher(Number(c.dataset.bibleCoche),c.checked)};
}
