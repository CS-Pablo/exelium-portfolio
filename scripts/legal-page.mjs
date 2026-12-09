import { legalData } from '../legal-data.mjs';

const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

const link = (url, label) => `<a href="${esc(url)}">${esc(label)}</a>`;
const row = (label, content) => `<dt>${esc(label)}</dt><dd>${content}</dd>`;
const missing = (content) => `<strong>À compléter :</strong> ${esc(content)}`;

function hostingSection(data) {
  if (!data.hosting) {
    return `<p>${missing('l’hébergeur effectif du site public, sa dénomination, son adresse et son téléphone doivent être renseignés avant publication.')}</p>
      <p>Cette version est une prévisualisation locale. Le dépôt ${link(data.repository.url, 'GitHub des sources du site')} est identifié ; il ne constitue pas la preuve d’un hébergement public actif. Au contrôle du ${esc(data.updatedLabel)}, l’API du dépôt indiquait que GitHub Pages n’était pas activé.</p>
      <p>Les traitements techniques de l’hébergeur, leurs destinataires, leurs durées de conservation et les éventuels transferts restent également à documenter après choix et vérification de l’hébergement.</p>`;
  }
  const host = data.hosting;
  return `<dl>${row('Hébergeur', esc(host.name || 'À compléter'))}${row('Adresse', esc(host.address || 'À compléter'))}${row('Téléphone', esc(host.phone || 'À compléter'))}${host.website ? row('Site', link(host.website, host.website)) : ''}</dl>
    <p>${host.technicalProcessing ? esc(host.technicalProcessing) : missing('les traitements et journaux techniques de l’hébergement restent à documenter.')}</p>
    <p>${host.internationalTransfers ? esc(host.internationalTransfers) : missing('les lieux de traitement et les éventuels transferts liés à l’hébergement restent à documenter.')}</p>
    ${host.privacyUrl ? `<p>${link(host.privacyUrl, 'Informations de confidentialité de l’hébergeur')}</p>` : ''}`;
}

function mediationSection(data, email) {
  const mediator = data.mediator;
  const contact = `<p>Pour signaler une difficulté concernant une prestation, écrivez à ${link(`mailto:${email}`, email)} en décrivant votre demande.</p>`;
  if (!mediator) {
    return `${contact}<p>${missing('le nom, l’adresse postale et le site du médiateur de la consommation effectivement désigné, ainsi que son champ de compétence. Aucun médiateur n’est indiqué comme désigné dans cette version.')}</p>
      <p>Lorsqu’un professionnel vend des biens ou fournit des services à des consommateurs, il doit organiser leur accès à un dispositif de médiation compétent et en communiquer les coordonnées. Une adresse de contact ou un simple lien vers une liste de médiateurs ne remplace pas cette désignation.</p>
      <p>${link(data.sources.mediation, 'Service Public — médiation des litiges de la consommation')} · ${link(data.sources.mediationObligations, 'Ministère de l’Économie — obligations du professionnel')}</p>`;
  }
  return `${contact}<dl>${row('Médiateur de la consommation', esc(mediator.name || 'À compléter'))}${row('Adresse', esc(mediator.address || 'À compléter'))}${row('Site de saisine', mediator.website ? link(mediator.website, mediator.website) : 'À compléter')}${mediator.scope ? row('Périmètre', esc(mediator.scope)) : ''}</dl>
    <p>Les modalités de saisine et les conditions de recevabilité sont présentées sur le site du médiateur.</p>`;
}

export function legalPage(site, data = legalData) {
  const owner = data.owner;
  const email = data.contact.email;
  const brand = site.brand || 'EXELIUM CORP.';
  const activityNames = Object.values(site.sectors || {}).map((sector) => sector.fullName).filter(Boolean);
  const activities = activityNames.length ? activityNames : data.activities;
  const draft = data.status !== 'complete';
  const retention = data.retention.contactRequests;

  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0b1c2d">
  ${draft ? '<meta name="robots" content="noindex">' : ''}
  <title>Informations légales et confidentialité — ${esc(brand)}</title>
  <meta name="description" content="Identité de l’éditeur EI SAURON CYRIL, coordonnées, fonctionnement du formulaire et informations sur les données personnelles. Informations vérifiées et points à compléter.">
  <link rel="icon" href="img/logo.png" type="image/png">
  <link rel="stylesheet" href="styles.css">
  <link rel="stylesheet" href="enhancements.css">
  <link rel="stylesheet" href="refresh2027.css">
</head>
<body data-sector="informatique">
  <a class="skip-link" href="#contenu">Aller au contenu</a>
  <header class="site-header"><div class="container header-inner">
    <a class="brand" href="index.html" aria-label="${esc(brand)} — Accueil"><img src="img/logo.png" width="42" height="42" alt=""><span>${esc(brand)}<small>${esc(owner.displayName)}</small></span></a>
    <a class="button button-small" href="index.html">Retour au site</a>
  </div></header>
  <main id="contenu" class="container legal-page">
    <p class="eyebrow">Informations du site</p>
    <h1>Informations légales<br><em>&amp; confidentialité.</em></h1>
    <p>Dernière vérification des éléments indiqués : <time datetime="${esc(data.updatedAt)}">${esc(data.updatedLabel)}</time>.</p>
    ${draft ? `<aside class="legal-notice" aria-label="État de cette version"><p><strong>Version de travail — informations à compléter avant publication.</strong> L’identité a été rapprochée des sources citées. L’hébergement, la conservation des données, la médiation et les justificatifs signalés ci-dessous restent à renseigner. Cette page ne permet pas de revendiquer une conformité complète en l’état.</p></aside>` : ''}
    <nav aria-label="Sommaire des informations légales"><ul>
      <li><a href="#editeur">Éditeur et coordonnées</a></li><li><a href="#hebergement">Hébergement</a></li><li><a href="#prestations-legales">Présentation des prestations</a></li><li><a href="#donnees-personnelles">Données personnelles</a></li><li><a href="#cookies">Cookies et navigation</a></li><li><a href="#mediation">Réclamations et médiation</a></li><li><a href="#sources">Sources et vérifications</a></li>
    </ul></nav>

    <section id="editeur" aria-labelledby="editeur-title">
      <h2 id="editeur-title">Éditeur et titulaire de l’entreprise</h2>
      <dl>
        ${row('Éditeur du site', `<strong>${esc(owner.displayName)}</strong> — ${esc(owner.legalForm.toLowerCase())}`)}
        ${row('Nom figurant dans le registre consulté', esc(owner.registryName))}
        ${row('Nom commercial', esc(owner.commercialName))}
        ${row('Adresse de l’entreprise', esc(owner.address))}
        ${row('SIREN / immatriculation au RNE', esc(owner.siren))}
        ${row('SIRET du siège', esc(owner.headOfficeSiret))}
        ${row('État administratif consulté', `${esc(owner.administrativeStatus)} au ${esc(data.updatedLabel)}`)}
        ${row('Activité principale publiée', `${esc(owner.apeCode)} — ${esc(owner.apeLabel)}`)}
        ${row('Email', link(`mailto:${email}`, email))}
        ${row('Téléphone', data.contact.phoneConfirmedByOwner ? link(`tel:${data.contact.phoneHref}`, data.contact.phone) : `${esc(data.contact.phone)} — repris de l’ancien site, à confirmer par le titulaire`)}
        ${row('Direction de la publication', owner.publicationDirector ? esc(owner.publicationDirector) : 'À confirmer par le titulaire avant publication')}
        ${row('TVA intracommunautaire', owner.vatNumber ? esc(owner.vatNumber) : 'Numéro et régime à confirmer, lorsqu’ils sont applicables ; aucun numéro calculé ou supposé')}
      </dl>
      <p>Les trois pôles présentés relèvent de la même entreprise individuelle :</p>
      <ul>${activities.map((name) => `<li>${esc(name)}</li>`).join('')}</ul>
      <p>L’identité, le siège, les identifiants et l’activité principale ont été rapprochés de ${link(data.sources.registry, 'l’API publique de recherche d’entreprises')}. La ${link(data.sources.suppliedCompanyRecord, 'fiche Pappers fournie par le titulaire')} indique l’inscription au RNE et l’absence d’inscription au RCS. Ces contrôles ne justifient pas, à eux seuls, les qualifications ou assurances des prestations proposées.</p>
      <p>Référence : ${link(data.sources.mandatoryNotices, 'Service Public — mentions obligatoires sur le site d’une entreprise')}.</p>
    </section>

    <section id="hebergement" aria-labelledby="hebergement-title">
      <h2 id="hebergement-title">Hébergement du site</h2>
      ${hostingSection(data)}
    </section>

    <section id="prestations-legales" aria-labelledby="prestations-legales-title">
      <h2 id="prestations-legales-title">Présentation et conditions des prestations</h2>
      <p>Le site présente des activités et permet de préparer une demande de contact. Il ne comporte ni commande, ni paiement en ligne. Le formulaire ne signe pas un devis et ne réserve pas une intervention. Les prestations de construction sont sur devis uniquement.</p>
      <p>Les caractéristiques, le prix ou son mode de calcul, les conditions d’exécution et de paiement et les informations destinées au client doivent être définis dans les documents adaptés à la prestation et au mode de conclusion du contrat. Cette page ne tient pas lieu de conditions générales de vente.</p>
      <p>${missing('les activités secondaires déclarées, les qualifications professionnelles et les justificatifs d’assurance applicables aux travaux proposés restent à vérifier. Aucune attestation d’assurance de responsabilité professionnelle ou décennale n’a été fournie pour cette version.')}</p>
      <p>Le seul code d’activité principale publié ne confirme ni n’exclut les autres prestations. Leur périmètre effectif doit être rapproché des déclarations et justificatifs pertinents.</p>
      <p>Références : ${link(data.sources.salesTerms, 'informations et conditions générales de vente')}, ${link(data.sources.withdrawal, 'droit de rétractation pour les contrats à distance')}, ${link(data.sources.constructionAccess, 'conditions d’exercice dans le bâtiment')} et ${link(data.sources.constructionInsurance, 'assurance décennale des constructeurs')}.</p>
    </section>

    <section id="donnees-personnelles" aria-labelledby="donnees-title">
      <h2 id="donnees-title">Données personnelles et formulaire de contact</h2>
      <h3>Responsable du traitement et finalité</h3>
      <p>Le responsable du traitement des demandes reçues est ${esc(owner.displayName)}, joignable à ${link(`mailto:${email}`, email)} ou à l’adresse de l’entreprise indiquée ci-dessus. Les informations servent à comprendre votre projet, répondre à votre demande et préparer, si vous le souhaitez, une proposition de prestation.</p>
      <p>Pour les demandes de devis ou de prestation faites par la personne concernée, les traitements nécessaires à cette préparation reposent sur les mesures précontractuelles prises à sa demande, conformément à l’article 6, paragraphe 1, point b du RGPD. ${link(data.sources.precontractualBasis, 'La CNIL explique cette base légale et ses conditions')}.</p>
      <h3>Informations demandées et fonctionnement</h3>
      <p>Le formulaire utilise votre nom, votre email, la prestation sélectionnée et le contenu du projet. Le téléphone est facultatif. La commune est requise dans le formulaire des pôles espaces verts et construction et facultative dans celui de l’informatique. Les champs marqués requis doivent être remplis pour préparer le message ; le choix d’une prestation reste facultatif. Vous pouvez également écrire directement par email.</p>
      <p>Le bouton prépare un email dans votre navigateur et ouvre votre messagerie. Aucun email n’est envoyé automatiquement. Vous pouvez relire le message, le modifier et ajouter des pièces avant de choisir de l’envoyer. Un aperçu et une commande de copie sont proposés si la messagerie ne s’ouvre pas.</p>
      <p>Le code de ce formulaire ne transmet pas les champs à un serveur de collecte et ne les sauvegarde pas dans un espace de stockage du site. Votre navigateur, votre presse-papiers et votre messagerie peuvent conserver leurs propres brouillons, historiques ou copies selon vos réglages. Limitez les informations saisies à ce qui est utile à votre projet.</p>
      <h3>Destinataires et messagerie</h3>
      <p>Lorsque vous envoyez l’email, son contenu et les pièces jointes sont adressés à ${esc(owner.displayName)} par votre fournisseur de messagerie et par ${esc(data.emailService.name)}, utilisé pour la boîte destinataire. ${link(data.emailService.privacyUrl, 'Les règles de confidentialité de Google')} décrivent les traitements de ce service, dont des opérations à l’échelle internationale. Aucun traitement limité à la France ou à l’Union européenne n’est garanti par cette page.</p>
      <p>${data.emailService.termsAndTransferAssessment ? esc(data.emailService.termsAndTransferAssessment) : missing('le type de compte Gmail utilisé, les conditions contractuelles applicables, les éventuels transferts hors de l’Espace économique européen et les garanties correspondantes doivent être vérifiés et documentés avant publication.')}</p>
      <p>${data.emailService.otherRecipients ? esc(data.emailService.otherRecipients) : missing('les autres personnes ou prestataires ayant effectivement accès aux demandes, s’il en existe, doivent être identifiés. La liste des destinataires ne peut pas être déclarée définitive dans cette version.')}</p>
      <h3>Conservation</h3>
      <p>${retention ? esc(retention) : missing('la durée de conservation des demandes reçues et ses critères sont à définir et documenter avant publication. Aucune durée standard n’est présentée comme déjà appliquée.')}</p>
      <p>Les règles de suppression des messages et pièces jointes, les éventuels archivages et les journaux techniques de l’hébergement doivent correspondre aux pratiques effectives. Référence : ${link(data.sources.retention, 'CNIL — durées de conservation des données')}.</p>
      <h3>Vos droits</h3>
      <p>Selon les conditions prévues par le RGPD, vous pouvez demander l’accès à vos données, leur rectification, leur effacement ou la limitation de leur traitement, ainsi que leur portabilité lorsque ce droit s’applique. Le droit d’opposition dépend de la base légale du traitement concerné. Adressez votre demande à ${link(`mailto:${email}`, email)} en précisant le droit que vous souhaitez exercer.</p>
      <p>Vous pouvez consulter ${link(data.sources.personalRights, 'les droits présentés par la CNIL')} et ${link(data.sources.cnilComplaint, 'adresser une réclamation à la CNIL')}. Les informations à fournir sur les traitements sont décrites dans ${link(data.sources.transparency, 'la fiche CNIL sur l’information et la transparence')}.</p>
    </section>

    <section id="cookies" aria-labelledby="cookies-title">
      <h2 id="cookies-title">Cookies, traceurs et navigation</h2>
      <p>Le code applicatif de cette version ne met en place ni cookie, ni mesure d’audience, ni publicité, ni module de suivi externe. Les fonctions de navigation et d’animation s’exécutent dans le navigateur sans mémoriser les coordonnées dans le code du site.</p>
      <p>L’hébergement peut traiter des informations techniques nécessaires à la délivrance des pages, notamment l’adresse IP et les requêtes. Le détail et les durées de ces traitements restent à confirmer avec l’hébergeur effectif. Les liens externes et la messagerie sont soumis aux pratiques des services ouverts.</p>
      <p>L’ajout futur de traceurs nécessite une nouvelle vérification et, lorsqu’il est requis, un consentement préalable. Référence : ${link(data.sources.cookies, 'CNIL — cookies et traceurs')}.</p>
    </section>

    <section id="mediation" aria-labelledby="mediation-title">
      <h2 id="mediation-title">Réclamations et médiation de la consommation</h2>
      ${mediationSection(data, email)}
    </section>

    <section id="sources" aria-labelledby="sources-title">
      <h2 id="sources-title">Sources et éléments restant à confirmer</h2>
      <p>Les sources d’identification et les règles de référence ont été consultées au ${esc(data.updatedLabel)}. Elles n’attestent pas à elles seules de la situation contractuelle, fiscale, assurantielle ou technique de l’entreprise.</p>
      <ul><li>${link(data.sources.registry, 'API officielle : identité, siège, identifiants et activité principale')}</li><li>${link(data.sources.directory, 'Annuaire des entreprises')}</li><li>${link(data.sources.suppliedCompanyRecord, 'Fiche Pappers fournie par le titulaire')}</li><li>${link(data.repository.api, 'API GitHub : état du dépôt et de GitHub Pages')}</li></ul>
      <p>Restent à confirmer ou compléter : le téléphone, la direction de publication, l’hébergeur public, la situation de TVA lorsqu’elle est applicable, le médiateur, les règles de conservation et de messagerie, les destinataires effectifs et les justificatifs utiles aux activités proposées.</p>
    </section>
    <p><a class="button button-primary" href="index.html">Revenir aux activités</a></p>
  </main>
  <footer class="site-footer"><div class="container footer-bottom"><p>© ${esc(data.updatedAt.slice(0, 4))} ${esc(brand)} — ${esc(owner.displayName)}</p><a href="mailto:${esc(email)}">Contact</a></div></footer>
</body>
</html>`;
}
