/*
 * ===================================================================
 *  INFORMATIONS DU MARIAGE — c'est le SEUL fichier à modifier
 *  pour changer une date, une adresse, un texte ou un lien.
 * ===================================================================
 *
 *  Règles pour ne rien casser :
 *  - Le texte va toujours entre guillemets droits : "comme ceci".
 *  - Pour mettre une apostrophe dans un texte, rien de spécial :
 *    "l'église" fonctionne très bien entre guillemets doubles.
 *  - Pour mettre des guillemets DANS un texte, utilisez « » .
 *  - Chaque ligne d'une liste ou d'un bloc se termine par une virgule.
 *  - Une information inconnue reste "À COMPLÉTER" : elle n'est alors
 *    pas affichée sur le site.
 *
 *  Après modification : enregistrer, recharger la page dans le
 *  navigateur et vérifier le résultat.
 */

const SITE = {
  // Prénoms, dans l'ordre d'affichage
  couple: ["Elsa", "Arthur"],

  // Jour du mariage, au format AAAA-MM-JJ
  date: "2027-06-12",

  // Heure de la cérémonie, au format HH:MM (heure de Paris)
  heureCeremonie: "15:00",

  // Lieu affiché sur l'accueil, avant la ville. Mettre "" pour le retirer.
  lieuAccueil: "Mas Nouveau",

  // Ville affichée sur l'accueil
  ville: "Génolhac",
  codePostal: "30450",

  // Message affiché sur l'accueil tant que le site est en préparation.
  // Mettre "" pour le retirer.
  messageAccueil: "",

  // Message affiché dans les sections Programme, Se loger et Y aller
  // tant que leurs informations ne sont pas renseignées.
  messageAVenir: "Les informations arrivent bientôt.",

  // --- Sections Programme, Se loger, Y aller -------------------------

  // Programme, jour par jour. Pour chaque jour :
  //   jour   : texte affiché en titre (« Samedi 12 juin »)
  //   lieu   : texte affiché sous le jour
  //   etapes : liste de { heure: "HH:MM", un texte (« Début d'après-midi »)
  //            ou "" si pas d'heure, titre: "" }
  programme: [
    {
      jour: "Samedi 12 juin",
      lieu: "",
      etapes: [
        { heure: "Début d'après-midi", titre: "Cérémonie laïque" },
        { heure: "", titre: "Vin d'honneur" },
        { heure: "", titre: "Soirée" },
      ],
    },
    {
      jour: "Dimanche 13 juin",
      lieu: "",
      etapes: [
        { heure: "", titre: "Brunch" },
      ],
    },
  ],

  // Liste de { id: "", nom: "", type: "cérémonie" | "réception" |
  //   "hébergement" | "parking", adresse: "", lat: 0, lng: 0, infos: "",
  //   lienCarte: "" }
  // Les lieux sont affichés dans la section « Y aller », avec leur adresse
  // et un bouton « Itinéraire » vers lienCarte.
  // Dans l'adresse, \n passe à la ligne.
  lieux: [
    {
      id: "mas-nouveau",
      nom: "Le Mas Nouveau",
      type: "À COMPLÉTER",
      adresse: "Avenue Pierre Olivier\nLieu-dit Nouveau\n30450 Génolhac",
      lat: 44.3458885,
      lng: 3.9306348,
      infos: "",
      // Lien Google Maps du Mas
      lienCarte: "https://maps.app.goo.gl/UzYnEj7mjBVkP1jn8",
    },
  ],

  // Zoom de la carte de « Y aller » (plus grand = plus près).
  // La carte place un marqueur sur chaque lieu dont lat et lng sont remplis.
  zoomCarte: 12,

  // Rubriques de la section « Y aller », sous l'adresse du lieu.
  // Liste de { titre: "", texte: "", lien: "", texteLien: "" }
  // (lien et texteLien sont facultatifs)
  acces: [
    {
      titre: "En train (TER)",
      texte: "De Nîmes Centre jusqu'à Génolhac : 1 h 15.", // espaces insécables : « 1 h 15 » reste sur une ligne
    },
    {
      titre: "Covoiturage",
      texte: "Un tableur partagé pour proposer ou trouver une place en voiture.",
      lien: "https://drive.proton.me/urls/EZEMSR9GZR#MAQ0TW6d5wjY",
      texteLien: "Ouvrir le tableur",
    },
  ],

  // Hébergements, affichés dans la section « Se loger ».
  // Liste de { nom, lieu, adresse, description, distance, telephones: [],
  //   mail, site, lienCarte } — tout est facultatif sauf nom.
  hebergements: [
    {
      nom: "Gîte d'étape de Tourèves",
      lieu: "Génolhac",
      adresse: "Lieu-dit Tourèves, 30450 Génolhac",
      description: "Gîte d'étape et chambres d'hôtes",
      telephones: ["06 77 90 04 11"],
      mail: "toureves.contact@gmail.com",
      site: "https://gite-toureves.fr/",
      lienCarte: "https://maps.app.goo.gl/6xvUD5jJuViyoCcJ9",
    },
    {
      nom: "Le Temps des Cerises",
      lieu: "Génolhac",
      adresse: "14 avenue de la Libération, 30450 Génolhac",
      description: "5 grandes chambres d'hôtes avec piscine",
      distance: "3 km (7 min)",
      telephones: ["06 47 14 89 96"],
      mail: "letempsdescerisesgenolhac@gmail.com",
      site: "https://letempsdescerises-genolhac.fr/",
    },
    {
      nom: "Camping du Pont du Mas",
      lieu: "Génolhac",
      description: "Emplacements pour tente",
      distance: "7 km (10 min)",
      telephones: ["06 33 76 64 36"],
      mail: "lepontdumas.camping@gmail.com",
      site: "https://lepontdumas-camping.fr/",
      lienCarte: "https://maps.app.goo.gl/7JdYCtTqLQnT7DXy9",
    },
    {
      nom: "La Ribeyrette",
      lieu: "Chamborigaud",
      adresse: "45 rue de la Ribeyrette, 30530 Chamborigaud",
      description: "12 couchages en chambres d'hôtes, 16 couchages en gîte",
      distance: "12 km (20 min)",
      telephones: ["04 66 61 28 19"],
      mail: "laribeyrette@wanadoo.fr",
      site: "https://www.laribeyrette.com/fr",
    },
    {
      nom: "La Donzelenche",
      lieu: "Vialas",
      adresse: "3121 route du Luech, 48220 Vialas",
      description: "Gîte et chambres d'hôtes",
      distance: "10 km (18 min)",
      telephones: ["04 66 41 08 23"],
      mail: "mas@donzelenche.com",
      site: "https://www.donzelenche.com/fr/",
    },
    {
      nom: "Hôtel Lou Cante Perdrix",
      lieu: "La Vernarède",
      distance: "12 km (20 min)",
      telephones: ["04 66 61 50 30"],
      mail: "contact@canteperdrix.fr",
      site: "https://canteperdrix.fr/",
    },
    {
      nom: "Hébergements insolites",
      description: "« Châtaigne », cabane perchée, yourte, tipis, bulles, chalet",
      distance: "18 km (25 min)",
      telephones: ["06 28 34 54 62"],
      mail: "lemoulinduluech@gmail.com",
      site: "https://www.campingcevennes-atypique.com/",
    },
    {
      nom: "Le Mas des Vignes",
      lieu: "Génolhac",
      adresse: "30450 Génolhac",
      description: "Grand gîte rénové avec piscine naturelle",
      distance: "7 km (12 min)",
      telephones: ["06 73 23 04 45"],
      site: "https://lheurevide.com/reserver/",
    },
    {
      nom: "Camping la Châtaigneraie",
      lieu: "Génolhac",
      adresse: "30450 Génolhac",
      telephones: ["06 64 44 35 98", "04 66 61 44 29"],
      mail: "sandrine.bares30@orange.fr",
      site: "https://campinglachataigneraiedotfr.wordpress.com/",
    },
    {
      nom: "Mas de l'Ayrolle",
      description: "4 chambres, jacuzzi, jardin",
      distance: "10 min",
      telephones: ["06 81 95 98 69"],
    },
  ],

  // Section « Informations » : une ligne par information (texte libre)
  informations: [
    "La capacité d'accueil limitée du Mas nous contraint à organiser un mariage sans enfants, à l'exception des nourrissons allaités.",
    "N'hésitez pas à nous contacter si vous avez des questions.",
  ],

  // --- Pas encore affichés ------------------------------------------

  dressCode: "À COMPLÉTER",

  // Formulaire de confirmation de venue (Framaforms).
  // Tant que le lien est "À COMPLÉTER", la section et le bouton
  // « Répondre à l'invitation » restent cachés.
  rsvp: {
    // Lien public du formulaire Framaforms (https://framaforms.org/…)
    urlFormulaire: "https://framaforms.org/confirmer-votre-venue-1795362740",
    // Date limite de réponse, au format AAAA-MM-JJ
    dateLimite: "À COMPLÉTER",
  },

  cadeaux: {
    texte: "À COMPLÉTER",
    lien: "À COMPLÉTER",
  },

  // Liste de { question: "", reponse: "" }
  faq: [],

  // Liste de { nom: "", role: "", contact: "" } — seulement ce que vous acceptez de publier
  contacts: [],
};
