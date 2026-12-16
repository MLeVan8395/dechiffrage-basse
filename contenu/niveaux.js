// ============================================================================
//  Déchiffrage Basse — les niveaux (contenu pédagogique)
//  © 2026 Mickael Le Van – Tous droits réservés (voir LICENSE).
//
//  Chaque ligne est un niveau, dans l'ordre. On peut en ajouter, en retirer ou les déplacer
//  sans toucher au code : la numérotation se refait toute seule.
//
//  LECTURE DE NOTES (clé de Fa)
//    t            : la petite phrase affichée sous le niveau, qui dit ce qu'il contient
//    zones        : où jouer. Quand il y en a plusieurs, l'appli en tire une à chaque partition.
//                   p0 = 1re position (cordes à vide, cases 1 à 4), p2 = cases 2 à 5, p5 = cases 5 à 8,
//                   p7 = cases 7 à 10, p9 = cases 9 à 12, s4 à s1 = le long d'une corde (4 = Mi grave, 1 = Sol)
//                   Une corde sur quelques cases : "s4:0-3" = corde de Mi grave, cases 0 à 3 ("s4:0-0" = le Mi à vide seul).
//                   La 1re position sur quelques cordes : "p0:3-4" = cordes de La et de Mi grave, cases 0 à 4.
//    armures      : nombre d'altérations à la clé, + pour les dièses, − pour les bémols ([0, 1, -1] = C, G, F).
//                   L'appli en tire une à chaque partition. "change" = l'armure change en cours de route.
//    rythme       : valeur la plus courte. 1 rondes, 2 blanches, 3 noires, 4 croches, 6 triolets de croches,
//                   7 doubles croches, 8 tout mélangé. Les valeurs plus longues et les silences restent présents.
//    intervalle   : le plus grand saut. 1 seconde, 2 tierce, 3 quarte, 4 quinte, 5 sixte, 6 septième, 7 octave
//    modulations  : "none" aucune ; "rel" vers le relatif mineur ; "vois" relatif mineur, ton de la dominante
//                   et ton de la sous-dominante ; "tous" les cinq tons voisins.
//    articulations: "none", "stacc" (piqué), "acc" (accent), "marc" (chevron), "mix" (mélangées)
//    motifs       : motifs de la boîte à outils, chaque niveau garde les précédents. 0 aucun (mouvement libre) ;
//                   1 gammes en groupes de 3 et de 4 ; 2 + tierces alternées, arpèges brisés par 3 ;
//                   3 + quartes, approches chromatiques ; 4 + enclosures. Les approches et enclosures demandent des croches au moins.
//    accompagnement : le style proposé avec le niveau (on peut le changer à côté du niveau) : "none" métronome seul,
//                   "pop" rock / pop, "country", "reggae", "funk", "disco", "swing2" jazz (croches swing).
//                   La partition suit alors une grille d'accords écrite au-dessus de la portée.
//
//  LECTURE DE GRILLE (accords et notation rythmique en barres obliques ; grilles des styles de contenu/lignes.js)
//    style        : "rock", "country", "reggae", "funk", "disco" ou "jazz" ; une liste = un style tiré au sort à chaque partition
//    rythme       : 1 rondes, 2 blanches, 3 noires, 4 croches, 7 doubles croches (funk)
//    parMesure    : "0.5" un accord pour 2 mesures, "1" comme la grille, "2" deux accords par mesure
//    armures      : la grille est transposée dans une tonalité tirée au sort
//    grilles      : (facultatif) numéros des grilles du style à utiliser, en comptant à partir de 0 ; toutes par défaut
//    ghost        : "1" = ghost notes (débit continu, joué ou étouffé) ; articulations : comme ci-dessus
//
//  LIGNES DE BASSE (formules et grilles de contenu/lignes.js)
//    style        : "rock", "country", "reggae", "funk", "disco" ou "jazz"
//    formules     : difficulté des formules dans ce style, de 1 à 4 (voir « niveaux » dans contenu/lignes.js)
//    armures      : comme ci-dessus ; la grille est transposée dans la tonalité tirée au sort
//    zone         : "bas" = bas du manche (cordes à vide, cases 1 à 5), "milieu" = cases 2 à 9, sans corde à vide
// ============================================================================
const NIVEAUX={
notes:[
 {t:"Corde de Mi grave à vide : le Mi seul, blanches", zones:["s4:0-0"], armures:[0], rythme:2, intervalle:1, accompagnement:"none"},
 {t:"Corde de Mi grave : Mi et Fa (cases 0 et 1), blanches", zones:["s4:0-1"], armures:[0], rythme:2, intervalle:1, accompagnement:"none"},
 {t:"Corde de Mi grave : Mi, Fa et Sol (cases 0 à 3), noires", zones:["s4:0-3"], armures:[0], rythme:3, intervalle:2, accompagnement:"none"},
 {t:"Corde de Mi grave, du Mi au La (cases 0 à 5), noires, accompagnement rock", zones:["s4:0-5"], armures:[0], rythme:3, intervalle:2, accompagnement:"pop"},
 {t:"Toute la corde de Mi grave, du Mi à vide au Mi de la case 12, noires, gammes en groupes de 3 et de 4, accompagnement rock", zones:["s4:0-12"], armures:[0], rythme:3, intervalle:3, motifs:1, accompagnement:"pop"},
 {t:"Corde de La : La, Si et Do (cases 0 à 3), noires, accompagnement rock", zones:["s3:0-3"], armures:[0], rythme:3, intervalle:2, accompagnement:"pop"},
 {t:"Toute la corde de La (cases 0 à 12), sans altération, noires, gammes en groupes de 3 et de 4, accompagnement country", zones:["s3:0-12"], armures:[0], rythme:3, intervalle:3, motifs:1, accompagnement:"country"},
 {t:"Toute la corde de Ré (cases 0 à 12), sans altération, noires, gammes en groupes de 3 et de 4, accompagnement country", zones:["s2:0-12"], armures:[0], rythme:3, intervalle:3, motifs:1, accompagnement:"country"},
 {t:"Toute la corde de Sol (cases 0 à 12), sans altération, noires, gammes en groupes de 3 et de 4, accompagnement reggae", zones:["s1:0-12"], armures:[0], rythme:3, intervalle:3, motifs:1, accompagnement:"reggae"},
 {t:"1re position, cordes de Mi et de La (cases 0 à 4), sans altération, noires, accompagnement rock", zones:["p0:3-4"], armures:[0], rythme:3, intervalle:2, accompagnement:"pop"},
 {t:"1re position, cordes de Mi, de La et de Ré, sans altération, noires, accompagnement country", zones:["p0:2-4"], armures:[0], rythme:3, intervalle:2, accompagnement:"country"},
 {t:"1re position, toutes les cordes, sans altération, noires, gammes en groupes de 3 et de 4, accompagnement rock", zones:["p0"], armures:[0], rythme:3, intervalle:2, motifs:1, accompagnement:"pop"},
 {t:"1re position, toutes les cordes, sans altération, croches, gammes en groupes de 3 et de 4, accompagnement rock", zones:["p0"], armures:[0], rythme:4, intervalle:2, motifs:1, accompagnement:"pop"},
 {t:"1re position, G ou F (1 altération), noires, gammes en groupes de 3 et de 4, accompagnement country", zones:["p0"], armures:[1,-1], rythme:3, intervalle:2, motifs:1, accompagnement:"country"},
 {t:"1re position, G ou F (1 altération), croches, gammes en groupes de 3 et de 4, accompagnement reggae", zones:["p0"], armures:[1,-1], rythme:4, intervalle:3, motifs:1, accompagnement:"reggae"},
 {t:"1re position, jusqu'à 2 altérations, croches, tierces alternées et arpèges brisés, accompagnement funk", zones:["p0"], armures:[0,1,-1,2,-2], rythme:4, intervalle:4, motifs:2, accompagnement:"funk"},
 {t:"1re position, jusqu'à 2 altérations, croches, modulation au relatif mineur, accompagnement reggae", zones:["p0"], armures:[0,1,-1,2,-2], rythme:4, intervalle:4, motifs:2, modulations:"rel", accompagnement:"reggae"},
 {t:"1re position, jusqu'à 3 altérations, croches, tierces alternées et arpèges brisés, accompagnement disco", zones:["p0"], armures:[0,1,-1,2,-2,3,-3], rythme:4, intervalle:4, motifs:2, accompagnement:"disco"},
 {t:"Cases 2 à 5, C, G ou D, noires, gammes en groupes de 3 et de 4, accompagnement rock", zones:["p2"], armures:[0,1,2], rythme:3, intervalle:2, motifs:1, accompagnement:"pop"},
 {t:"Cases 2 à 5, jusqu'à 2 altérations, croches, modulation au relatif mineur, accompagnement country", zones:["p2"], armures:[0,1,-1,2,-2], rythme:4, intervalle:4, motifs:2, modulations:"rel", accompagnement:"country"},
 {t:"5e position, C, G ou F, noires, gammes en groupes de 3 et de 4, accompagnement funk", zones:["p5"], armures:[0,1,-1], rythme:3, intervalle:2, motifs:1, accompagnement:"funk"},
 {t:"5e position, jusqu'à 3 altérations, croches, modulation au relatif mineur, accompagnement disco", zones:["p5"], armures:[0,1,-1,2,-2,3,-3], rythme:4, intervalle:4, motifs:2, modulations:"rel", accompagnement:"disco"},
 {t:"Jazz : 1re position, C, F ou B♭, croches swing, tierces alternées et arpèges brisés, accompagnement jazz", zones:["p0"], armures:[0,-1,-2], rythme:4, intervalle:4, motifs:2, accompagnement:"swing2"},
 {t:"1re position, cases 2 à 5 ou 5e position, jusqu'à 3 altérations, croches avec articulations, quartes et approches chromatiques, modulations à la dominante et à la sous-dominante, accompagnement funk", zones:["p0","p2","p5"], armures:[0,1,-1,2,-2,3,-3], rythme:4, intervalle:5, motifs:3, modulations:"vois", articulations:"mix", accompagnement:"funk"},
 {t:"7e position, jusqu'à 2 altérations, croches, tierces alternées et arpèges brisés, accompagnement rock", zones:["p7"], armures:[0,1,-1,2,-2], rythme:4, intervalle:3, motifs:2, accompagnement:"pop"},
 {t:"De la 1re à la 7e position, jusqu'à 4 altérations, triolets de croches, quartes et approches chromatiques, modulations à la dominante et à la sous-dominante, accompagnement jazz", zones:["p0","p2","p5","p7"], armures:[0,1,-1,2,-2,3,-3,4,-4], rythme:6, intervalle:5, motifs:3, modulations:"vois", accompagnement:"swing2"},
 {t:"Cases 9 à 12, jusqu'à 3 altérations, croches, tierces alternées et arpèges brisés, accompagnement disco", zones:["p9"], armures:[0,1,-1,2,-2,3,-3], rythme:4, intervalle:4, motifs:2, accompagnement:"disco"},
 {t:"Tout le manche, jusqu'à 4 altérations, doubles croches, enclosures, modulations à la dominante et à la sous-dominante, accompagnement funk", zones:["p0","p2","p5","p7","p9"], armures:[0,1,-1,2,-2,3,-3,4,-4], rythme:7, intervalle:5, motifs:4, modulations:"vois", accompagnement:"funk"},
 {t:"Jazz : tout le manche, jusqu'à 4 bémols, croches swing, enclosures, modulations à la dominante et à la sous-dominante, accompagnement jazz", zones:["p0","p2","p5","p7","p9"], armures:[0,-1,-2,-3,-4], rythme:4, intervalle:5, motifs:4, modulations:"vois", accompagnement:"swing2"},
 {t:"Tout le manche, jusqu'à 5 altérations, toutes les valeurs rythmiques, enclosures, modulations vers tous les tons voisins, accompagnement rock", zones:["p0","p2","p5","p7","p9"], armures:[0,1,-1,2,-2,3,-3,4,-4,5,-5], rythme:8, intervalle:7, motifs:4, modulations:"tous", articulations:"mix", accompagnement:"pop"},
 {t:"Tout le manche, toutes les valeurs rythmiques, enclosures, changements d'armure en cours de route, métronome seul", zones:["p0","p2","p5","p7","p9"], armures:"change", rythme:8, intervalle:7, motifs:4, articulations:"mix", accompagnement:"none"}
],
grille:[
 {t:"Rock, rondes, un accord pour 2 mesures, en C ou G", style:"rock", rythme:1, parMesure:"0.5", armures:[0,1], grilles:[0,1,2,3]},
 {t:"Rock, blanches, un accord par mesure, en C, G ou D", style:"rock", rythme:2, parMesure:"1", armures:[0,1,2], grilles:[0,1,2,3]},
 {t:"Country, blanches : le two-beat, en C, G ou D", style:"country", rythme:2, parMesure:"1", armures:[0,1,2]},
 {t:"Rock, noires, en C, G, D ou A", style:"rock", rythme:3, parMesure:"1", armures:[0,1,2,3], grilles:[0,1,2,3,4,5]},
 {t:"Reggae, noires, en C, G ou F", style:"reggae", rythme:3, parMesure:"1", armures:[0,1,-1]},
 {t:"Country, noires, jusqu'à 3 dièses", style:"country", rythme:3, parMesure:"1", armures:[0,1,2,3]},
 {t:"Disco, noires, un seul accord ou deux, en C, G ou F", style:"disco", rythme:3, parMesure:"1", armures:[0,1,-1], grilles:[0,1,2]},
 {t:"Blues rock en 12 mesures, noires, en C, G, D ou A", style:"rock", rythme:3, parMesure:"1", armures:[0,1,2,3], grilles:[6]},
 {t:"Rock, croches, en C, G, D ou A", style:"rock", rythme:4, parMesure:"1", armures:[0,1,2,3]},
 {t:"Jazz, noires (le walking à construire), ii – V – I, en C, F ou B♭", style:"jazz", rythme:3, parMesure:"1", armures:[0,-1,-2], grilles:[0,1]},
 {t:"Reggae, croches, jusqu'à 2 altérations", style:"reggae", rythme:4, parMesure:"1", armures:[0,1,-1,2,-2]},
 {t:"Country, croches, 2 accords par mesure, jusqu'à 3 dièses ou 1 bémol", style:"country", rythme:4, parMesure:"2", armures:[0,1,2,3,-1]},
 {t:"Funk, croches, jusqu'à 2 altérations", style:"funk", rythme:4, parMesure:"1", armures:[0,1,-1,2,-2]},
 {t:"Disco, croches, jusqu'à 2 altérations", style:"disco", rythme:4, parMesure:"1", armures:[0,1,-1,2,-2]},
 {t:"Jazz, croches swing, 2 accords par mesure, jusqu'à 3 bémols", style:"jazz", rythme:4, parMesure:"2", armures:[0,-1,-2,-3], grilles:[0,1,2,3,5]},
 {t:"Rock, croches avec articulations, 2 accords par mesure, jusqu'à 3 altérations", style:"rock", rythme:4, parMesure:"2", armures:[0,1,-1,2,-2,3,-3], articulations:"mix"},
 {t:"Funk, doubles croches, un accord pour 2 mesures, jusqu'à 2 altérations", style:"funk", rythme:7, parMesure:"0.5", armures:[0,1,-1,2,-2]},
 {t:"Disco, doubles croches, jusqu'à 3 altérations", style:"disco", rythme:7, parMesure:"1", armures:[0,1,-1,2,-2,3,-3]},
 {t:"Jazz, blues en 12 mesures, croches swing, jusqu'à 4 bémols", style:"jazz", rythme:4, parMesure:"1", armures:[0,-1,-2,-3,-4], grilles:[4]},
 {t:"Funk, doubles croches avec ghost notes, un accord pour 2 mesures", style:"funk", rythme:7, parMesure:"0.5", armures:[0,1,-1,2,-2,3,-3], ghost:"1"},
 {t:"Jazz, croches swing, toutes les grilles, jusqu'à 5 altérations", style:"jazz", rythme:4, parMesure:"1", armures:[0,1,-1,2,-2,3,-3,4,-4,5,-5], articulations:"mix"},
 {t:"Funk, doubles croches avec ghost notes, un accord par mesure, jusqu'à 4 altérations", style:"funk", rythme:7, parMesure:"1", armures:[0,1,-1,2,-2,3,-3,4,-4], ghost:"1"},
 {t:"Tous les styles, croches, toutes les grilles, jusqu'à 4 altérations", style:["rock","country","reggae","funk","disco","jazz"], rythme:4, parMesure:"1", armures:[0,1,-1,2,-2,3,-3,4,-4], articulations:"mix"},
 {t:"Tous les styles, doubles croches, toutes les tonalités jusqu'à 5 altérations", style:["rock","country","reggae","funk","disco"], rythme:7, parMesure:"1", armures:[0,1,-1,2,-2,3,-3,4,-4,5,-5], articulations:"mix"}
],
lignes:[
 {t:"Rock, rondes et blanches : fondamentale et quinte, en C, G ou D", style:"rock", formules:1, armures:[0,1,2], zone:"bas"},
 {t:"Rock, noires : fondamentale, quinte, octave, en C, G, D ou A", style:"rock", formules:2, armures:[0,1,2,3], zone:"bas"},
 {t:"Country, blanches : le two-beat (fondamentale et quinte), en C, G ou D", style:"country", formules:1, armures:[0,1,2], zone:"bas"},
 {t:"Reggae, noires et silences, en C, G ou F", style:"reggae", formules:1, armures:[0,1,-1], zone:"bas"},
 {t:"Disco, noires : fondamentale et octave, en C, G ou F", style:"disco", formules:1, armures:[0,1,-1], zone:"bas"},
 {t:"Jazz à la blanche (two-feel), en C, F ou B♭", style:"jazz", formules:1, armures:[0,-1,-2], zone:"bas"},
 {t:"Rock, la pompe en croches, jusqu'à 3 altérations", style:"rock", formules:3, armures:[0,1,2,3,-1,-2], zone:"bas"},
 {t:"Country, noires : fondamentale, quinte en dessous et tierce, en C, G, D ou A", style:"country", formules:2, armures:[0,1,2,3], zone:"bas"},
 {t:"Reggae, croches : fondamentale, tierce, quinte, en C, G, F ou D", style:"reggae", formules:2, armures:[0,1,-1,2], zone:"bas"},
 {t:"Jazz, walking en noires (arpèges et gamme), en C, F ou B♭", style:"jazz", formules:2, armures:[0,-1,-2], zone:"bas"},
 {t:"Funk, croches et silences, le premier temps et l'octave, en C, G ou F", style:"funk", formules:1, armures:[0,1,-1], zone:"bas"},
 {t:"Disco, les octaves en croches, jusqu'à 2 altérations", style:"disco", formules:2, armures:[0,1,-1,2,-2], zone:"bas"},
 {t:"Rock, octaves, notes de passage et syncopes, jusqu'à 3 altérations", style:"rock", formules:4, armures:[0,1,2,3,-1,-2,-3], zone:"bas"},
 {t:"Country, walk-ups vers l'accord suivant, jusqu'à 3 dièses ou 1 bémol", style:"country", formules:3, armures:[0,1,2,3,-1], zone:"bas"},
 {t:"Reggae, lignes mélodiques avec octave et valeurs pointées, jusqu'à 2 altérations", style:"reggae", formules:3, armures:[0,1,-1,2,-2], zone:"bas"},
 {t:"Jazz, walking avec notes d'approche chromatiques, jusqu'à 3 bémols", style:"jazz", formules:3, armures:[0,-1,-2,-3], zone:"bas"},
 {t:"Funk, doubles croches et syncopette, en C, G, F ou D", style:"funk", formules:2, armures:[0,1,-1,2], zone:"bas"},
 {t:"Disco, octaves, silences et notes de passage, jusqu'à 3 altérations", style:"disco", formules:3, armures:[0,1,-1,2,-2,3,-3], zone:"bas"},
 {t:"Rock au milieu du manche (sans corde à vide), toutes les formules, jusqu'à 4 altérations", style:"rock", formules:4, armures:[0,1,2,3,4,-1,-2,-3,-4], zone:"milieu"},
 {t:"Country, la ligne qui roule en croches, jusqu'à 4 dièses ou 2 bémols", style:"country", formules:4, armures:[0,1,2,3,4,-1,-2], zone:"bas"},
 {t:"Reggae, triolets et doubles croches, jusqu'à 3 altérations", style:"reggae", formules:4, armures:[0,1,-1,2,-2,3,-3], zone:"bas"},
 {t:"Funk, ghost notes, jusqu'à 2 altérations", style:"funk", formules:3, armures:[0,1,-1,2,-2], zone:"milieu"},
 {t:"Disco, doubles croches au milieu du manche, jusqu'à 3 altérations", style:"disco", formules:4, armures:[0,1,-1,2,-2,3,-3], zone:"milieu"},
 {t:"Jazz, walking avec croches swing et triolets, jusqu'à 4 bémols", style:"jazz", formules:4, armures:[0,-1,-2,-3,-4,1], zone:"bas"},
 {t:"Funk, doubles croches en continu et chromatismes, jusqu'à 3 altérations", style:"funk", formules:4, armures:[0,1,-1,2,-2,3,-3], zone:"milieu"},
 {t:"Jazz au milieu du manche, toutes les formules, dans toutes les tonalités jusqu'à 5 altérations", style:"jazz", formules:4, armures:[0,1,-1,2,-2,3,-3,4,-4,5,-5], zone:"milieu"}
]};
