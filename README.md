# 🌍 Guidetour – [Voir le site en ligne](https://thierryadan.github.io/guidetour/)

**Lien du site : https://thierryadan.github.io/guidetour/** (fonctionne sur ordinateur et sur téléphone)

---

Salut ! Voici où on en est sur le projet final (Création de contenu web).

LE PROJET
Un site web de voyage avec un globe 3D qu'on peut tourner. On clique sur un pays (ou on le cherche dans une barre de recherche) et ça affiche sa fiche : infos du pays, hôtels et restos pas chers, avis, et des liens pour des billets d'avion. On voulait aussi une petite IA pour poser des questions, mais c'est un extra.
Outils : Figma pour le design (Zak s'en occupe), VS Code pour le code (HTML, CSS, JavaScript), GitHub pour l'organisation.

CE QUI EST FAIT
- Le dépôt GitHub guidedtour contient la structure du projet : index.html, css/style.css, js/globe.js, data/pays.json.
- Le globe 3D est en place avec la librairie globe.gl. On peut le tourner et cliquer sur un pays.
- J'ai créé ma carte « Créer le globe 3D interactif » dans le tableau du projet.

EN COURS (sur mon ordi, pas encore sur GitHub)
- La fiche pays qui s'affiche au clic


Zak : Bonjour ! Je veux que tu me crées une page web (HTML + CSS + un peu de
JavaScript) à partir de mon projet Figma, que je te donne avec ce message.

PROJET : Guidetour (slogan : « we make it easier »)

PAGE D'ACCUEIL : ce que je veux

  ┌──────────────────────────────┐
  │   fond (image plein écran)   │
  │     Cliquez sur le logo      │
  │              ↓               │
  │         ┌────────┐           │
  │         │  LOGO  │  ← seul, au centre de la page
  │         └────────┘           │
  └──────────────────────────────┘

1. Au départ : seulement le fond et le logo, centré au milieu de la page.
   Aucun autre élément visible.

2. Au-dessus du logo : un texte « Cliquez sur le logo » avec une flèche
   qui pointe vers le logo (la flèche peut rebondir doucement).

3. Quand je clique sur le logo :
   - le texte et la flèche disparaissent ;
   - un anneau apparaît autour du logo et tourne en continu autour de lui.

4. L'anneau est divisé en 4 parties, avec ces mots :
   recherche | avis | hotels | billets

5. Quand mon curseur est sur l'une des 4 parties :
   - l'anneau arrête de tourner ;
   - la partie survolée change de couleur.
   Quand le curseur quitte la partie, l'anneau recommence à tourner.

6. Quand je clique sur une partie, elle m'envoie vers une autre page :
   recherche.html, avis.html, hotels.html, billets.html
   (ces pages seront à déterminer plus tard).

DESIGN
- Utilise les images, les couleurs et les polices de mon Figma.
- Logo : bleu marin, vagues vert et bleu, feuille, mascotte.

CE QUE J'ATTENDS DE TOI
- Des fichiers séparés : index.html et style.css (JavaScript simple).
- Du code commenté et facile à comprendre, avec des explications par étapes.
- Une page qui s'adapte aussi aux petits écrans.
- lien de la page principal: file:///C:/Users/Lenovo/OneDrive/Desktop/projet/index.html


## Organisation des dossiers

```
guidedtour/
├── maquette-figma/        ← page d'accueil faite à partir du Figma (Zak)
│   ├── index.html         logo au centre + anneau qui tourne (recherche | avis | hotels | billets)
│   ├── style.css
│   └── images/
│       ├── fond.png
│       └── logo.png
├── site/                  ← partie du site déjà codée (globe 3D)
│   ├── recherche.html     globe + barre de recherche + fiche pays
│   ├── css/style.css
│   ├── js/globe.js        globe, fiche en onglets, avis, favoris
│   ├── js/menu.js         menu latéral (logo + anneau)
│   ├── images/logo.png
│   └── data/pays.json
└── README.md
```

- Pour voir l'accueil de Zak : ouvrir `maquette-figma/index.html`.
- Le site complet : ouvrir `site/recherche.html` avec **Live Server** (clic droit → Open with Live Server).

### Ce que fait le site (`site/`)

- Menu à gauche (logo + anneau de la maquette, aux couleurs du site) : « recherche » place le curseur dans la barre ; « hotels », « avis » et « billets » ouvrent l'onglet correspondant de la fiche du pays choisi
- Globe 3D qui tourne tout seul et s'arrête quand une fiche est ouverte
- Survol d'un pays : il se soulève et change de couleur ; les pays qui ont une fiche complète sont en bleu
- Clic ou recherche (nom en français ou en anglais, avec suggestions) : le globe tourne vers le pays et la fiche s'ouvre
- Bouton « Surprends-moi » : un pays au hasard
- Fiche en onglets : Infos, Hôtels, Restos, Avis, Vols
- Avis avec note moyenne et formulaire (enregistré dans le navigateur)
- Lien Google Flights vers la capitale du pays
- Favoris (étoile dans la fiche), affichés sous la barre de recherche
- Fermeture avec ✕ ou Échap ; affichage adapté au téléphone

***Présentation powerpoint*** (Adam)
### Démarche de conception de la présentation

1. **Revoir le processus et les outils**  
   J’ai repris les étapes du projet depuis le début afin de rafraîchir mes connaissances et de mieux comprendre les outils utilisés. Cette recherche m’a demandé beaucoup de temps.

2. **Rassembler les éléments théoriques**  
   Avec l’aide d’une intelligence artificielle, j’ai regroupé les notions théoriques pertinentes et les ai examinées une par une.

3. **Organiser les sujets à traiter**  
   J’ai ensuite structuré les différents aspects qui devaient être abordés dans la présentation afin de construire un contenu cohérent.

4. **Choisir la plateforme**  
   Après avoir préparé le contenu, j’ai réfléchi à la plateforme la mieux adaptée à sa présentation. J’ai choisi PowerPoint.

5. **Recueillir un avis sur le contenu**  
   J’ai appelé Zaki pour discuter des points théoriques et lui demander son point de vue. Sohaib et Thierry n’étaient malheureusement pas disponibles à ce moment-là.

6. **Réfléchir au design**  
   J’ai choisi une direction visuelle qui corresponde au caractère moderne de l’outil et à l’objectif de présenter le projet de manière convaincante.

7. **Créer les diapositives**  
   J’ai commencé à réaliser la présentation dans PowerPoint et j’ai donné accès au fichier à Claude pour qu’il puisse y apporter des modifications.

8. **Peaufiner la présentation**  
   Enfin, j’ai demandé à Claude de réviser le résultat, notamment la mise en page, l’alignement des éléments et les erreurs de français.
      
10. **Préparer le compte rendu pour la documentation de l’équipe**  
   Avant d’ajouter mon processus à la documentation de l’équipe, j’ai demandé à ChatGPT de bien organiser les étapes de mon travail afin de les présenter de façon claire et dans le bon ordre.
