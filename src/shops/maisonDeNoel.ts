import type { ShopConfig } from '../types/shop';

/**
 * Boutique d'exemple 1 : Maison de Noël (/?shop=maison-de-noel)
 * Utilise le thème prédéfini "noel", les 4 gabarits de salle
 * (rotonde, alcove, galerie-lineaire, salle-ouverte) et le placement automatique des socles.
 */
export const MAISON_DE_NOEL_CONFIG: ShopConfig = {
  identite: {
    id: 'maison-de-noel',
    nom: 'Maison de Noël',
    slogan: "L'art d'illuminer l'hiver et la table des fêtes",
    langue: 'fr',
  },
  theme: {
    preset: 'noel',
  },
  architecture: {
    salles: [
      {
        id: 'sapin',
        nom: 'Rotonde du Sapin',
        theme: 'Ornements & couronnes',
        description:
          'Boules en verre soufflé, rubans de velours grenat et ornements dorés à la main.',
        gabarit: 'rotonde',
        couleurAccent: '#9E2A2B',
      },
      {
        id: 'veillée',
        nom: 'Alcôve des Veillées',
        theme: 'Lumières d’hiver',
        description:
          'Bougies parfumées au pin sylvestre et lanternes en laiton brossé.',
        gabarit: 'alcove',
        couleurAccent: '#D4AF37',
      },
      {
        id: 'table',
        nom: 'Galerie de la Table',
        theme: 'Arts de recevoir',
        description:
          'Porcelaine festive, carafes cristallines et porte-couteaux sculptés.',
        gabarit: 'galerie-lineaire',
        couleurAccent: '#17231C',
      },
      {
        id: 'atelier-cadeaux',
        nom: 'Pavillon des Cadeaux',
        theme: 'Coffrets choisis',
        description:
          'Éditions limitées et attentions délicates prêtes à offrir sous le sapin.',
        gabarit: 'salle-ouverte',
        couleurAccent: '#D4AF37',
      },
    ],
  },
  produits: [
    {
      id: 'noel-01',
      nom: 'Étoile Couronne Laiton',
      salle: 'sapin',
      image:
        "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%2317231C'/%3E%3Ccircle cx='200' cy='230' r='125' fill='none' stroke='%23D4AF37' stroke-width='8'/%3E%3Cpolygon points='200,125 224,196 298,196 238,240 260,312 200,268 140,312 162,240 102,196 176,196' fill='%23D4AF37'/%3E%3C/svg%3E",
      descriptionCourte:
        'Cimier étoilé en laiton léger martelé à la main pour coiffer le sapin.',
      prixIndicatif: '46 €',
      typeFormeRepli: 'sculpture',
      actions: [
        {
          type: 'whatsapp',
          label: 'Commander sur WhatsApp',
          phone: '+33612345678',
        },
        {
          type: 'affiliation',
          label: 'Voir sur Amazon',
          url: 'https://www.amazon.fr/s?k=etoile+sapin+laiton+doree',
        },
      ],
    },
    {
      id: 'noel-02',
      nom: 'Trio Boules Verre Soufflé',
      salle: 'sapin',
      image:
        "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%23F8F2E7'/%3E%3Ccircle cx='145' cy='240' r='58' fill='%239E2A2B' stroke='%23D4AF37' stroke-width='4'/%3E%3Ccircle cx='255' cy='275' r='64' fill='%23D4AF37'/%3E%3Ccircle cx='200' cy='170' r='48' fill='%2317231C' stroke='%23D4AF37' stroke-width='3'/%3E%3C/svg%3E",
      descriptionCourte:
        'Coffret de trois suspensions en verre soufflé rouge grenat, or antique et sapin.',
      prixIndicatif: '38 €',
      typeFormeRepli: 'vase',
      actions: [
        {
          type: 'affiliation',
          label: 'Voir le prix sur Amazon',
          url: 'https://www.amazon.fr/s?k=boules+noel+verre+souffle+or+rouge',
        },
        {
          type: 'whatsapp',
          phone: '+33612345678',
        },
      ],
    },
    {
      id: 'noel-03',
      nom: 'Bougie Écorce & Cannelle',
      salle: 'veillée',
      image:
        "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%2317231C'/%3E%3Crect x='135' y='210' width='130' height='165' rx='14' fill='%239E2A2B' stroke='%23D4AF37' stroke-width='4'/%3E%3Cpath d='M200 135 C215 162 215 186 200 198 C185 186 185 162 200 135 Z' fill='%23FFE094'/%3E%3C/svg%3E",
      descriptionCourte:
        'Cire végétale coulée dans un verre laqué grenat, 55 heures de diffusion épicée.',
      prixIndicatif: '42 €',
      typeFormeRepli: 'lampe',
      actions: [
        {
          type: 'whatsapp',
          phone: '+33612345678',
        },
      ],
    },
    {
      id: 'noel-04',
      nom: 'Lanterne Chalet Dorée',
      salle: 'veillée',
      image:
        "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%23EDE4D3'/%3E%3Crect x='130' y='165' width='140' height='210' rx='8' fill='none' stroke='%23D4AF37' stroke-width='10'/%3E%3Crect x='172' y='255' width='56' height='100' rx='6' fill='%23F8F2E7'/%3E%3Ccircle cx='200' cy='228' r='16' fill='%23FFE094'/%3E%3C/svg%3E",
      descriptionCourte:
        'Photophore architectural en métal doré avec verre biseauté pour rebord de cheminée.',
      prixIndicatif: '64 €',
      typeFormeRepli: 'lampe',
      actions: [
        {
          type: 'lien',
          label: 'Commander en ligne',
          url: 'https://www.amazon.fr/s?k=lanterne+doree+noel+laiton',
        },
      ],
    },
    {
      id: 'noel-05',
      nom: 'Carafe Flocon Cristal',
      salle: 'table',
      image:
        "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%23F8F2E7'/%3E%3Cpath d='M172 120 H228 L216 195 L268 370 H132 L184 195 Z' fill='%23FFFFFF' stroke='%23D4AF37' stroke-width='4'/%3E%3C/svg%3E",
      descriptionCourte:
        'Carafe à décanter gravée de motifs givrés, livrée avec son bouchon taillé.',
      prixIndicatif: '85 €',
      typeFormeRepli: 'vase',
      actions: [
        {
          type: 'affiliation',
          url: 'https://www.amazon.fr/s?k=carafe+cristal+gravee+noel',
        },
      ],
    },
    {
      id: 'noel-06',
      nom: 'Assiettes Festives Or',
      salle: 'table',
      image:
        "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%2317231C'/%3E%3Ccircle cx='200' cy='250' r='125' fill='%23F8F2E7' stroke='%23D4AF37' stroke-width='10'/%3E%3Ccircle cx='200' cy='250' r='82' fill='none' stroke='%239E2A2B' stroke-width='3'/%3E%3C/svg%3E",
      descriptionCourte:
        'Service de 4 assiettes en porcelaine ivoire à filet d’or véritable.',
      prixIndicatif: '96 €',
      typeFormeRepli: 'horloge',
      actions: [
        {
          type: 'whatsapp',
          phone: '+33612345678',
        },
      ],
    },
    {
      id: 'noel-07',
      nom: 'Coffret Thé d’Hiver',
      salle: 'atelier-cadeaux',
      image:
        "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%23EDE4D3'/%3E%3Crect x='110' y='150' width='180' height='220' rx='16' fill='%239E2A2B' stroke='%23D4AF37' stroke-width='6'/%3E%3Cline x1='200' y1='150' x2='200' y2='370' stroke='%23D4AF37' stroke-width='10'/%3E%3Cline x1='110' y1='255' x2='290' y2='255' stroke='%23D4AF37' stroke-width='10'/%3E%3C/svg%3E",
      descriptionCourte:
        'Boîte collector renfermant un thé noir aux agrumes confits et cardamome.',
      prixIndicatif: '34 €',
      typeFormeRepli: 'diffuseur',
      actions: [
        {
          type: 'lien',
          label: 'Offrir ce coffret',
          url: 'https://www.amazon.fr/s?k=coffret+the+noel+epices',
        },
        {
          type: 'whatsapp',
          phone: '+33612345678',
        },
      ],
    },
    {
      id: 'noel-08',
      nom: 'Calendrier Boîte Musique',
      salle: 'atelier-cadeaux',
      image:
        "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%2317231C'/%3E%3Crect x='100' y='130' width='200' height='240' rx='12' fill='%23F8F2E7' stroke='%23D4AF37' stroke-width='6'/%3E%3Ccircle cx='200' cy='250' r='55' fill='%23D4AF37'/%3E%3C/svg%3E",
      descriptionCourte:
        'Coffret musical en bois laqué illustré à l’or fin, mécanisme à remontoir manuel.',
      prixIndicatif: '72 €',
      typeFormeRepli: 'cadre',
      actions: [
        {
          type: 'affiliation',
          url: 'https://www.amazon.fr/s?k=boite+musique+noel+bois',
        },
      ],
    },
  ],
  textes: {
    boutonEntrer: 'Entrer dans la Maison de Noël',
    boutonAchat: 'Voir le prix sur Amazon',
    mentionLegaleAffiliation:
      'Liens partenaires et commandes directes vérifiées. En tant que Partenaire Amazon, je réalise un bénéfice sur les achats remplissant les conditions requises.',
    boutonAccueil: 'Hall d’hiver',
    boutonTousProduits: 'Catalogue fêtes',
    titreHall: 'Hall des Fêtes',
    descriptionHall:
      'Quatre salons hivernaux pour composer une table et un sapin inoubliables.',
    chargement: 'Préparation des salons d’hiver',
    produitPrecedent: 'Création précédente',
    produitSuivant: 'Création suivante',
    fermerFiche: 'Fermer la fiche',
    sonActif: 'Couper la musique ambiante',
    sonInactif: 'Activer la musique ambiante',
    pleinEcranActif: 'Quitter le plein écran',
    pleinEcranInactif: 'Passer en plein écran',
  },
};
