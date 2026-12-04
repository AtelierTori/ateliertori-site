# Noko — guide d'utilisation

**Noko** est l'outil gratuit d'[Atelier Tori](https://www.ateliertori.com) pour les menuisiers et ébénistes : à partir d'un projet 3D (SolidCraft, FBX…), il produit une **fiche de débit**, un **calepinage** des panneaux, un aperçu 3D, un **PDF** et des fiches pour les **prestataires de découpe**.

- Ouvrir l'outil : <https://www.ateliertori.com/tool/noko/>
- Signaler un bug ou proposer une idée : [issues GitHub](https://github.com/AtelierTori/ateliertori-site/issues)
- Tout fonctionne **dans ton navigateur** : tes fichiers ne sont envoyés nulle part.

## Logiciel libre

Noko est un **logiciel open source** : son code est public dans [ce dépôt](https://github.com/AtelierTori/ateliertori-site/tree/main/tool/noko). Tu peux le lire, le tester, proposer des améliorations ou t'en inspirer.

Si tu l'utilises ou le réutilises, merci de **citer Atelier Tori comme auteur** (nom et lien vers <https://www.ateliertori.com>).

> **Licence :** le code de Noko est publié sous [licence MIT](../tool/noko/LICENSE) : usage, copie, modification et redistribution libres, y compris commerciaux, à condition de conserver la mention « SARL Atelier Tori » et le texte de la licence. Le logo, le nom « Atelier Tori », les photographies et les textes du site n'en font pas partie et restent la propriété de SARL Atelier Tori (voir le [README](../README.md)).

> Ce guide est un travail en cours et il peut y avoir des écarts avec la dernière version de l'outil. Les corrections et les tutoriels sont les bienvenus (voir [Contribuer](#contribuer-à-la-documentation)).

---

## Sommaire

1. [Vue d'ensemble](#vue-densemble)
2. [Démarrer : l'écran d'accueil](#démarrer--lécran-daccueil)
3. [La barre du haut](#la-barre-du-haut)
4. [Fenêtre : Paramètres](#fenêtre--paramètres)
5. [Fenêtre : Aperçu 3D](#fenêtre--aperçu-3d)
6. [Fenêtre : Synthèse](#fenêtre--synthèse)
7. [Fenêtre : Matières en stock](#fenêtre--matières-en-stock)
8. [Fenêtre : Fiche de débit](#fenêtre--fiche-de-débit)
9. [Fenêtre : Calepinage](#fenêtre--calepinage)
10. [Fenêtre : Matériauthèque](#fenêtre--matériauthèque)
11. [Exports : PDF et prestataires](#exports--pdf-et-prestataires)
12. [Enregistrer et rouvrir un projet (.noko)](#enregistrer-et-rouvrir-un-projet-noko)
13. [Sur téléphone](#sur-téléphone)
14. [Questions fréquentes](#questions-fréquentes)
15. [Contribuer à la documentation](#contribuer-à-la-documentation)

---

## Vue d'ensemble

Le fonctionnement tient en quatre étapes :

1. **Ouvre** un projet (glisser-déposer d'un fichier `.sc`, `.fbx`, `.skp` ou `.noko`).
2. **Vérifie** la fiche de débit : pièces, matières, sens du fil, chants à plaquer, observations.
3. **Renseigne** les panneaux dont tu disposes (ou que tu peux acheter) : le calepinage s'ajuste automatiquement.
4. **Exporte** le PDF et/ou la fiche pour ton prestataire. Si tu le souhaites, **enregistre** le projet en `.noko` pour le rouvrir plus tard avec tous les réglages que tu as modifiés dans Noko.

L'écran se compose de fenêtres (cartes) : *Paramètres*, *Aperçu 3D*, *Synthèse*, *Matières en stock*, *Fiche de débit* et *Calepinage*. Chaque modification recalcule le reste immédiatement.

## Démarrer : l'écran d'accueil

Au lancement, une zone en pointillés invite à **glisser-déposer** ton projet. Trois boutons sont aussi disponibles :

| Bouton | Rôle |
|---|---|
| <img src="img/icones/open.svg" width="22" height="22" alt="" align="center"> **Ouvrir un fichier** | Choisir un fichier `.sc` (SolidCraft), `.fbx`, `.skp` (SketchUp) ou `.noko` (projet Noko). |
| <img src="img/icones/crayon.svg" width="22" height="22" alt="" align="center"> **Saisir les pièces à la main** | Démarrer sans modèle 3D et remplir la fiche de débit soi-même. |
| <img src="img/icones/massif.svg" width="22" height="22" alt="" align="center"> **Matériauthèque** | Gérer ta liste de matériaux (voir [plus bas](#fenêtre--matériauthèque)). |

### Formats acceptés

- **SolidCraft (`.sc`)** : c'est le format qui donne **les meilleurs résultats**. Les pièces, les matières et les **sous-ensembles** sont lus directement, tels que tu les as structurés dans SolidCraft.
- **FBX (`.fbx`)** : le modèle 3D est lu pour l'aperçu et les pièces. Un FBX ne connaît pas la notion de sous-ensemble : voir ci-dessous comment les obtenir.
- **SketchUp (`.skp`)** : Noko lit directement le fichier (tous les formats récents, de SketchUp 8 à 2026). **Chaque groupe ou composant posé dans le modèle devient une pièce**, et le premier groupe qui les contient devient un **sous-ensemble**. Les pièces posées à la racine, hors groupe, sont rangées en « 900 – Sans groupe ». Les matières sont celles que tu as appliquées dans SketchUp. Un fichier dont la géométrie est « à plat » (aucun groupe ni composant) ne peut pas être lu : Noko te le signale.
- **Projet Noko (`.noko`)** : un projet déjà enregistré dans Noko (les anciens `.tori` restent lisibles).

### Obtenir des sous-ensembles avec un FBX

Noko les déduit de la façon dont tu nommes et ranges tes objets avant l'export :

1. **Range tes pièces dans des groupes (composants)** : un groupe « Caisson_1 » devient un sous-ensemble. Ses copies numérotées automatiquement (« Caisson_1 », « Caisson_2 ») n'en forment qu'un.
2. **Ou numérote tes pièces** avec la centaine du sous-ensemble : `101_Joue`, `102_Traverse`, `201_Plateau`… La centaine donne le sous-ensemble (100, 200…).
3. Les pièces qui n'ont **ni numéro ni groupe** sont rangées dans « **900 – Sans groupe** ».

**Les noms de tes pièces ne sont jamais modifiés** (« Fond_3 », « charnière 80x45 » restent tels quels). Les pièces de mêmes dimensions et de même matière sont regroupées sur une seule ligne ; sans matière connue, elles ne se regroupent qu'une fois la matière renseignée dans Noko.

### Les matériaux

Il est **préférable d'affecter les matériaux directement dans le modèle 3D** : Noko les reconnaît alors tout seul s'ils correspondent à ceux de ta liste (voir la [Matériauthèque](#fenêtre--matériauthèque)). Ce n'est pas obligatoire : **tout reste éditable dans Noko**, ligne par ligne, dans la fiche de débit. Pour un FBX, une simple apparence du modeleur (« Steel – Satin ») n'est pas un matériau : Noko signale alors les matières à renseigner.

## La barre du haut

| Élément | Rôle |
|---|---|
| <img src="img/icones/refresh.svg" width="22" height="22" alt="" align="center"> **Recharger le projet** | Relit le fichier d'origine pour mettre à jour le projet après une modification dans ton logiciel de 3D. |
| <img src="img/icones/open.svg" width="22" height="22" alt="" align="center"> **Ouvrir un fichier** | Ouvre un autre fichier. |
| <img src="img/icones/save.svg" width="22" height="22" alt="" align="center"> **Exporter** | Bouton vert : ouvre une fenêtre où tu renseignes **tes coordonnées** (société, contact, téléphone, e-mail, adresse) puis où tu choisis l'export : **Projet Noko** <img src="img/icones/buche.svg" width="16" height="16" alt="" align="center"> (fichier `.noko` qui contient tout le projet), **PDF** <img src="img/icones/pdf.svg" width="16" height="16" alt="" align="center">, **Dispano** ou **Jean Hue & Socoda** <img src="img/icones/xls.svg" width="16" height="16" alt="" align="center"> (fiches Excel). |
| <img src="img/icones/massif.svg" width="22" height="22" alt="" align="center"> **Matériauthèque** | Ouvre la fenêtre de gestion des matériaux. |
| <img src="img/icones/github.svg" width="22" height="22" alt="" align="center"> **Retours & bugs** | Ouvre le suivi GitHub pour signaler un problème. |
| <img src="img/icones/trash.svg" width="22" height="22" alt="" align="center"> **Effacer** | Vide le projet en cours. |
| <img src="img/icones/sun.svg" width="22" height="22" alt="" align="center"> <img src="img/icones/moon.svg" width="22" height="22" alt="" align="center"> **Soleil / lune** | Bascule entre le mode clair et le mode sombre. |

Tant qu'aucun projet n'est ouvert, les boutons qui n'ont pas de sens sont masqués ou grisés.

## Fenêtre : Paramètres

Réglages généraux du projet.

**Informations générales**
- **Projet** : nom du projet (il sert aussi de nom aux fichiers exportés).
- **Client** : affiché sur la page de garde du PDF.
- **Date** : date du document.

**Panneaux**
- **Ép. lame** : épaisseur du trait de scie, retirée entre deux pièces dans le calepinage.
- **Rive** : bord de chaque panneau laissé inutilisé.
- **Surcote** : majoration ajoutée à la longueur et à la largeur finies de chaque pièce en panneau pour obtenir les dimensions de débit.
- **Type de coupe** : **Guillotine** (par défaut) coupe dans la longueur du panneau, puis dans sa largeur, ce qui est le plus simple à suivre à la scie ; **Libre** peut aussi couper d'abord en tranche puis continuer dans l'autre sens sur une partie seulement, et n'est retenue que si elle économise des panneaux ou de la matière. Clique sur le bouton pour changer ; le choix est mémorisé et enregistré dans le `.noko`.

**Massif**
- **Largeur** et **Longueur** : majorations ajoutées aux dimensions finies d'une pièce en bois massif.
- **Épaisseur** : épaisseur finie + cette valeur, arrondie à l'épaisseur commerciale supérieure la plus proche (18, 22, 27, 34, 41, 45, 54 mm…).

## Fenêtre : Aperçu 3D

Visualisation du projet, qui reprend les pièces et leurs couleurs.

- **Tourner** : clic gauche (ou un doigt) et glisser.
- **Déplacer** : clic droit (ou deux doigts).
- **Zoomer** : molette (ou pincer).
- **Recentrer** : double-clic.
- **Isométrique / perspective** <img src="img/icones/cube-iso.svg" width="18" height="18" alt="" align="center"> <img src="img/icones/persp.svg" width="18" height="18" alt="" align="center"> : bouton en bas à droite. La vue s'ouvre en perspective, avec une focale de 65 mm.
- **Couleurs par sous-ensemble / par matière** <img src="img/icones/ensembles.svg" width="18" height="18" alt="" align="center"> : second bouton, pour changer la façon de colorer les pièces.
- La **légende** indique la couleur de chaque sous-ensemble. Les pièces à fil montrent des filets pour indiquer le sens du fil.
- Quand tu survoles ou sélectionnes une ligne de la fiche de débit, la pièce correspondante est mise en évidence dans la vue.

## Fenêtre : Synthèse

Les fenêtres *Synthèse*, *Matières en stock* et *Fiche de débit* se replient avec la petite flèche en haut à droite.

Chiffres clés du projet : nombre de **pièces**, de **sous-ensembles** et de **matières**, puis, une fois le calepinage calculé, le nombre de **panneaux à acheter**, le **taux de matière utilisée** et, si tu as saisi des prix, le **total HT estimatif**.

## Fenêtre : Matières en stock

Liste des panneaux et du massif disponibles.

- Une ligne par matière, épaisseur et format : **longueur**, **largeur**, **épaisseur**, **quantité** (vide = stock illimité), **sens du fil** et **prix HT** (au m² pour les panneaux, au m³ pour le massif).
- **Sens du fil du panneau** : <img src="img/icones/fil-aucun.svg" width="18" height="18" alt="" align="center"> *aucun*, <img src="img/icones/fil-long.svg" width="18" height="18" alt="" align="center"> *long* ou <img src="img/icones/fil-court.svg" width="18" height="18" alt="" align="center"> *court*. Clique à nouveau sur l'option active pour revenir à « aucun ».
- Plusieurs formats peuvent exister pour une même matière : Noko les utilise au mieux. Les formats saisis sont mémorisés dans ton navigateur.
- **+ Ajouter un panneau** ajoute une ligne ; la croix retire une matière (ses lignes sont alors masquées dans la fiche de débit).
- **Massif** : il n'intervient pas dans le calepinage ; l'épaisseur du plot à utiliser est modifiable et le prix se règle au m³.

### Chants

Dès qu'un chant est activé sur une pièce, un bloc **Chants** apparaît sous la liste des matières. Il définit les **types de chant** du projet, numérotés 1, 2, 3…

- Chaque type a un **type** (ABS, PVC, Bois, Stratifié, Mélaminé…), une **épaisseur**, un **coloris / essence** et un **prix HT au mètre linéaire**. Les champs Type et Épaisseur ouvrent une liste déroulante ; l'épaisseur proposée dépend du type choisi.
- Un type auquel il manque le type ou l'épaisseur est signalé en rouge, et sa pastille porte un liseré rouge dans la fiche de débit.
- **Nouveau chant** ouvre la liste des types, crée la ligne puis propose les épaisseurs. Le projet repart d'une liste vide à chaque nouvel import ; un fichier `.noko` rouvre ses propres types.

## Fenêtre : Fiche de débit

Le cœur de l'outil : la liste de toutes les pièces, groupées par **sous-ensemble** (par exemple « 100 – Caisson 1 »).

**Bandeau de sous-ensemble**
- Numéro et nom du sous-ensemble, nombre de pièces.
- **Œil** <img src="img/icones/eye.svg" width="18" height="18" alt="" align="center"> <img src="img/icones/eye-off.svg" width="18" height="18" alt="" align="center"> : affiche ou masque tout le sous-ensemble (un sous-ensemble masqué n'apparaît ni dans le PDF ni chez les prestataires, et n'entre plus dans le calepinage).
- **Flèche** <img src="img/icones/chev.svg" width="18" height="18" alt="" align="center"> : plie ou déplie le sous-ensemble.

**Une ligne de pièce**
- **Rep** (repère), **Désignation**, **Qt** (quantité), **Matière** (l'icône indique panneau <img src="img/icones/panneau.svg" width="18" height="18" alt="" align="center"> ou massif <img src="img/icones/massif.svg" width="18" height="18" alt="" align="center">).
- **Long / Larg / Ép** : dimensions finies.
- **Long + / Larg + / Ép +** : dimensions de débit, avec les surcotes des paramètres.
- Quantité de matière : m³ pour le massif, m² pour les panneaux, mètres linéaires pour les chants.
- **Sens fil** : trois options — <img src="img/icones/fil-aucun.svg" width="18" height="18" alt="" align="center"> *libre* (rotation de 90° autorisée), <img src="img/icones/fil-long.svg" width="18" height="18" alt="" align="center"> *fil sens longueur*, <img src="img/icones/fil-court.svg" width="18" height="18" alt="" align="center"> *fil sens largeur*. Reclique sur l'option active pour revenir à « libre ».
- **Chants** : quatre boutons <img src="img/icones/ch-av.svg" width="18" height="18" alt="" align="center"> <img src="img/icones/ch-ar.svg" width="18" height="18" alt="" align="center"> <img src="img/icones/ch-g.svg" width="18" height="18" alt="" align="center"> <img src="img/icones/ch-d.svg" width="18" height="18" alt="" align="center"> **Av / Ar / G / D** à activer ou désactiver indépendamment. Av et Ar sont les deux côtés de la première cote, G et D les deux côtés de la seconde. Une **pastille numérotée** à droite des quatre boutons indique le type de chant de la pièce (clic : changer de type, créer un nouveau type, ou renseigner un type « à définir » dans Matières en stock). Les chants sont repris tels quels sur les fiches prestataires.
- **Observations** : texte libre, repris dans le PDF.
- **Œil** : masque la pièce (elle disparaît du PDF, des exports et du calepinage).
- Pour les **pièces en massif**, le sens du fil est *long* ou *court* ; il n'y a pas de chants.

**Ajouts manuels**
- **+ Ajouter une pièce** et **+ Ajouter du massif** permettent de compléter la fiche à la main.

## Fenêtre : Calepinage

Pour chaque matière en panneau, Noko calcule le **placement des pièces sur les panneaux** en tenant compte de l'épaisseur de lame, de la rive, du sens du fil, de la rotation autorisée et de la largeur maximale des bandes (guide parallèle).

Les coupes sont toujours de type **guillotine** (de bord à bord). Noko essaie d'abord le classique « bandes dans la longueur, puis tranches », puis une guillotine **libre** : on peut couper d'abord en tranche, y sortir des pièces, puis continuer dans la longueur sur l'autre partie. La disposition libre n'est retenue que si elle économise des panneaux ou de la matière.

- Chaque **panneau** est dessiné avec ses pièces numérotées, ses chutes et son taux d'utilisation. Les traits indiquent le sens du fil du panneau.
- En-tête de panneau : dimensions, nombre de pièces, prix éventuel.
- Survoler un panneau ou une pièce la met en évidence dans l'aperçu 3D.
- Les pièces en **massif** n'entrent pas dans le calepinage : elles sont comptées en volume.

## Fenêtre : Matériauthèque

Ta bibliothèque de matériaux (nom, densité…), accessible depuis l'accueil ou la barre du haut.

- Consulte et ajuste la liste des matériaux.
- **Liste d'origine** : remet la liste fournie par défaut.
- **Export .sc** : ajoute ces matériaux à un fichier SolidCraft, pour retrouver les mêmes noms dans ton logiciel de 3D. Les prix restent dans Noko.
- Une colonne **Chants** liste les chants courants (ABS 0,4 à 3 mm, PVC 1 et 2 mm, bois 0,6 à 2 mm, stratifié 0,55 à 3 mm, relevés chez les fabricants) avec leur prix HT au mètre linéaire ; ils servent de suggestions d'épaisseur dans le bloc Chants.
- Quand une matière d'une pièce n'est pas encore définie, cliquer sur son champ propose les matières déjà présentes dans Matières en stock (matière et épaisseur d'un coup).
- La croix en haut à droite ferme la fenêtre.

## Exports : projet, PDF et prestataires

Fenêtre **Exporter** : tes coordonnées sont enregistrées uniquement dans ton navigateur ; elles sont reprises sur les fiches prestataires, et le nom de la société apparaît en haut à gauche de chaque page du PDF.


- **Exporter le projet Noko** : voir la section suivante.
- **Exporter en PDF** : un dossier complet — page de garde (projet, client, date), fiche de débit, calepinage panneau par panneau, synthèse. Dans la fiche de débit, chaque pièce avec chants affiche la pastille numérotée de son type de chant, et le tableau « Matières à approvisionner » liste aussi les chants utilisés dans le projet (type, coloris, épaisseur).
- **Exporter prestataire** : une fiche Excel (.xlsx) au format attendu par le prestataire de découpe. Prestataires disponibles : **Dispano** et **Jean Hue & Socoda**. Les chants et les observations sont repris dans le fichier. Une seule désignation par ligne (celle de la première pièce d'un groupe de pièces identiques). La **référence du panneau** reste à compléter par tes soins, ainsi que celle du **chant** chez Dispano (les côtés plaqués sont marqués d'une croix). Chez **Jean Hue & Socoda**, la **lettre du chant** (F, G, N, B, E, T) est déduite du type et de l'épaisseur du chant choisi, et le coloris est repris ; Noko signale les correspondances approchées ou manquantes.

Le nom des fichiers reprend le nom du projet.

## Enregistrer et rouvrir un projet (.noko)

**Exporter le projet Noko** télécharge un fichier `nom-du-projet.noko`. Il contient tout : les pièces et leurs réglages (chants, sens du fil, lignes masquées), les panneaux en stock, les paramètres, la 3D et la position de la vue. Pour reprendre ton travail, glisse simplement ce fichier dans Noko.

Les anciens fichiers `.tori` restent lisibles.

## Sur téléphone

Noko est utilisable sur mobile :

- Le menu (trois traits) regroupe les boutons de la barre du haut ; le bouton soleil / lune reste accessible.
- L'**aperçu 3D** s'affiche en premier.
- Les listes sont **compactes** : chaque pièce tient sur une ligne (repère, nom, quantité, type de matière) ; touche la ligne pour la **déplier** et modifier tous ses réglages.
- Le calepinage n'est pas encore optimisé pour le téléphone.

## Questions fréquentes

**Mes fichiers sont-ils envoyés quelque part ?** Non, tout est calculé dans ton navigateur.

**Pourquoi mes formats de panneaux reviennent-ils tout seuls ?** Les formats saisis sont mémorisés dans ton navigateur ; vide les données du site pour les oublier.

**Un bouton d'export ne fait rien.** Recharge la page en vidant le cache, puis réessaie. Si le problème persiste, [ouvre un ticket](https://github.com/AtelierTori/ateliertori-site/issues) en précisant ton navigateur.

**Puis-je utiliser Noko pour un projet qui n'est pas en 3D ?** Oui, avec « Saisir les pièces à la main ».

## Contribuer à la documentation

Tu as écrit un tuto, une astuce, une capture annotée ou repéré une erreur ? Merci !

- Ouvre un [ticket](https://github.com/AtelierTori/ateliertori-site/issues) pour proposer un sujet ou signaler une erreur.
- Ou propose directement une modification de ce fichier (`docs/noko.md`) par *pull request* : modifie le fichier sur GitHub (icône crayon), puis « Propose changes ».
- Les tutoriels (texte, images, vidéo) peuvent être rattachés à ce guide sous forme de lien dans une section « Tutoriels de la communauté ».

### Tutoriels de la communauté

*(à venir — ajoute le tien !)*
