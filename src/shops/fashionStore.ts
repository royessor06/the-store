import type { ShopConfig } from '../types/shop';

/**
 * Boutique d'exemple 2 : Fashion Store — Atelier Monolithe (/?shop=fashion-store)
 * Utilise le thème prédéfini "mode", les gabarits galerie-lineaire, salle-ouverte,
 * alcove et rotonde, et combine lien boutique + commande WhatsApp.
 */
export const FASHION_STORE_CONFIG: ShopConfig = {
  identite: {
    id: 'fashion-store',
    nom: 'ATELIER MONOLITHE',
    slogan: 'Silhouettes épurées, matières nobles',
    langue: 'fr',
  },
  theme: {
    preset: 'mode',
  },
  architecture: {
    salles: [
      {
        id: 'tailoring',
        nom: 'Galerie Tailoring',
        theme: 'Manteaux & coupes',
        description:
          'Laine vierge double face, coupes architecturales et tombé impeccable.',
        gabarit: 'galerie-lineaire',
        couleurAccent: '#111111',
      },
      {
        id: 'maroquinerie',
        nom: 'Pavillon Cuir',
        theme: 'Sacs & petite maroquinerie',
        description:
          'Cuir pleine fleur tannage végétal et fermoirs minimalistes brossés.',
        gabarit: 'salle-ouverte',
        couleurAccent: '#D8C3B0',
      },
      {
        id: 'souliers',
        nom: 'Alcôve Souliers',
        theme: 'Bottes & derbies',
        description:
          'Cousu Goodyear sur semelles crantées fines et lignes allongées.',
        gabarit: 'alcove',
        couleurAccent: '#B8B2A6',
      },
      {
        id: 'archives',
        nom: 'Rotonde Archives',
        theme: 'Pièces numérotées',
        description:
          'Éditions capsules en soie lavée, cachemire et bijoux sculptés.',
        gabarit: 'rotonde',
        couleurAccent: '#D8C3B0',
      },
    ],
  },
  produits: [
    {
      id: 'fash-01',
      nom: 'Manteau Long Laine Vierge',
      salle: 'tailoring',
      image:
        "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%23ECE9E3'/%3E%3Cpath d='M150 110 L250 110 L285 400 L115 400 Z' fill='%23111111'/%3E%3Cline x1='200' y1='110' x2='200' y2='400' stroke='%23B8B2A6' stroke-width='2'/%3E%3C/svg%3E",
      descriptionCourte:
        'Coupe droite ample à épaules tombantes, laine italienne 650 g/m² non doublée.',
      prixIndicatif: '420 €',
      typeFormeRepli: 'cadre',
      actions: [
        {
          type: 'whatsapp',
          label: 'Réserver sur WhatsApp',
          phone: '+33698765432',
        },
        {
          type: 'lien',
          label: 'Fiche lookbook',
          url: 'https://www.amazon.fr/s?k=manteau+laine+long+minimaliste',
        },
      ],
    },
    {
      id: 'fash-02',
      nom: 'Blazer Structuré Champagne',
      salle: 'tailoring',
      image:
        "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%23111111'/%3E%3Cpath d='M140 120 L260 120 L275 370 L125 370 Z' fill='%23D8C3B0'/%3E%3Cpolygon points='200,120 175,215 225,215' fill='%23111111'/%3E%3C/svg%3E",
      descriptionCourte:
        'Veste croisée à un bouton en sergé de laine et soie, teinte sable doux.',
      prixIndicatif: '295 €',
      typeFormeRepli: 'cadre',
      actions: [
        {
          type: 'lien',
          label: 'Voir la pièce',
          url: 'https://www.amazon.fr/s?k=blazer+beige+structure',
        },
      ],
    },
    {
      id: 'fash-03',
      nom: 'Sac Cabas Demi-Lune',
      salle: 'maroquinerie',
      image:
        "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%23F6F4F0'/%3E%3Cpath d='M150 205 A50 65 0 0 1 250 205' fill='none' stroke='%23111111' stroke-width='10'/%3E%3Cpath d='M110 210 H290 A90 120 0 0 1 110 210 Z' fill='%23111111'/%3E%3C/svg%3E",
      descriptionCourte:
        'Cuir de veau grainé noir profond, bandoulière réglable et doublure suédine.',
      prixIndicatif: '340 €',
      typeFormeRepli: 'sculpture',
      actions: [
        {
          type: 'whatsapp',
          phone: '+33698765432',
        },
        {
          type: 'affiliation',
          label: 'Comparer sur Amazon',
          url: 'https://www.amazon.fr/s?k=sac+demi+lune+cuir+noir',
        },
      ],
    },
    {
      id: 'fash-04',
      nom: 'Portefeuille Minimal Argent',
      salle: 'maroquinerie',
      image:
        "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%23DAD5CC'/%3E%3Crect x='110' y='180' width='180' height='135' rx='10' fill='%23111111' stroke='%23B8B2A6' stroke-width='4'/%3E%3C/svg%3E",
      descriptionCourte:
        'Six compartiments fins, tranches teintées à la main et marquage à chaud discret.',
      prixIndicatif: '115 €',
      typeFormeRepli: 'cadre',
      actions: [
        {
          type: 'lien',
          label: 'Commander',
          url: 'https://www.amazon.fr/s?k=porte+cartes+cuir+minimaliste',
        },
      ],
    },
    {
      id: 'fash-05',
      nom: 'Bottines Chelsea Sculptées',
      salle: 'souliers',
      image:
        "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%23ECE9E3'/%3E%3Cpath d='M145 140 H225 L235 310 L295 340 V375 H135 Z' fill='%23111111'/%3E%3C/svg%3E",
      descriptionCourte:
        'Cuir box lisse, bout amande allongé et talon bottier de 35 mm.',
      prixIndicatif: '310 €',
      typeFormeRepli: 'sculpture',
      actions: [
        {
          type: 'whatsapp',
          phone: '+33698765432',
        },
      ],
    },
    {
      id: 'fash-06',
      nom: 'Mocassins Daim Sable',
      salle: 'souliers',
      image:
        "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%23111111'/%3E%3Cpath d='M110 280 Q180 225 295 295 L295 345 H110 Z' fill='%23D8C3B0'/%3E%3C/svg%3E",
      descriptionCourte:
        'Veau velours souple hydrofuge monté sur semelle cuir naturel.',
      prixIndicatif: '245 €',
      typeFormeRepli: 'sculpture',
      actions: [
        {
          type: 'affiliation',
          label: 'Voir sur Amazon',
          url: 'https://www.amazon.fr/s?k=mocassins+daim+beige',
        },
      ],
    },
    {
      id: 'fash-07',
      nom: 'Écharpe Cachemire Brume',
      salle: 'archives',
      image:
        "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%23F6F4F0'/%3E%3Crect x='145' y='110' width='110' height='275' rx='18' fill='%23D8C3B0' stroke='%23B8B2A6' stroke-width='3'/%3E%3C/svg%3E",
      descriptionCourte:
        'Cachemire 2 fils d’Écosse tissé lâche, format généreux 200 × 70 cm.',
      prixIndicatif: '185 €',
      typeFormeRepli: 'cadre',
      actions: [
        {
          type: 'whatsapp',
          phone: '+33698765432',
        },
      ],
    },
    {
      id: 'fash-08',
      nom: 'Bague Jonc Argent Brossé',
      salle: 'archives',
      image:
        "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%23111111'/%3E%3Ccircle cx='200' cy='250' r='82' fill='none' stroke='%23B8B2A6' stroke-width='24'/%3E%3C/svg%3E",
      descriptionCourte:
        'Argent massif 925 recyclé à finition satinée mate, série numérotée.',
      prixIndicatif: '140 €',
      typeFormeRepli: 'horloge',
      actions: [
        {
          type: 'lien',
          label: 'Découvrir l’édition',
          url: 'https://www.amazon.fr/s?k=bague+argent+925+minimaliste',
        },
      ],
    },
  ],
  textes: {
    boutonEntrer: 'Entrer dans le showroom',
    boutonAchat: 'Voir la pièce',
    mentionLegaleAffiliation:
      'Showroom ATELIER MONOLITHE — Commandes directes via WhatsApp ou boutiques partenaires (liens affiliés signalés).',
    boutonAccueil: 'Atrium',
    boutonTousProduits: 'Tout le vestiaire',
    titreHall: 'Atrium Monolithe',
    descriptionHall:
      'Quatre espaces dédiés aux coupes, au cuir, aux souliers et aux pièces d’archives.',
    chargement: 'Mise en lumière du showroom',
    produitPrecedent: 'Pièce précédente',
    produitSuivant: 'Pièce suivante',
    fermerFiche: 'Fermer la fiche',
    sonActif: 'Couper le son ambiant',
    sonInactif: 'Activer le son ambiant',
    pleinEcranActif: 'Quitter le plein écran',
    pleinEcranInactif: 'Passer en plein écran',
  },
};
