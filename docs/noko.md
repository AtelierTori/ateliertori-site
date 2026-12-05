# Noko — guide d'utilisation

**Noko** est l'outil gratuit d'[Atelier Tori](https://www.ateliertori.com) pour les menuisiers et ébénistes : à partir d'un projet 3D (SolidCraft, FBX, SketchUp…), il produit une **fiche de débit**, un **calepinage** des panneaux, un aperçu 3D, un **PDF** et des fiches pour les **prestataires de découpe**.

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
10. [Exports : PDF et prestataires](#exports--pdf-et-prestataires)
11. [Enregistrer et rouvrir un projet (.noko)](#enregistrer-et-rouvrir-un-projet-noko)
12. [Sur téléphone](#sur-téléphone)
13. [Questions fréquentes](#questions-fréquentes)
14. [Contribuer à la documentation](#contribuer-à-la-documentation)

---

## Vue d'ensemble

Le fonctionnement tient en cinq étapes :

1. **Prépare** ton modèle 3D : **chaque pièce doit avoir un matériau** (même provisoire), voir [Les matériaux](#les-matériaux).
2. **Ouvre** le projet (glisser-déposer d'un fichier `.sc`, `.fbx`, `.skp` ou `.noko`) : la fiche de débit et le calepinage sortent tout de suite.
3. **Vérifie** la fiche de débit : pièces, matières, sens du fil, chants à plaquer, observations.
4. **Renseigne** les panneaux dont tu disposes (ou que tu peux acheter) : le calepinage s'ajuste automatiquement.
5. **Exporte** le PDF et/ou la fiche pour ton prestataire. Si tu le souhaites, **enregistre** le projet en `.noko` pour le rouvrir plus tard avec tous les réglages que tu as modifiés dans Noko.

L'écran se compose de fenêtres (cartes) : *Paramètres*, *Aperçu 3D*, *Synthèse*, *Matières en stock*, *Fiche de débit* et *Calepinage*. Chaque modification recalcule le reste immédiatement.

## Démarrer : l'écran d'accueil

Au lancement, une zone en pointillés invite à **glisser-déposer** ton projet, ou à cliquer sur le bouton <img src="img/icones/open.svg" width="22" height="22" alt="" align="center"> **Ouvrir un fichier** pour choisir un fichier `.sc` (SolidCraft), `.fbx`, `.skp` (SketchUp) ou `.noko` (projet Noko).

> **Version bêta :** Noko lit pour l'instant un modèle 3D et en tire la fiche de débit et le calepinage. La saisie libre de pièces et de matériaux à la main, et la matériauthèque personnelle, sont mises de côté : elles pourront revenir selon les contributions et les retours sur le projet.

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

**Noko ne fonctionne que si chaque pièce a un matériau dans le modèle 3D.** Il n'a pas besoin d'être définitif, mais chaque pièce doit correspondre à un **type de matière** (panneau, massif…) : c'est lui qui permet de sortir la fiche de débit et le calepinage tout de suite.

- **Matériau manquant :** si des pièces n'ont aucun matériau, Noko **n'importe pas le fichier** et l'écrit en rouge sous le bouton « Ouvrir un fichier », avec la liste des pièces concernées. Si un projet est déjà ouvert, il est conservé et le message s'affiche à l'écran. Ajoute un matériau à chaque pièce dans ton logiciel de 3D, puis réimporte le fichier.
- **Matériaux reconnus :** Noko **interprète le nom** de chaque matériau, sans tenir compte des accents, des majuscules, des tirets et des soulignés, en français comme en anglais et avec les abréviations courantes : « CP » ou « contreplaqué », « MDF » ou « médium », « plywood », « mélaminé », « Chêne », « Pin », « Birch »… Un mot de panneau l'emporte sur une essence (« CP chêne » est un panneau, « Chêne » est du massif). Le matériau est alors classé **panneau** ou **massif** automatiquement. La base couvre les essences courantes (chênes blanc, bleu, jaune, rouge, frênes, érable, sycomore, noyer américain / noyer US, douglas, pin, sapin…), leurs noms anglais et latins, et les panneaux (aggloméré, contreplaqué okoumé / peuplier, plaqués chêne ou frêne, latté, MDF…) ; les pluriels sont acceptés.
- **Matériaux non pris en compte :** un matériau qui n'a rien à voir avec le bois (verre, glace, miroir, métal, plastique, tissu, couleur comme « Noir »…) ou que Noko ne reconnaît pas est **exclu** de la fiche de débit, du calepinage et des exports. Il reste listé, en rouge avec un fantôme, pour t'alerter d'une éventuelle erreur d'affectation (voir [Matières en stock](#fenêtre--matières-en-stock) et [Fiche de débit](#fenêtre--fiche-de-débit)). Pour l'intégrer, renomme-le dans ton modèle 3D avec un nom de matière connu, puis réimporte.
- **FBX :** les accents des noms sont parfois perdus à l'export (« Ch_ne », « M_la ») ; Noko les retrouve. Une simple apparence du modeleur (« Steel – Satin », « FrontColor ») n'est pas un matériau.

## La barre du haut

| Élément | Rôle |
|---|---|
| <img src="img/icones/refresh.svg" width="22" height="22" alt="" align="center"> **Recharger le projet** | Relit le fichier d'origine pour mettre à jour le projet après une modification dans ton logiciel de 3D. |
| <img src="img/icones/open.svg" width="22" height="22" alt="" align="center"> **Ouvrir un fichier** | Ouvre un autre fichier. |
| <img src="img/icones/save.svg" width="22" height="22" alt="" align="center"> **Exporter** | Bouton vert : ouvre une fenêtre où tu renseignes **tes coordonnées** (société, contact, téléphone, e-mail, adresse) puis où tu choisis l'export : **Projet Noko** <img src="img/icones/buche.svg" width="16" height="16" alt="" align="center"> (fichier `.noko` qui contient tout le projet), **PDF** <img src="img/icones/pdf.svg" width="16" height="16" alt="" align="center">, **Dispano** ou **Jean Hue & Socoda** <img src="img/icones/xls.svg" width="16" height="16" alt="" align="center"> (fiches Excel). |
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
- **Perte** (en %, 25 par défaut) : perte supplémentaire sur le massif (défauts du bois, nœuds, chutes de débit), ajoutée au volume acheté pour l'estimation du prix. Elle ne modifie ni la fiche de débit ni les panneaux. Repère : 30 à 50 % de perte totale entre la planche brute et la pièce finie est courant en menuiserie.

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

**Estimation HT.** Pour les **panneaux**, Noko compte chaque feuille entière achetée, moins les **chutes réutilisables** (au moins 500 mm sur chaque côté) : la rive, les traits de scie et les petites chutes, que tu ne pourras pas revendre sur un autre projet, sont donc facturés au projet. Pour le **massif**, le volume est majoré de la **perte** réglée dans les Paramètres. Le tableau indique, par matière et épaisseur, la quantité comptée et le coût.

## Fenêtre : Matières en stock

Liste des panneaux et du massif **tirés du projet** : une ligne par matière, épaisseur et format. Tu n'en ajoutes ni n'en supprimes : la liste suit les pièces du modèle.

- **Renommer une matière** : modifie directement son nom dans la ligne. Toutes les pièces concernées prennent le nouveau nom dans la fiche de débit, et les pièces se regroupent si besoin.
- **Genre** : clique sur l'icône de la ligne (panneau <img src="img/icones/panneau.svg" width="18" height="18" alt="" align="center"> ou massif <img src="img/icones/massif.svg" width="18" height="18" alt="" align="center">) pour changer de genre d'une matière, par exemple pour un nom que Noko n'a pas su classer.
- **Panneaux** : **longueur** et **largeur** (le format acheté), **quantité** (vide = stock illimité), **sens du fil** et **prix HT** au m². L'**épaisseur n'est pas modifiable** : elle vient des pièces. Le prix se règle **par matière et par épaisseur**. Un panneau dont toutes les pièces sont masquées (œil) disparaît de cette liste, et le total HT est recalculé.
- **Sens du fil du panneau** : <img src="img/icones/fil-aucun.svg" width="18" height="18" alt="" align="center"> *aucun*, <img src="img/icones/fil-long.svg" width="18" height="18" alt="" align="center"> *long* ou <img src="img/icones/fil-court.svg" width="18" height="18" alt="" align="center"> *court*. Clique à nouveau sur l'option active pour revenir à « aucun ».
- Plusieurs formats peuvent exister pour une même matière : Noko les utilise au mieux. Les formats saisis sont mémorisés dans ton navigateur.
- **Massif** : il n'intervient pas dans le calepinage ; l'épaisseur du plot est l'épaisseur commerciale supérieure à l'épaisseur finie (voir les surcotes dans les Paramètres), non modifiable, et le prix se règle au m³, **par essence et par épaisseur de plot** (le frêne 27 mm et le frêne 80 mm ont chacun leur prix). Une essence dont toutes les pièces sont masquées disparaît de la liste.
- **Matière non prise en compte** (verre, couleur, matériau inconnu) : la ligne est en rouge avec un fantôme et non modifiable ; une infobulle explique qu'elle n'est prise en compte ni dans la fiche de débit, ni dans le calepinage.

### Chants

Dès qu'un chant est activé sur une pièce, un bloc **Chants** apparaît sous la liste des matières. Il définit les **types de chant** du projet, numérotés 1, 2, 3…

- Chaque type a un **type** (ABS, PVC, Bois, Stratifié, Mélaminé…), une **épaisseur**, un **coloris / essence** et un **prix HT au mètre linéaire**. Les champs Type et Épaisseur ouvrent une liste déroulante ; l'épaisseur proposée dépend du type choisi (chants courants du commerce : ABS 0,4 à 3 mm, PVC 1 et 2 mm, bois 0,6 à 2 mm, stratifié 0,55 à 3 mm).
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

**Ce qui se modifie, ce qui vient du modèle**
- Les **noms, quantités, dimensions et matières** viennent du modèle 3D : ils ne se saisissent pas dans la fiche. Pour les changer, modifie ton modèle puis **recharge le projet** (les réglages faits dans Noko sont reportés sur les pièces qui existent toujours). Seul le **nom d'une matière** se renomme, depuis [Matières en stock](#fenêtre--matières-en-stock).
- Se règlent dans la fiche : le **sens du fil**, les **chants**, les **observations** et l'**œil** (masquer).

**Pièces non prises en compte**
- Une pièce dont le matériau n'a rien à voir avec le bois, ou n'est pas reconnu, est **grisée en rouge** sur toute sa ligne, masquée (œil barré) et exclue de la fiche de débit du PDF, des exports et du calepinage. L'œil ne la réactive pas tant que le matériau reste inconnu. Une infobulle au survol l'explique : si une pièce apparaît ainsi, vérifie le matériau affecté dans ton modèle.

## Fenêtre : Calepinage

Pour chaque matière en panneau, Noko calcule le **placement des pièces sur les panneaux** en tenant compte de l'épaisseur de lame, de la rive, du sens du fil, de la rotation autorisée et de la largeur maximale des bandes (guide parallèle).

Les coupes sont toujours de type **guillotine** (de bord à bord). Noko essaie d'abord le classique « bandes dans la longueur, puis tranches », puis une guillotine **libre** : on peut couper d'abord en tranche, y sortir des pièces, puis continuer dans la longueur sur l'autre partie. La disposition libre n'est retenue que si elle économise des panneaux ou de la matière.

- Chaque **panneau** est dessiné avec ses pièces numérotées, ses chutes et son taux d'utilisation. Les traits indiquent le sens du fil du panneau.
- En-tête de panneau : dimensions, nombre de pièces, prix éventuel.
- Survoler un panneau ou une pièce la met en évidence dans l'aperçu 3D.
- Les pièces en **massif** n'entrent pas dans le calepinage : elles sont comptées en volume.



## Exports : projet, PDF et prestataires

Fenêtre **Exporter** : tes coordonnées sont enregistrées uniquement dans ton navigateur ; elles sont reprises sur les fiches prestataires, et le nom de la société apparaît en haut à gauche de chaque page du PDF.


- **Exporter le projet Noko** : voir la section suivante.
- **Exporter en PDF** : un dossier complet — page de garde (projet, client, date), fiche de débit, calepinage panneau par panneau, synthèse. La page de synthèse du PDF reprend celle de l'écran : chiffres clés, panneaux à acheter et tableau d'estimation HT (panneaux en m², massif en m³ avec la perte). Dans la fiche de débit, chaque pièce avec chants affiche la pastille numérotée de son type de chant, et le tableau « Matières à approvisionner » liste aussi les chants utilisés dans le projet (type, coloris, épaisseur).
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

**Puis-je utiliser Noko pour un projet qui n'est pas en 3D ?** Pas pour l'instant : la saisie libre de pièces est mise de côté. Elle pourra revenir selon les contributions et les retours sur le projet.

**Pourquoi mon fichier est-il refusé ?** Des pièces n'ont pas de matériau. Ajoute-en un à chaque pièce dans ton modèle 3D (même provisoire), puis réimporte (voir [Les matériaux](#les-matériaux)).

**Pourquoi une pièce est-elle grisée en rouge dans la fiche de débit ?** Son matériau (verre, couleur, nom inconnu…) n'est pas pris en compte : il n'apparaît ni dans les exports, ni dans le calepinage. Corrige le nom du matériau dans ton modèle si c'est une erreur.

## Contribuer à la documentation

Tu as écrit un tuto, une astuce, une capture annotée ou repéré une erreur ? Merci !

- Ouvre un [ticket](https://github.com/AtelierTori/ateliertori-site/issues) pour proposer un sujet ou signaler une erreur.
- Ou propose directement une modification de ce fichier (`docs/noko.md`) par *pull request* : modifie le fichier sur GitHub (icône crayon), puis « Propose changes ».
- Les tutoriels (texte, images, vidéo) peuvent être rattachés à ce guide sous forme de lien dans une section « Tutoriels de la communauté ».

### Tutoriels de la communauté

*(à venir — ajoute le tien !)*
