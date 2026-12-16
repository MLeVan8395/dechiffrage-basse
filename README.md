# Déchiffrage Basse

Une appli gratuite de **déchiffrage pour bassistes** : lecture de notes en clé de Fa, lecture de grilles d'accords en notation rythmique et lignes de basse dans six styles (rock, country, reggae, funk, disco, jazz), toujours au métronome.

C'est la petite sœur de [Déchiffrage Guitare](https://mlevan8395.github.io/lecture-guitare/), conçue pour les élèves de basse musiques actuelles et jazz en conservatoire. Basse 4 cordes.

👉 **Utiliser l'appli :** https://mlevan8395.github.io/dechiffrage-basse/

## Installer l'appli

- **Android** (Chrome) : ouvre le site, puis touche **Installer l'appli** en haut de la page, ou menu ⋮ → **Installer l'application**.
- **iPhone / iPad** (Safari) : bouton Partager → **Sur l'écran d'accueil**.
- **Ordinateur** (Chrome, Edge) : icône d'installation dans la barre d'adresse.

L'appli fonctionne ensuite **hors ligne**, son compris. Elle se met à jour toute seule à chaque ouverture avec une connexion.

## Ce qu'on y trouve

Chaque exercice se travaille de deux façons : par **niveaux** (une progression toute faite : 31 niveaux pour la lecture de notes, du Mi grave à vide, corde par corde, puis en 1re position, avant d'ajouter les altérations, les positions et les modulations ; 24 pour la lecture de grille ; 26 pour les lignes de basse) ou en **réglages libres**. Les styles arrivent au fil des niveaux : métronome seul au début, puis rock, country, reggae, funk, disco et jazz.

| Onglet | Contenu |
|---|---|
| **Lecture de notes** | Partition générée avec, en option, un accompagnement dans un style (rock, country, reggae, funk, disco ou jazz) : elle suit alors une grille d'accords écrite au-dessus de la portée. Motifs tirés de la Boîte à outils selon le niveau : gammes en groupes de 3 et 4, tierces alternées, arpèges brisés, quartes, approches chromatiques, enclosures. Partition en position, sur quelques cordes ou le long d'une corde (sur quelques cases), dans une tonalité (jusqu'à 5 dièses ou 5 bémols), avec modulations au relatif mineur et aux tons voisins, ou avec changements d'armure ; valeur rythmique la plus courte réglable (des rondes aux doubles croches), nombre d'attaques par mesure, intervalle maximal, articulations ; réponse affichée sur le manche |
| **Lecture de grille** | Une grille d'accords en notation rythmique (barres obliques), comme sur une partition de groupe, à partir des grilles de chaque style : l'élève construit sa ligne sur le rythme écrit (fondamentale, quinte, octave, notes de l'accord). Des rondes aux doubles croches (cellules funk), 1 accord pour 2 mesures, 1 par mesure ou 2 par mesure, 12 tonalités, articulations, ghost notes en option (débit continu, joué ou étouffé). Seuls la batterie et les accords accompagnent. Aide sur le manche : la fondamentale, ou les notes de l'accord (1, 3, 5, 7) dans une position d'un doigt par case |
| **Lignes de basse** | Des lignes fabriquées à partir de formules propres à chaque style, sur une grille d'accords écrite au-dessus de la portée : rock (de la ronde à la pompe en croches, octaves, syncopes), country (two-beat, walk-ups, croches), reggae (silences, lignes mélodiques, triolets), funk (syncopette, ghost notes, doubles croches), disco (octaves en croches, notes de passage, doubles croches), jazz (two-feel, walking, notes d'approche, croches swing). Quatre difficultés par style, 12 tonalités, bas ou milieu du manche. La batterie et les accords accompagnent ; la basse, c'est l'élève |
| **Partager** | QR code et lien vers l'appli, ou vers l'exercice en cours (même niveau ou mêmes réglages libres, même tempo) : en scannant le code, l'élève arrive directement sur l'exercice |

Tempo lent, moyen ou rapide, réglable de 5 en 5 ; croches droites ou swing, et clic sur 2 et 4 en option. Un bouton **Droitier / Gaucher** retourne le manche.

## Principes

- **Aucune donnée collectée.** Pas de compte, pas de publicité ; les réglages restent dans le navigateur.
- **Notation française** : notes seules en Do, Ré, Mi… ; accords et tonalités en lettres (C, Am7, « en G »).
- Les niveaux sont dans `contenu/niveaux.js` (lecture de notes, lecture de grille, lignes de basse), une ligne par niveau : on peut les modifier, en ajouter ou les déplacer sans toucher au code.
- Les formules et les grilles de chaque style sont dans `contenu/lignes.js` : on peut en ajouter sans toucher au code (le mode d'emploi est en tête du fichier).

## Crédits

- Glyphes musicaux de la partition (clé de Fa, altérations, silences) : tracés de la police GNU FreeFont (FreeSerif), utilisés selon son exception de police ; dièse, bémol et bécarre : police DejaVu Sans.
- Basse électrique (`sons/basse`) : échantillons de [Karoryfer Samples](https://www.karoryfer.com/karoryfer-samples), mis en forme par Nicholaus Brosowsky ([tonejs-instruments](https://github.com/nbrosowsky/tonejs-instruments)), licence [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/deed.fr). Fichiers raccourcis et convertis en mono.
- Batterie (`sons/batterie`) : Virtuosity Drums, domaine public ([CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.fr)).
- Contrebasse en pizzicato (`sons/contrebasse`) : [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE) de Versilian Studios, domaine public (CC0). Fichiers raccourcis, normalisés et convertis en mono.
- Le métronome, le pad et l'orgue sont des sons de synthèse fabriqués par l'appli.

## Licence

© 2026 Mickael Le Van, **tous droits réservés** (voir [`LICENSE`](LICENSE)). Reproduction, diffusion et usage commercial interdits sans autorisation écrite de l'auteur. Les éléments de tiers cités restent sous leur propre licence.
