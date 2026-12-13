import { Droplet, Sparkles, Wrench, Zap } from "lucide-react";

export const categories = [
  { id: "Plomberie", icon: Droplet, bg: "#eaf2ff", color: "#2563eb" },
  { id: "Électricité", icon: Zap, bg: "#fff3dc", color: "#b45309" },
  { id: "Ménage", icon: Sparkles, bg: "#e3f7ef", color: "#047857" },
  { id: "Bricolage", icon: Wrench, bg: "#f1ebfe", color: "#7c3aed" },
];

const avis = (auteur, texte, note = 5) => ({ auteur, texte, note });

// Données simulées : remplacent le back-end
export const providers = [
  {
    id: 1, nom: "Youssef El Amrani", metier: "Plombier", categorie: "Plomberie",
    note: 4.9, avis: 48, prix: 150, experience: 8, verifie: true, dispo: "today",
    photo: "/images/youssef.jpg",
    apropos: "J’interviens à Laayoune pour les fuites, les canalisations bouchées et le remplacement de robinetterie.",
    services: [{ nom: "Réparation de fuite", prix: 150 }, { nom: "Débouchage de canalisation", prix: 200 }],
    reviews: [
      avis("Salma B.", "Ponctuel, soigneux et très professionnel."),
      avis("Rachid M.", "La fuite a été réparée le jour même. Merci !"),
      avis("Amine T.", "Intervention rapide et prix correct."),
      avis("Houda K.", "Très sérieux, je le recommande.", 4),
    ],
  },
  {
    id: 2, nom: "Nadia Benali", metier: "Ménage à domicile", categorie: "Ménage",
    note: 4.8, avis: 36, prix: 120, experience: 5, verifie: false, dispo: "week",
    photo: "/images/nadia.jpg",
    apropos: "Je propose un ménage soigné à domicile à Laayoune : appartements, villas et fins de chantier.",
    services: [{ nom: "Ménage standard", prix: 120 }, { nom: "Grand ménage", prix: 250 }],
    reviews: [
      avis("Imane R.", "Maison impeccable, très agréable."),
      avis("Karima S.", "Travail rapide et soigné."),
      avis("Zineb A.", "Elle est arrivée à l’heure, merci !"),
    ],
  },
  {
    id: 3, nom: "Omar Aït Lahcen", metier: "Électricien", categorie: "Électricité",
    note: 4.9, avis: 29, prix: 180, experience: 6, verifie: false, dispo: "today",
    photo: "/images/omar.jpg",
    apropos: "Électricien à Laayoune : dépannage, installation de prises, luminaires et tableaux électriques.",
    services: [{ nom: "Dépannage électrique", prix: 180 }, { nom: "Installation de prises et luminaires", prix: 220 }],
    reviews: [
      avis("Mehdi L.", "Panne réglée en une heure."),
      avis("Sara E.", "Travail propre et explications claires."),
    ],
  },
  {
    id: 4, nom: "Hassan Lamrabet", metier: "Plombier", categorie: "Plomberie",
    note: 4.7, avis: 31, prix: 140, experience: 4, verifie: false, dispo: "week",
    photo: "/images/hassan.jpg",
    apropos: "Plombier pour robinetterie, chauffe-eau et sanitaires, disponible dans tout Laayoune.",
    services: [{ nom: "Remplacement de robinet", prix: 140 }, { nom: "Installation de chauffe-eau", prix: 300 }],
    reviews: [
      avis("Anas D.", "Chauffe-eau installé proprement."),
      avis("Leila F.", "Bon rapport qualité-prix.", 4),
    ],
  },
  {
    id: 5, nom: "Karim Idrissi", metier: "Bricoleur", categorie: "Bricolage",
    note: 4.6, avis: 22, prix: 100, experience: 7, verifie: false, dispo: "today",
    photo: "/images/karim.jpg",
    apropos: "Montage de meubles, fixation d’étagères et petits travaux de la maison.",
    services: [{ nom: "Montage de meubles", prix: 100 }, { nom: "Fixation et petits travaux", prix: 120 }],
    reviews: [
      avis("Yassine O.", "Meuble monté en un temps record."),
      avis("Fatima Z.", "Très serviable et soigneux.", 4),
    ],
  },
];
