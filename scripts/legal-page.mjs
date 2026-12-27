import { legalData } from '../legal-data.mjs';
import { photos } from './photos.mjs';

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
  <meta name="theme-color" content="#000712">
  ${draft ? '<meta name="robots" content="noindex">' : ''}
  <title>Informations légales et confidentialité — ${esc(brand)}</title>
  <meta name="description" content="Identité de l’éditeur EI SAURON CYRIL, coordonnées, fonctionnement du formulaire et informations sur les données personnelles. Informations vérifiées et points à compléter.">
  <link rel="icon" href="img/logo.png" type="image/png">
  <link rel="stylesheet" href="theme.css">
</head>
<body data-sector="home">
  <a class="skip-link" href="#contenu">Aller au contenu</a>
  <header class="site-header"><div class="container header-inner">
    <a class="brand" href="index.html" aria-label="${esc(brand)} — Accueil"><img src="img/logo.png" width="42" height="42" alt=""><span>${esc(brand)}<small>${esc(owner.displayName)}</small></span></a>
    <a class="button button-small" href="index.html">Retour au site</a>
  </div></header>
  <main id="contenu" class="container legal-page">
    <h1>Informations légales<br><em>&amp; confidentialité.</em></h1>
    <p>Dernière vérification des éléments indiqués : <time datetime="${esc(data.updatedAt)}">${esc(data.updatedLabel)}</time>.</p>
    ${draft ? `<aside class="legal-notice" aria-label="État de cette version"><p><strong>Mise à jour en cours.</strong> L’identité de l’entreprise a été rapprochée des registres officiels cités. La désignation du médiateur de la consommation et quelques points signalés ci-dessous sont en cours de finalisation.</p></aside>` : ''}
    <nav aria-label="Sommaire des informations légales"><ul>
      <li><a href="#editeur">Éditeur et coordonnées</a></li><li><a href="#hebergement">Hébergement</a></li><li><a href="#prestations-legales">Présentation des prestations</a></li><li><a href="#donnees-personnelles">Données personnelles</a></li><li><a href="#cookies">Cookies et navigation</a></li><li><a href="#mediation">Réclamations et médiation</a></li><li><a href="#sources">Sources et vérifications</a></li><li><a href="#credits-photo">Crédits photos</a></li>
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
        ${row('Direction de la publication', owner.publicationDirector ? link(data.sources.publication, owner.publicationDirector) : 'À confirmer par le titulaire avant publication')}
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
      <p>Les demandes de devis ou de prestation relèvent des mesures précontractuelles prises à votre demande (article 6, paragraphe 1, point b du RGPD). Le traitement des autres demandes repose sur l’intérêt légitime de l’entreprise à répondre aux messages reçus (article 6, paragraphe 1, point f). ${link(data.sources.precontractualBasis, 'La CNIL explique cette base légale et ses conditions')}.</p>
      <h3>Informations demandées et envoi</h3>
      <p>Le formulaire demande votre nom, votre adresse email et une description de votre demande. Sur l’accueil, il demande le type de besoin et quelques précisions (point de départ du projet ou quantité de bois). Pour le bois de chauffage, il propose aussi la quantité, la longueur des bûches et la livraison ou le retrait. Dans ces deux cas, la description libre est facultative. Le téléphone est facultatif. La commune est requise pour le bois de chauffage, les espaces verts et la construction. Les données requises permettent de vous répondre ou d’examiner le lieu du projet. Les champs sont limités à ce qui est utile à votre demande. Pour un premier échange, évitez les documents d’identité, les mots de passe et les coordonnées bancaires.</p>
      <p>Le bouton d’envoi transmet les champs au site en HTTPS. Les informations restent hors de l’adresse de la page et la confirmation ne les réaffiche pas. Le formulaire ne propose aucun téléversement de fichier. Vous pouvez aussi écrire directement par email.</p>
      <h3>Destinataires et services utilisés</h3>
      <p>Le formulaire est traité et stocké par Netlify Forms pour Exelium Corp. Netlify utilise Akismet pour filtrer les demandes indésirables. Les demandes sont destinées à l’éditeur et aux personnes autorisées à y répondre. ${link('https://docs.netlify.com/manage/forms/spam-filters/', 'Fonctionnement du filtre Netlify')}.</p>
      <p>Si les notifications par email sont activées, une copie de la demande peut être acheminée vers la messagerie professionnelle. Les échanges directs et les réponses utilisent ${esc(data.emailService.name)}. ${link(data.emailService.privacyUrl, 'Informations de confidentialité de Google')}.</p>
      <p>${data.emailService.termsAndTransferAssessment ? esc(data.emailService.termsAndTransferAssessment) : missing('les accès autorisés, les conditions des comptes Netlify et Gmail et les garanties applicables aux éventuels transferts hors de l’Espace économique européen restent à confirmer.')}</p>
      <h3>Conservation</h3>
      <p>${retention ? esc(retention) : missing('la durée de conservation des demandes reçues et ses critères sont à définir et documenter avant publication. Aucune durée standard n’est présentée comme déjà appliquée.')}</p>
      <p>Les règles de suppression doivent couvrir le tableau de bord Netlify, les éventuelles copies email et les exports. Les journaux techniques suivent des règles distinctes. Référence : ${link(data.sources.retention, 'CNIL — durées de conservation des données')}.</p>
      <h3>Vos droits</h3>
      <p>Selon les conditions prévues par le RGPD, vous pouvez demander l’accès à vos données, leur rectification, leur effacement ou la limitation de leur traitement, ainsi que leur portabilité lorsque ce droit s’applique. Le droit d’opposition dépend de la base légale du traitement concerné. Adressez votre demande à ${link(`mailto:${email}`, email)} en précisant le droit que vous souhaitez exercer.</p>
      <p>Vous pouvez consulter ${link(data.sources.personalRights, 'les droits présentés par la CNIL')} et ${link(data.sources.cnilComplaint, 'adresser une réclamation à la CNIL')}. Les informations à fournir sur les traitements sont décrites dans ${link(data.sources.transparency, 'la fiche CNIL sur l’information et la transparence')}.</p>
    </section>

    <section id="cookies" aria-labelledby="cookies-title">
      <h2 id="cookies-title">Cookies, traceurs et navigation</h2>
      <p>Le code applicatif de cette version ne met en place ni cookie, ni mesure d’audience, ni publicité, ni module de suivi externe. Les fonctions de navigation et d’animation s’exécutent dans le navigateur sans mémoriser les coordonnées dans le code du site.</p>
      <p>L’hébergement peut traiter des informations techniques nécessaires à la délivrance des pages, notamment l’adresse IP et les requêtes. Ce traitement poursuit l’intérêt légitime de l’éditeur à diffuser le site et à le protéger des abus (article 6, paragraphe 1, point f du RGPD). Le détail et les durées des journaux restent à vérifier avec Netlify. Les liens externes et la messagerie sont soumis aux pratiques des services ouverts.</p>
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
      <p>Restent à confirmer ou compléter : les paramètres des journaux et les garanties de transfert, la situation de TVA lorsqu’elle est applicable, le médiateur, les règles de conservation et de messagerie, les destinataires effectifs et les justificatifs utiles aux activités proposées.</p>
    </section>
    <section id="credits-photo" aria-labelledby="credits-photo-title">
      <h2 id="credits-photo-title">Crédits photos</h2>
      <p>Les photographies de cette sélection sont utilisées à titre illustratif pour présenter les activités. ${link('https://www.pexels.com/license/', 'Licence Pexels')}.</p>
      <ul>${Object.values(photos).map(photo => `<li>${link(`https://www.pexels.com/photo/${photo.source}/`, `${photo.alt} — ${photo.author}`)}</li>`).join('')}</ul>
    </section>
    <p><a class="button button-primary" href="index.html">Revenir aux activités</a></p>
  </main>
  <footer class="site-footer"><div class="container footer-bottom"><p>© ${esc(data.updatedAt.slice(0, 4))} ${esc(brand)} — ${esc(owner.displayName)}<span class="footer-identity">${esc(owner.legalForm)} · SIRET ${esc(owner.headOfficeSiret)}</span></p><a href="mailto:${esc(email)}">Contact</a></div></footer>
</body>
</html>`;
}
