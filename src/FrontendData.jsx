import cvImage from './assets/cvImage.jpg'
import cvPdf from './assets/cvPDF.pdf'

export const competences = [
  "Diplômé d'une Licence en informatique",
  "Bac S, mention Très Bien",
  "Niveau Anglais C1 certifié par l'Université de Lille",
];

export const cv = {
  pdf: cvPdf,
  image: cvImage,
}


const matieresFortes = [
  "NSI / Technologie",
  "Mathématiques (dont Maths Expertes / Complémentaires)",
  "Anglais",
  "Physique-Chimie",
  "SVT",
];


export const annonces = [
  {
    titre: "Niveau Primaire",
    matieres: "Mes points forts sont les matières scientifiques et l’anglais, mais je suis compétent pour du soutien sur toute matière de Primaire.",
    tarif: { distanciel: 13, presentiel: 15 },
  },
  {
    titre: "Niveau Collège",
    matieres: "Mes points forts sont les matières scientifiques et l’anglais, mais je suis compétent pour du soutien sur toute matière de Collège.",
    tarif: { distanciel: 18, presentiel: 20 },
  },
  {
    titre: "Niveau Lycée",
    matieres: "En ce qui concerne le Lycée, pour vous garantir de la qualité, je préfère me spécialiser dans les matières que je maîtrise :",
    liste: matieresFortes,
    tarif: { distanciel: 18, presentiel: 20 }, //Marie du serv dit que je peux monter les prix pour le lycée, à voir
  },
  //TODO post-bac cf gensdeconfiance
];
