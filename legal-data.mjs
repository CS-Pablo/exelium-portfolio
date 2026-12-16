/* Données légales de travail. Ne compléter les valeurs nulles qu’avec des éléments vérifiés. */
export const legalData = {
  updatedAt: '2026-12-15',
  updatedLabel: '15 décembre 2026',
  status: 'draft',
  owner: {
    displayName: 'EI SAURON CYRIL',
    registryName: 'CYRIL SAURON (EXELIUM CORP)',
    legalForm: 'Entrepreneur individuel',
    legalCategory: '1000',
    commercialName: 'EXELIUM CORP',
    siren: '985369545',
    headOfficeSiret: '98536954500019',
    address: '53 QUAI DE LA PREVALAYE, 35000 RENNES, France',
    addressParts: { street: '53 quai de la Prévalaye', postalCode: '35000', locality: 'Rennes', country: 'FR' },
    administrativeStatus: 'Actif',
    apeCode: '62.01Z',
    apeLabel: 'Programmation informatique',
    rne: 'Inscrit',
    rcs: 'Non inscrit selon la fiche Pappers consultée',
    vatNumber: null,
    vatRegime: null,
    publicationDirector: 'Cyril Sauron'
  },
  contact: {
    email: 'csauron.exelium@gmail.com',
    emailConfirmedByOwner: true,
    phone: '+33 7 51 01 45 94',
    phoneHref: '+33751014594',
    phoneConfirmedByOwner: true
  },
  activities: [
    'Exelium Corp - Prestations Informatiques',
    'Exelium Corp - Espaces Verts',
    'Exelium Corp - Construction'
  ],
  repository: {
    url: 'https://github.com/CS-Pablo/exelium-portfolio',
    api: 'https://api.github.com/repos/CS-Pablo/exelium-portfolio',
    githubPagesEnabled: false,
    checkedAt: '2026-12-12',
    note: 'Le dépôt de sources est identifié. Le contrôle GitHub indique has_pages:false ; le site public communiqué est hébergé par Netlify.'
  },
  // Forme attendue après confirmation : { name, address, phone, website, privacyUrl, technicalProcessing, internationalTransfers }.
  hosting: {
    name: 'Netlify, Inc.',
    address: '101 2nd Street, San Francisco, CA 94105, États-Unis',
    phone: '+1 415 323 3482',
    website: 'https://www.netlify.com/',
    privacyUrl: 'https://www.netlify.com/privacy/',
    technicalProcessing: 'La diffusion et la sécurisation du site impliquent le traitement de l’adresse IP, des requêtes et de données techniques par Netlify. Ces traitements servent à rendre le site accessible et à prévenir les abus. Les paramètres et durées des journaux restent à vérifier.',
    internationalTransfers: 'Netlify est établi aux États-Unis. Son accord de traitement prévoit, selon les cas, des clauses contractuelles types. Les garanties effectivement applicables au compte du site restent à confirmer.',
  },
  // Forme attendue après désignation effective : { name, address, website, scope }.
  mediator: null,
  retention: {
    contactRequests: 'Les demandes reçues par le formulaire ou par email sont conservées 3 ans à compter du dernier échange avec vous, puis supprimées. Si une prestation est conclue, les documents contractuels et comptables suivent leurs propres durées légales. Vous pouvez demander la suppression de votre demande à tout moment.',
    contractsAndInvoices: null,
    technicalLogs: null
  },
  emailService: {
    name: 'Gmail / Google',
    privacyUrl: 'https://policies.google.com/privacy?hl=fr',
    termsAndTransferAssessment: null,
    otherRecipients: null
  },
  businessEvidence: {
    secondaryActivities: null,
    professionalQualifications: null,
    professionalInsurance: null,
    constructionInsurance: null
  },
  sources: {
    registry: 'https://recherche-entreprises.api.gouv.fr/search?q=985369545',
    directory: 'https://annuaire-entreprises.data.gouv.fr/entreprise/985369545',
    suppliedCompanyRecord: 'https://www.pappers.fr/entreprise/sauron-cyril-985369545',
    mandatoryNotices: 'https://entreprendre.service-public.gouv.fr/vosdroits/F37351',
    publication: 'https://www.legifrance.gouv.fr/loda/id/LEGITEXT000006068759/2026-11-10',
    mediation: 'https://entreprendre.service-public.gouv.fr/vosdroits/F33338',
    mediationObligations: 'https://www.economie.gouv.fr/mediation-conso/vous-etes-un-professionnel/vos-principales-obligations-0',
    transparency: 'https://www.cnil.fr/fr/conformite-rgpd-information-des-personnes-et-transparence',
    precontractualBasis: 'https://www.cnil.fr/fr/les-bases-legales/contrat',
    retention: 'https://www.cnil.fr/fr/passer-laction/les-durees-de-conservation-des-donnees',
    personalRights: 'https://www.cnil.fr/fr/mes-demarches/les-droits-pour-maitriser-vos-donnees-personnelles',
    cnilComplaint: 'https://www.cnil.fr/fr/adresser-une-plainte',
    cookies: 'https://www.cnil.fr/fr/cookies-et-autres-traceurs/que-dit-la-loi',
    constructionAccess: 'https://entreprendre.service-public.gouv.fr/vosdroits/F39041',
    constructionInsurance: 'https://entreprendre.service-public.gouv.fr/vosdroits/F2034',
    salesTerms: 'https://entreprendre.service-public.gouv.fr/vosdroits/F33527',
    withdrawal: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F10485'
  }
};

export default legalData;
