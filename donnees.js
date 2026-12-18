/* ==========================================================
   À MODIFIER  ·  coordonnées, créations et photos d'atelier
   Ce fichier sert à la fois à la page d'accueil et aux pages
   de chaque création (creation.html).
   Pour une photo à vous, mettez le fichier dans "images"
   et écrivez par exemple  image: "images/chaise-1.jpg"
   ========================================================== */
const CONTACT = {
  email: "contact@votre-domaine.fr",
  telephone: "06 00 00 00 00",
  instagram: "valeries.workshop",
  lieu: "Visite sur rendez‑vous"
};

/* id : nom court de la page (lettres minuscules et tirets, sans accent), unique
   categorie : "chaise" ou "fauteuil"
   detail : une ligne, affichée sous la photo sur la page d'accueil
   description : le texte complet de la page de la création
   prix : laissez "" pour afficher « Prix sur demande »
   cadrage : partie de la photo gardée dans le carré ("50% 50%" = centre, "50% 85%" = plus bas) */
const CREATIONS = [
  { id:"chaise-velours-bleu", titre:"Chaise velours bleu", categorie:"chaise", detail:"Bois peint en blanc, assise en velours bleu roi",
    description:"Une chaise à la structure en bois peinte en blanc, dont l'assise a été entièrement regarnie puis recouverte d'un velours bleu roi. Le contraste entre le blanc et le bleu lui donne une allure à la fois classique et lumineuse.",
    prix:"", vendu:false, image:"images/creations/chaise-velours-bleu.jpg", cadrage:"50% 85%" },
  { id:"fauteuil-ceruse", titre:"Fauteuil cérusé", categorie:"fauteuil", detail:"Dossier en velours beige, assise en tissu à motifs",
    description:"Un fauteuil au bois cérusé, qui laisse apparaître le veinage. Le dossier est habillé d'un velours beige tout doux, et l'assise d'un tissu à motifs qui apporte une touche de fantaisie.",
    prix:"", vendu:false, image:"images/creations/fauteuil-velours-beige.jpg", cadrage:"50% 80%" },
  { id:"fauteuil-losanges", titre:"Fauteuil à losanges", categorie:"fauteuil", detail:"Tissu à losanges noir et blanc, finition clous",
    description:"Un fauteuil recouvert d'un tissu graphique à losanges noir et blanc. Le pourtour est souligné d'une finition à clous posés un à un, à la main.",
    prix:"", vendu:false, image:"images/creations/fauteuil-losanges.jpg", cadrage:"50% 60%" },
  { id:"chaise-velours-vert", titre:"Chaise velours vert", categorie:"chaise", detail:"Bois clair, assise et dossier en velours vert",
    description:"Une chaise en bois clair dont l'assise et le dossier ont été regarnis et recouverts d'un velours vert profond, chaleureux et agréable au toucher.",
    prix:"", vendu:false, image:"images/creations/chaise-velours-vert.jpg", cadrage:"50% 85%" },
  { id:"fauteuil-cabriolet", titre:"Fauteuil cabriolet", categorie:"fauteuil", detail:"Assise en tissu noir et blanc à motifs",
    description:"Un fauteuil cabriolet, reconnaissable à son dossier galbé. Son assise est recouverte d'un tissu noir et blanc à motifs, qui modernise sa silhouette classique.",
    prix:"", vendu:false, image:"images/creations/fauteuil-cabriolet.jpg", cadrage:"50% 70%" },
  { id:"fauteuil-fleuri", titre:"Fauteuil fleuri", categorie:"fauteuil", detail:"Bois clair, tissu à fleurs pastel",
    description:"Un fauteuil en bois clair habillé d'un tissu à fleurs aux couleurs pastel, pour une ambiance douce et champêtre.",
    prix:"", vendu:false, image:"images/creations/fauteuil-fleuri.jpg", cadrage:"50% 40%" },
  { id:"tabouret-garni", titre:"Tabouret garni", categorie:"tabouret", detail:"Garniture traditionnelle en toile de jute, piquée à la main",
    description:"Un tabouret dont la garniture a été refaite dans les règles de l'art traditionnel : toile de jute et piqûres réalisées à la main pour une assise ferme et durable.",
    prix:"", vendu:false, image:"images/creations/tabouret-garni.jpg", cadrage:"50% 50%" }
];

/* Photos du carrousel « La restauration » (dans l'ordre d'affichage) */
const ATELIER = [
  { image:"images/carrousel/01-arrivee.jpg", legende:"Un fauteuil à son arrivée à l'atelier" },
  { image:"images/carrousel/02-carcasse.jpg", legende:"La carcasse mise à nu, premières sangles" },
  { image:"images/carrousel/03-sanglage.jpg", legende:"Le sanglage croisé de l'assise" },
  { image:"images/carrousel/04-crin.jpg", legende:"La garniture en crin végétal" },
  { image:"images/carrousel/05-toile-epinglee.jpg", legende:"La toile épinglée avant la couture" },
  { image:"images/carrousel/06-garniture-jute.jpg", legende:"Une assise garnie de toile de jute" },
  { image:"images/carrousel/07-fils-de-piqure.jpg", legende:"Les fils de piqûre, prêts à être tirés" },
  { image:"images/carrousel/08-arete-piquee.jpg", legende:"Une arête piquée à la main" }
];
/* ===== Fin des modifications ===== */
