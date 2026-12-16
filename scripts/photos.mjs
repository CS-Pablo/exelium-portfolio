export const photos = {
  'preparation-logiciel': {
    author: 'Jakub Zerdzicki', source: 'hands-writing-notes-for-coding-project-at-desk-34212963',
    alt: 'Prise de notes devant un écran affichant du code', height: 676,
  },
  'logiciel-metier': {
    author: 'Christina Morillo', source: 'close-up-photo-of-person-typing-on-laptop-1181675',
    alt: 'Mains sur un clavier devant plusieurs écrans de développement', height: 802,
  },
  'robotique-industrielle': {
    author: 'Diego Martinez', source: 'advanced-robotic-arm-in-mexico-city-laboratory-29320998',
    alt: 'Bras robotisé orange dans un atelier', height: 801,
  },
  'site-vitrine': {
    author: 'Thirdman', source: 'laptop-on-a-wooden-table-with-the-design-business-website-on-the-screen-7181184',
    alt: 'Site de présentation de produits affiché sur un ordinateur portable', height: 801,
  },
  elagage: {
    author: 'Henk Schuurmans', source: 'arborist-cutting-down-tree-trunk-safely-with-chainsaw-31127615',
    alt: 'Élagueur casqué en hauteur, près du tronc d’un arbre', height: 801,
  },
  'jardin-entretenu': {
    author: 'Neville Hawkins', source: 'lush-green-garden-with-manicured-pathways-37302772',
    alt: 'Jardin aux haies entretenues, avec allées et massifs fleuris', height: 795,
  },
  'bois-empile': {
    author: 'Johannes Rampp', source: 'close-up-of-a-pile-of-chopped-wood-14954605',
    alt: 'Rondins de bois empilés', height: 676,
  },
  potager: {
    author: 'Karen F', source: 'lush-raised-garden-beds-with-varied-vegetation-38843811',
    alt: 'Planches de culture surélevées dans un potager', height: 738,
  },
  'plans-construction': {
    author: 'Pavel Danilyuk', source: 'spirit-level-and-house-plans-in-overhead-view-7937315',
    alt: 'Plans de maison, niveau et casque de chantier', height: 802,
  },
  renovation: {
    author: 'Ksenia Chernaya', source: 'crop-man-with-trowels-and-spackle-5691594',
    alt: 'Mains gantées tenant des couteaux à enduire pendant une rénovation', height: 1798,
  },
  'gros-oeuvre': {
    author: 'Brett Jordan', source: 'a-brick-house-under-construction-4692281',
    alt: 'Extension en cours de construction sur une maison en brique', height: 901,
  },
  pavage: {
    author: 'Littlehampton Bricks', source: 'crop-faceless-man-laying-bricks-on-ground-4509089',
    alt: 'Pose de pavés en terre cuite sur un lit de sable', height: 801,
  },
  'tableau-de-bord': {
    author: 'Nataliya Vaitkevich', source: 'businessman-people-laptop-office-8062355',
    alt: 'Ordinateur portable et documents de suivi sur un bureau', height: 1800,
  },
  'commande-industrielle': {
    author: 'Jonathan Cooper', source: 'close-up-of-wires-in-machine-10290624',
    alt: 'Câbles et composants dans une machine industrielle', height: 801,
  },
  'conception-web': {
    author: 'Antoni Shkraba', source: 'people-sitting-at-desk-working-on-laptop-in-team-6322370',
    alt: 'Équipe réunie autour d’un ordinateur portable et de documents de travail', height: 1800,
  },
  'accompagnement': {
    author: 'Mikhail Nilov', source: 'back-view-of-a-people-looking-the-monitor-7988759',
    alt: 'Deux personnes travaillent devant un écran', height: 1798,
  },
  'taille-arbre': {
    author: 'susana MaRo', source: 'tree-trunk-getting-cut-by-a-saw-11257617',
    alt: 'Coupe d’un tronc d’arbre à la scie', height: 901,
  },
  'transport-bois': {
    author: 'Magda Ehlers', source: 'tree-logs-on-the-truck-9348900',
    alt: 'Camion chargé de grumes', height: 801,
  },
  'bois-de-chauffage': {
    author: 'Ivan Babydov', source: 'wood-burning-in-the-fireplace-7790666',
    alt: 'Bûches qui brûlent dans un foyer', height: 801,
  },
  'tonte': {
    author: 'Joel Hägele', source: 'orange-lawn-mower-in-green-backyard-37554739',
    alt: 'Tondeuse sur la pelouse d’un jardin', height: 801,
  },
  'plantation': {
    author: 'Greta Hoffman', source: 'woman-planting-vegetables-on-the-garden-7728879',
    alt: 'Plantation de jeunes plants dans un potager', height: 1800,
  },
  'muret-jardin': {
    author: 'Valeria Drozdova', source: 'rustic-garden-path-with-stone-walls-and-foliage-35354689',
    alt: 'Allée de jardin bordée de murets en pierre', height: 804,
  },
  'travaux-finition': {
    author: 'Nataliya Vaitkevich', source: 'person-painting-the-wall-5641411',
    alt: 'Travaux de peinture sur un mur intérieur', height: 1800,
  },
  'structure-beton': {
    author: 'Annabel Ritson', source: 'a-building-under-construction-on-site-photo-14504382',
    alt: 'Façade en béton d’un bâtiment en construction', height: 1731,
  },
  'pose-briques': {
    author: 'Thanh Long Bùi', source: 'close-up-of-bricklayer-s-hand-laying-a-brick-32913797',
    alt: 'Pose d’une brique sur un lit de mortier', height: 1800,
  },
};

const widths = [600, 1200];
const photoPath = (name, width) => `img/photo-${name}-${width}.webp`;
export const photoFiles = Object.keys(photos).flatMap(name => widths.map(width => photoPath(name, width)));

export function photoMarkup(name, sizes, { eager = false } = {}) {
  const { alt, height } = photos[name];
  const srcset = widths.map(width => `${photoPath(name, width)} ${width}w`).join(', ');
  return `<img class="editorial-photo" src="${photoPath(name, 600)}" srcset="${srcset}" sizes="${sizes}"
      width="1200" height="${height}" alt="${alt}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
}
