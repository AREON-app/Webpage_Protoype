/* AREON languages: English (written in the pages), German and French (below).
   The switch EN · DE · FR sits in the header, the mobile menu and the footer.
   The choice is remembered on this device. A link can also force one: index.html?lang=fr
   To change a translation: find the English text below and edit the German or French next to it.
   ["English", "Deutsch", "Français"] — keep any <b>, <a> and <span> tags exactly as in English. */
(function () {
  var LANGS = ["en", "de", "fr"];
  var LIST = [
    ["AREON home", "AREON Startseite", "Accueil AREON"],
    ["Main", "Hauptmenü", "Menu principal"],
    ["About us", "Über uns", "À propos"],
    ["Our journey", "Unser Weg", "Notre parcours"],
    ["Get early access <b>•</b>", "Früh dabei sein <b>•</b>", "Accès anticipé <b>•</b>"],
    ["Early access <b>•</b>", "Früh dabei <b>•</b>", "Accès anticipé <b>•</b>"],
    ["Menu", "Menü", "Menu"],
    ["Mobile", "Mobiles Menü", "Menu mobile"],
    ["Get early access", "Früh dabei sein", "Accès anticipé"],
    ["<span>Every horse</span> <span>deserves to</span> <span class=\"accent\">be Lucky!</span>", "<span>Jedes Pferd</span> <span>verdient es,</span> <span class=\"accent\">Lucky zu sein!</span>", "<span>Chaque cheval</span> <span>mérite d'être</span> <span class=\"accent\">Lucky&nbsp;!</span>"],
    ["Shared health records for horses. Made in Bern.", "Die gemeinsame Gesundheitsakte für Pferde. Gemacht in Bern.", "Le dossier de santé partagé des chevaux. Fait à Berne."],
    ["Free during the test phase", "Kostenlos während der Testphase", "Gratuit pendant la phase de test"],
    ["Lucky, a cartoon chestnut horse with big round eyes, smiling", "Lucky, ein gezeichnetes Fuchspferd mit grossen runden Augen, lächelt", "Lucky, un cheval alezan dessiné aux grands yeux ronds, qui sourit"],
    ["Your horse can't tell the vet what happened last spring.", "Dein Pferd kann dem Tierarzt nicht erzählen, was letzten Frühling war.", "Votre cheval ne peut pas dire au vétérinaire ce qui s'est passé au printemps dernier."],
    ["Papers get lost, details get forgotten. Areon keeps your horse's whole story in one place, for everyone who cares.", "Papiere gehen verloren, Details werden vergessen. Areon bewahrt die ganze Geschichte deines Pferdes an einem Ort auf, für alle, die sich um es kümmern.", "Les papiers se perdent, les détails s'oublient. Areon réunit toute l'histoire de votre cheval en un seul endroit, pour tous ceux qui en prennent soin."],
    ["About us •", "Über uns •", "À propos •"],
    ["What Areon does", "Was Areon macht", "Ce que fait Areon"],
    ["Health timeline", "Gesundheitsverlauf", "Historique de santé"],
    ["Vaccinations, treatments, X-rays and invoices on one timeline.", "Impfungen, Behandlungen, Röntgenbilder und Rechnungen auf einer Zeitachse.", "Vaccins, traitements, radios et factures sur une seule ligne du temps."],
    ["Shared with your vet", "Geteilt mit deinem Tierarzt", "Partagé avec votre vétérinaire"],
    ["Invite your vet, farrier or stable. They see what you share.", "Lade Tierarzt, Hufschmied oder Stall ein. Sie sehen, was du teilst.", "Invitez votre vétérinaire, maréchal-ferrant ou écurie. Ils voient ce que vous partagez."],
    ["Smart reminders", "Clevere Erinnerungen", "Rappels intelligents"],
    ["Deworming, farrier, dentist: Areon reminds you before it's due.", "Entwurmung, Hufschmied, Zahnarzt: Areon erinnert dich, bevor es fällig ist.", "Vermifuge, maréchal-ferrant, dentiste&nbsp;: Areon vous le rappelle avant l'échéance."],
    ["All your horses", "Alle deine Pferde", "Tous vos chevaux"],
    ["One overview, whether you have one horse or a whole yard.", "Eine Übersicht, ob du ein Pferd hast oder einen ganzen Stall.", "Une seule vue d'ensemble, que vous ayez un cheval ou toute une écurie."],
    ["Lucky reading a document with round glasses", "Lucky liest mit runder Brille ein Dokument", "Lucky lit un document avec des lunettes rondes"],
    ["Lucky looking up happily at a heart", "Lucky schaut glücklich zu einem Herz hinauf", "Lucky regarde joyeusement un cœur"],
    ["Lucky checking a reminder on a phone", "Lucky schaut auf dem Handy eine Erinnerung an", "Lucky consulte un rappel sur un téléphone"],
    ["Three horses standing together on a field", "Drei Pferde stehen zusammen auf einer Weide", "Trois chevaux ensemble dans un pré"],
    ["Meet Lucky", "Das ist Lucky", "Voici Lucky"],
    ["Lucky's story · 1:30", "Luckys Geschichte · 1:30", "L'histoire de Lucky · 1:30"],
    ["Play the film about Lucky", "Film über Lucky abspielen", "Lire le film sur Lucky"],
    ["How it works?", "Wie funktioniert's?", "Comment ça marche&nbsp;?"],
    ["Sign up", "Anmelden", "Inscription"],
    ["Leave your email. It takes 30 seconds.", "Hinterlass deine E-Mail. Das dauert 30 Sekunden.", "Laissez votre e-mail. Cela prend 30 secondes."],
    ["Get access", "Zugang erhalten", "Accès"],
    ["We'll invite you when the first demo is ready.", "Wir laden dich ein, sobald die erste Demo bereit ist.", "Nous vous invitons dès que la première démo est prête."],
    ["Add your horse", "Pferd erfassen", "Ajoutez votre cheval"],
    ["Upload the papers you already have.", "Lade die Papiere hoch, die du schon hast.", "Importez les papiers que vous avez déjà."],
    ["Invite your people", "Deine Leute einladen", "Invitez votre entourage"],
    ["Your vet, farrier and stable join in.", "Tierarzt, Hufschmied und Stall machen mit.", "Vétérinaire, maréchal-ferrant et écurie vous rejoignent."],
    ["Just sign up, and we'll take it from there.", "Melde dich einfach an, den Rest übernehmen wir.", "Inscrivez-vous, nous nous occupons du reste."],
    ["From horse people, for horse people", "Von Pferdemenschen, für Pferdemenschen", "Par et pour les passionnés de chevaux"],
    ["The care your horse deserves!", "Die Pflege, die dein Pferd verdient!", "Les soins que votre cheval mérite&nbsp;!"],
    ["Who Areon is for", "Für wen Areon ist", "Pour qui est Areon"],
    ["Horse owners", "Pferdebesitzende", "Propriétaires"],
    ["Specialists", "Fachleute", "Spécialistes"],
    ["Nutrition companies", "Futtermittelfirmen", "Nutrition équine"],
    ["For horse owners", "Für Pferdebesitzende", "Pour les propriétaires"],
    ["We help horse owners reduce the effort of managing their horse's health by providing a platform that brings all relevant information together.", "Wir helfen Pferdebesitzenden, mit weniger Aufwand für die Gesundheit ihres Pferdes zu sorgen: mit einer Plattform, die alle wichtigen Informationen zusammenbringt.", "Nous aidons les propriétaires à gérer la santé de leur cheval avec moins d'effort, grâce à une plateforme qui rassemble toutes les informations importantes."],
    ["For specialists", "Für Fachleute", "Pour les spécialistes"],
    ["We help horse specialists reduce coordination efforts between them and horse owners by providing a platform where they can read and update the health and care history.", "Wir helfen Fachleuten rund ums Pferd, die Abstimmung mit Pferdebesitzenden zu vereinfachen: mit einer Plattform, auf der sie die Gesundheits- und Pflegegeschichte lesen und ergänzen können.", "Nous aidons les spécialistes du cheval à simplifier la coordination avec les propriétaires, grâce à une plateforme où ils peuvent consulter et compléter l'historique de santé et de soins."],
    ["For nutrition companies", "Für Futtermittelfirmen", "Pour la nutrition équine"],
    ["We help equine nutrition companies simplify customer consultations by providing centralized access to all relevant health data.", "Wir helfen Herstellern von Pferdefutter, Kundenberatungen zu vereinfachen: mit zentralem Zugang zu allen wichtigen Gesundheitsdaten.", "Nous aidons les entreprises de nutrition équine à simplifier le conseil à leur clientèle, grâce à un accès centralisé à toutes les données de santé utiles."],
    ["Have questions?", "Fragen?", "Des questions&nbsp;?"],
    ["Write to us at <a href=\"mailto:hello@areon.app\">hello@areon.app</a>", "Schreib uns an <a href=\"mailto:hello@areon.app\">hello@areon.app</a>", "Écrivez-nous à <a href=\"mailto:hello@areon.app\">hello@areon.app</a>"],
    ["What happens after I sign up?<span>+</span>", "Was passiert nach der Anmeldung?<span>+</span>", "Que se passe-t-il après mon inscription&nbsp;?<span>+</span>"],
    ["You'll join our early-access list. We'll email you when the first demo is ready.", "Du kommst auf unsere Early-Access-Liste. Wir schreiben dir, sobald die erste Demo bereit ist.", "Vous rejoignez notre liste d'accès anticipé. Nous vous écrivons dès que la première démo est prête."],
    ["Where is my horse's data stored?<span>+</span>", "Wo werden die Daten meines Pferdes gespeichert?<span>+</span>", "Où sont stockées les données de mon cheval&nbsp;?<span>+</span>"],
    ["In Switzerland. Only you and the people you invite can see it.", "In der Schweiz. Nur du und die Personen, die du einlädst, können sie sehen.", "En Suisse. Seuls vous et les personnes que vous invitez peuvent les voir."],
    ["When can everyone use Areon?<span>+</span>", "Wann können alle Areon nutzen?<span>+</span>", "Quand Areon sera-t-il ouvert à tous&nbsp;?<span>+</span>"],
    ["We're going step by step. See <a href=\"journey.html\">our journey</a>.", "Wir gehen Schritt für Schritt. Siehe <a href=\"journey.html\">unseren Weg</a>.", "Nous avançons pas à pas. Voir <a href=\"journey.html\">notre parcours</a>."],
    ["Be one of the first", "Sei unter den Ersten", "Soyez parmi les premiers"],
    ["Sign up to be notified when the first demo is ready.", "Melde dich an, dann sagen wir dir Bescheid, sobald die erste Demo bereit ist.", "Inscrivez-vous pour être averti dès que la première démo est prête."],
    ["Leave this empty", "Leer lassen", "Laisser vide"],
    ["Email", "E-Mail", "E-mail"],
    ["I am a…", "Ich bin…", "Je suis…"],
    ["Choose one", "Bitte wählen", "Choisissez"],
    ["Horse owner", "Pferdebesitzer:in", "Propriétaire de cheval"],
    ["Stable or yard manager", "Stallbetreiber:in", "Responsable d'écurie"],
    ["Vet", "Tierärzt:in", "Vétérinaire"],
    ["Farrier", "Hufschmied:in", "Maréchal-ferrant"],
    ["Other specialist", "Andere Fachperson", "Autre spécialiste"],
    ["Nutrition company", "Futtermittelfirma", "Entreprise de nutrition équine"],
    ["Tell us more (optional)", "Erzähl uns mehr (freiwillig)", "Dites-nous en plus (facultatif)"],
    ["Horses in your care", "Pferde in deiner Obhut", "Chevaux dont vous vous occupez"],
    ["How did you hear about us?", "Wie hast du von uns erfahren?", "Comment nous avez-vous connus&nbsp;?"],
    ["Friend or stable", "Freunde oder Stall", "Amis ou écurie"],
    ["Vet or specialist", "Tierärzt:in oder Fachperson", "Vétérinaire ou spécialiste"],
    ["Event", "Anlass", "Événement"],
    ["Other", "Anderes", "Autre"],
    ["Email me when the first demo is ready, along with a few updates about Areon. I can unsubscribe at any time. <a href=\"legal.html\">Privacy policy</a>", "Schreibt mir, sobald die erste Demo bereit ist, und ab und zu Neuigkeiten über Areon. Ich kann mich jederzeit abmelden. <a href=\"legal.html\">Datenschutz</a>", "Écrivez-moi quand la première démo est prête, avec quelques nouvelles d'Areon. Je peux me désinscrire à tout moment. <a href=\"legal.html\">Politique de confidentialité</a>"],
    ["Join early access <b>•</b>", "Jetzt eintragen <b>•</b>", "Je m'inscris <b>•</b>"],
    ["Lucky is happy you're here.", "Lucky freut sich, dass du da bist.", "Lucky est ravi de vous compter parmi nous."],
    ["You're on the early-access list! We'll contact you at <b id=\"thanks-email\"></b> when the first demo is ready.", "Du bist auf der Early-Access-Liste! Wir melden uns unter <b id=\"thanks-email\"></b>, sobald die erste Demo bereit ist.", "Vous êtes sur la liste d'accès anticipé&nbsp;! Nous vous écrirons à <b id=\"thanks-email\"></b> dès que la première démo sera prête."],
    ["Preview only: this sign-up was not saved. On the live website, sign-ups are collected.", "Nur Vorschau: Diese Anmeldung wurde nicht gespeichert. Auf der Live-Website werden Anmeldungen gesammelt.", "Aperçu seulement&nbsp;: cette inscription n'a pas été enregistrée. Sur le site en ligne, les inscriptions sont enregistrées."],
    ["Got 4 minutes? Help us shape Areon around real stable life.", "Hast du 4 Minuten? Hilf uns, Areon nach dem echten Stallalltag zu gestalten.", "Vous avez 4 minutes&nbsp;? Aidez-nous à façonner Areon selon la vraie vie à l'écurie."],
    ["Take the survey <b>•</b>", "Zur Umfrage <b>•</b>", "Répondre au sondage <b>•</b>"],
    ["Know a stable or vet who'd like this?", "Kennst du einen Stall oder eine Tierärztin, die das mögen würde?", "Vous connaissez une écurie ou un vétérinaire que cela intéresserait&nbsp;?"],
    ["Copy link", "Link kopieren", "Copier le lien"],
    ["Link copied", "Link kopiert", "Lien copié"],
    ["Your feedback decides what we build next.", "Dein Feedback entscheidet, was wir als Nächstes bauen.", "Vos retours décident de ce que nous construisons ensuite."],
    ["Lucky smiling, wearing a number-one medal", "Lucky lächelt und trägt eine Medaille mit der Nummer eins", "Lucky sourit et porte une médaille numéro un"],
    ["Footer", "Fusszeile", "Pied de page"],
    ["Lucky taking a nap", "Lucky macht ein Nickerchen", "Lucky fait la sieste"],
    ["Lucky is having a nap.<br>See you soon.", "Lucky macht ein Nickerchen.<br>Bis bald.", "Lucky fait la sieste.<br>À bientôt."],
    ["Made in Bern, Switzerland · <a href=\"mailto:hello@areon.app\">hello@areon.app</a>", "Gemacht in Bern, Schweiz · <a href=\"mailto:hello@areon.app\">hello@areon.app</a>", "Fait à Berne, Suisse · <a href=\"mailto:hello@areon.app\">hello@areon.app</a>"],
    ["Privacy", "Datenschutz", "Confidentialité"],
    ["Impressum", "Impressum", "Mentions légales"],
    ["Your horse's health history, documents and appointments in one place, shared with the vet, farrier and stable you choose.", "Gesundheitsgeschichte, Dokumente und Termine deines Pferdes an einem Ort, geteilt mit Tierärzt:in, Hufschmied:in und Stall deiner Wahl.", "L'historique de santé, les documents et les rendez-vous de votre cheval en un seul endroit, partagés avec le vétérinaire, le maréchal-ferrant et l'écurie de votre choix."],
    ["Please check your email address.", "Bitte prüf deine E-Mail-Adresse.", "Veuillez vérifier votre adresse e-mail."],
    ["Please choose what describes you best.", "Bitte wähl aus, was am besten auf dich zutrifft.", "Veuillez choisir ce qui vous décrit le mieux."],
    ["Please tick the box so we can email you when the first demo is ready.", "Bitte setz das Häkchen, damit wir dir schreiben können, sobald die erste Demo bereit ist.", "Veuillez cocher la case pour que nous puissions vous écrire quand la première démo sera prête."],
    ["Sorry, that didn't go through. Please try again, or write to hello@areon.app.", "Das hat leider nicht geklappt. Bitte versuch es nochmals oder schreib an hello@areon.app.", "Désolés, cela n'a pas fonctionné. Veuillez réessayer ou écrire à hello@areon.app."],
    ["Lucky's film is coming very soon", "Luckys Film kommt schon bald", "Le film de Lucky arrive très bientôt"],
    ["Lucky walking", "Lucky läuft", "Lucky qui marche"],
    ["Language", "Sprache", "Langue"],
    ["It started with a simple question", "Alles begann mit einer einfachen Frage", "Tout a commencé par une question simple"],
    ["We asked horse owners, stables, vets and farriers how they keep track of a horse's care. We heard the same answer again and again: papers everywhere, details lost, too many phone calls. So we started building Areon.", "Wir haben Pferdebesitzende, Ställe, Tierärzt:innen und Hufschmiede gefragt, wie sie die Pflege eines Pferdes im Blick behalten. Wir hörten immer wieder dieselbe Antwort: Papiere überall, verlorene Details, zu viele Telefonate. Also haben wir angefangen, Areon zu bauen.", "Nous avons demandé à des propriétaires, des écuries, des vétérinaires et des maréchaux-ferrants comment ils suivent les soins d'un cheval. La réponse revenait sans cesse&nbsp;: des papiers partout, des détails perdus, trop d'appels. Alors nous avons commencé à construire Areon."],
    ["Lucky looking up happily at a small heart", "Lucky schaut glücklich zu einem kleinen Herz hinauf", "Lucky regarde joyeusement un petit cœur"],
    ["The people behind Areon", "Die Menschen hinter Areon", "L'équipe derrière Areon"],
    ["<b>Co-founder</b><span>Strategy &amp; Finance</span>", "<b>Gründungsteam</b><span>Strategie &amp; Finanzen</span>", "<b>Équipe fondatrice</b><span>Stratégie &amp; finances</span>"],
    ["<b>Co-founder</b><span>Partnerships &amp; Customer Research</span>", "<b>Gründungsteam</b><span>Partnerschaften &amp; Kundenforschung</span>", "<b>Équipe fondatrice</b><span>Partenariats &amp; recherche client</span>"],
    ["<b>Co-founder</b><span>Product &amp; Brand</span>", "<b>Gründungsteam</b><span>Produkt &amp; Marke</span>", "<b>Équipe fondatrice</b><span>Produit &amp; marque</span>"],
    ["What we believe", "Woran wir glauben", "Ce en quoi nous croyons"],
    ["<b>Your data stays in Switzerland.</b>Stored on Swiss servers, and you decide who sees what.", "<b>Deine Daten bleiben in der Schweiz.</b>Gespeichert auf Schweizer Servern, und du entscheidest, wer was sieht.", "<b>Vos données restent en Suisse.</b>Stockées sur des serveurs suisses, et vous décidez qui voit quoi."],
    ["<b>The horse comes first.</b>If a feature doesn't make care better, we don't build it.", "<b>Das Pferd kommt zuerst.</b>Wenn eine Funktion die Pflege nicht besser macht, bauen wir sie nicht.", "<b>Le cheval d'abord.</b>Si une fonction n'améliore pas les soins, nous ne la construisons pas."],
    ["<b>We build it with you.</b>We're shaping the first demo together with horse people, so it fits what they really need.", "<b>Wir bauen es mit dir.</b>Wir gestalten die erste Demo zusammen mit Pferdemenschen, damit sie passt, was sie wirklich brauchen.", "<b>Nous le construisons avec vous.</b>Nous façonnons la première démo avec des passionnés de chevaux, pour qu'elle réponde à leurs vrais besoins."],
    ["About AREON", "Über AREON", "À propos d'AREON"],
    ["Where Areon is today", "Wo Areon heute steht", "Où en est Areon"],
    ["Step by step, together with the horse people who will use it.", "Schritt für Schritt, zusammen mit den Pferdemenschen, die es nutzen werden.", "Pas à pas, avec les passionnés de chevaux qui l'utiliseront."],
    ["Idea", "Idee", "Idée"],
    ["Summer 2026", "Sommer 2026", "Été 2026"],
    ["The idea is born in Bern.", "Die Idee entsteht in Bern.", "L'idée naît à Berne."],
    ["Discovery", "Recherche", "Exploration"],
    ["Autumn 2026", "Herbst 2026", "Automne 2026"],
    ["Talking with owners, stables, vets and farriers.", "Gespräche mit Besitzenden, Ställen, Tierärzt:innen und Hufschmieden.", "Échanges avec propriétaires, écuries, vétérinaires et maréchaux-ferrants."],
    ["Prototype", "Prototyp", "Prototype"],
    ["The first version of the app, tested in conversations.", "Die erste Version der App, in Gesprächen getestet.", "La première version de l'app, testée lors d'échanges."],
    ["Demo", "Demo", "Démo"],
    ["Now", "Jetzt", "Maintenant"],
    ["We're building the demo. Early access is open.", "Wir bauen die Demo. Early Access ist offen.", "Nous construisons la démo. L'accès anticipé est ouvert."],
    ["We are here", "Hier sind wir", "Nous sommes ici"],
    ["Testing", "Testphase", "Tests"],
    ["Winter 2026/27", "Winter 2026/27", "Hiver 2026/27"],
    ["The first horse people try the demo.", "Die ersten Pferdemenschen testen die Demo.", "Les premiers passionnés testent la démo."],
    ["Pilots", "Pilotphase", "Pilotes"],
    ["Daily life with selected stables and vets.", "Im Alltag mit ausgewählten Ställen und Tierärzt:innen.", "Au quotidien avec des écuries et vétérinaires sélectionnés."],
    ["Launch", "Lancierung", "Lancement"],
    ["Later", "Später", "Plus tard"],
    ["Areon for everyone, on web, iPhone and Android.", "Areon für alle, im Web, auf iPhone und Android.", "Areon pour tous, sur le web, iPhone et Android."],
    ["Walk the next step with us", "Geh den nächsten Schritt mit uns", "Faites le prochain pas avec nous"],
    ["Join the test group and help decide what Areon becomes.", "Werde Teil der Testgruppe und entscheide mit, was aus Areon wird.", "Rejoignez le groupe de test et aidez-nous à décider ce que deviendra Areon."],
    ["AREON journey", "AREON Unser Weg", "AREON notre parcours"],
    ["Oops, this page got lost", "Hoppla, diese Seite hat sich verlaufen", "Oups, cette page s'est perdue"],
    ["It doesn't exist, or it moved. Lucky can show you the way home.", "Es gibt sie nicht, oder sie ist umgezogen. Lucky zeigt dir den Weg nach Hause.", "Elle n'existe pas ou a été déplacée. Lucky vous montre le chemin du retour."],
    ["Back to home <b>•</b>", "Zur Startseite <b>•</b>", "Retour à l'accueil <b>•</b>"],
    ["Lucky looking a little sad under a rain cloud", "Lucky schaut etwas traurig unter einer Regenwolke hervor", "Lucky, un peu triste sous un nuage de pluie"],
    ["AREON page not found", "AREON Seite nicht gefunden", "AREON page introuvable"],
    ["AREON privacy", "AREON Datenschutz", "AREON confidentialité"],
    ["Privacy and Impressum", "Datenschutz und Impressum", "Confidentialité et mentions légales"],
    ["<a href=\"#privacy\">Privacy policy</a><a href=\"#impressum\">Impressum</a>", "<a href=\"#privacy\">Datenschutzerklärung</a><a href=\"#impressum\">Impressum</a>", "<a href=\"#privacy\">Politique de confidentialité</a><a href=\"#impressum\">Mentions légales</a>"],
    ["Privacy policy", "Datenschutzerklärung", "Politique de confidentialité"],
    ["Last updated: 9 December 2026", "Zuletzt aktualisiert: 9. Dezember 2026", "Dernière mise à jour&nbsp;: 9 décembre 2026"],
    ["This policy explains which personal data AREON collects on this website, why, where it is kept and what rights you have. It follows the Swiss Federal Act on Data Protection (FADP). If you contact us from the EU or EEA, we also honour your rights under the GDPR.", "Diese Erklärung zeigt, welche Personendaten AREON auf dieser Website bearbeitet, wozu, wo sie aufbewahrt werden und welche Rechte du hast. Sie richtet sich nach dem Schweizer Datenschutzgesetz (DSG). Wenn du uns aus der EU oder dem EWR kontaktierst, beachten wir auch deine Rechte nach der DSGVO.", "Cette politique explique quelles données personnelles AREON traite sur ce site, pourquoi, où elles sont conservées et quels sont vos droits. Elle suit la loi fédérale suisse sur la protection des données (LPD). Si vous nous contactez depuis l'UE ou l'EEE, nous respectons aussi vos droits selon le RGPD."],
    ["1. Who is responsible", "1. Wer verantwortlich ist", "1. Responsable du traitement"],
    ["<span class=\"ph\">[Company or team name]</span><br><span class=\"ph\">[Street and number]</span><br><span class=\"ph\">[Postcode]</span> Bern, Switzerland<br>Email: <a href=\"mailto:hello@areon.app\">hello@areon.app</a>", "<span class=\"ph\">[Firmen- oder Teamname]</span><br><span class=\"ph\">[Strasse und Nummer]</span><br><span class=\"ph\">[PLZ]</span> Bern, Schweiz<br>E-Mail: <a href=\"mailto:hello@areon.app\">hello@areon.app</a>", "<span class=\"ph\">[Nom de l'entreprise ou de l'équipe]</span><br><span class=\"ph\">[Rue et numéro]</span><br><span class=\"ph\">[NPA]</span> Berne, Suisse<br>E-mail&nbsp;: <a href=\"mailto:hello@areon.app\">hello@areon.app</a>"],
    ["2. What we collect and why", "2. Was wir erheben und wozu", "2. Ce que nous collectons et pourquoi"],
    ["When you join the early-access list", "Wenn du dich auf die Early-Access-Liste einträgst", "Lorsque vous rejoignez la liste d'accès anticipé"],
    ["Your email address (required)", "Deine E-Mail-Adresse (Pflichtfeld)", "Votre adresse e-mail (obligatoire)"],
    ["What describes you best, for example horse owner or vet (required)", "Was dich am besten beschreibt, zum Beispiel Pferdebesitzer:in oder Tierärzt:in (Pflichtfeld)", "Ce qui vous décrit le mieux, par exemple propriétaire ou vétérinaire (obligatoire)"],
    ["How many horses are in your care and how you heard about us (optional)", "Wie viele Pferde in deiner Obhut sind und wie du von uns erfahren hast (freiwillig)", "Le nombre de chevaux dont vous vous occupez et comment vous nous avez connus (facultatif)"],
    ["Your consent and the date and time you signed up", "Deine Einwilligung sowie Datum und Uhrzeit der Anmeldung", "Votre consentement ainsi que la date et l'heure de votre inscription"],
    ["We use this to email you when the first demo of Areon is ready, to send you a few updates about Areon, and to understand who is interested so we build the right thing. We process it because you agreed to it by ticking the consent box. Giving us your data is voluntary, but without an email address we cannot tell you when the demo is ready.", "Wir nutzen diese Angaben, um dir zu schreiben, sobald die erste Demo von Areon bereit ist, um dir ab und zu Neuigkeiten über Areon zu senden und um zu verstehen, wer sich dafür interessiert, damit wir das Richtige bauen. Wir bearbeiten sie, weil du mit dem Häkchen eingewilligt hast. Die Angabe deiner Daten ist freiwillig, ohne E-Mail-Adresse können wir dir aber nicht Bescheid geben, wenn die Demo bereit ist.", "Nous les utilisons pour vous écrire lorsque la première démo d'Areon est prête, pour vous envoyer quelques nouvelles d'Areon et pour comprendre qui est intéressé, afin de construire le bon produit. Nous les traitons parce que vous y avez consenti en cochant la case. Fournir vos données est volontaire, mais sans adresse e-mail nous ne pouvons pas vous prévenir lorsque la démo est prête."],
    ["When you email us", "Wenn du uns eine E-Mail schreibst", "Lorsque vous nous écrivez"],
    ["We use your email address and what you write to answer you.", "Wir nutzen deine E-Mail-Adresse und deine Nachricht, um dir zu antworten.", "Nous utilisons votre adresse e-mail et votre message pour vous répondre."],
    ["When you visit the website", "Wenn du die Website besuchst", "Lorsque vous visitez le site"],
    ["Like every web server, our hosting provider automatically records technical data for each visit: your IP address, the date and time, the page you opened and your browser type. This is needed to deliver the website and keep it secure. These server logs are kept for a short time and then deleted automatically. We do not use them to identify you.", "Wie bei jedem Webserver speichert unser Hosting-Anbieter bei jedem Besuch automatisch technische Daten: deine IP-Adresse, Datum und Uhrzeit, die aufgerufene Seite und deinen Browsertyp. Das ist nötig, um die Website auszuliefern und sicher zu betreiben. Diese Server-Logs werden kurze Zeit aufbewahrt und dann automatisch gelöscht. Wir nutzen sie nicht, um dich zu identifizieren.", "Comme tout serveur web, notre hébergeur enregistre automatiquement des données techniques à chaque visite&nbsp;: votre adresse IP, la date et l'heure, la page consultée et votre type de navigateur. C'est nécessaire pour afficher le site et le protéger. Ces journaux de serveur sont conservés peu de temps, puis supprimés automatiquement. Nous ne les utilisons pas pour vous identifier."],
    ["3. No cookies, no tracking", "3. Keine Cookies, kein Tracking", "3. Pas de cookies, pas de suivi"],
    ["This website sets no cookies and uses no analytics, tracking or advertising tools. Fonts, animations, pictures and the film are served from our own web space, so visiting the site does not send your data to other companies.", "Diese Website setzt keine Cookies und nutzt keine Analyse-, Tracking- oder Werbetools. Schriften, Animationen, Bilder und der Film kommen von unserem eigenen Webspace. Beim Besuch gehen deine Daten also nicht an andere Firmen.", "Ce site n'utilise aucun cookie ni outil d'analyse, de suivi ou de publicité. Les polices, animations, images et le film sont servis depuis notre propre hébergement&nbsp;: votre visite n'envoie donc pas vos données à d'autres entreprises."],
    ["4. Where your data is kept and who sees it", "4. Wo deine Daten liegen und wer sie sieht", "4. Où sont conservées vos données et qui les voit"],
    ["The website and our email run on servers of Infomaniak Network SA in Geneva, in data centres in Switzerland. Infomaniak processes data only on our behalf. Sign-ups are sent to our mailbox and kept in a list on our web space that cannot be opened from the internet. Only the AREON team has access. We do not sell your data or pass it to anyone else, unless the law requires it.", "Die Website und unsere E-Mails laufen auf Servern der Infomaniak Network SA in Genf, in Rechenzentren in der Schweiz. Infomaniak bearbeitet die Daten nur in unserem Auftrag. Anmeldungen gehen an unser Postfach und werden in einer Liste auf unserem Webspace gespeichert, die nicht aus dem Internet abrufbar ist. Nur das AREON-Team hat Zugriff. Wir verkaufen deine Daten nicht und geben sie nicht weiter, ausser wenn das Gesetz es verlangt.", "Le site et nos e-mails fonctionnent sur des serveurs d'Infomaniak Network SA à Genève, dans des centres de données en Suisse. Infomaniak traite les données uniquement pour notre compte. Les inscriptions sont envoyées à notre boîte e-mail et conservées dans une liste sur notre hébergement, inaccessible depuis Internet. Seule l'équipe AREON y a accès. Nous ne vendons pas vos données et ne les transmettons à personne, sauf si la loi l'exige."],
    ["5. The optional survey", "5. Die freiwillige Umfrage", "5. Le sondage facultatif"],
    ["After you sign up, we invite you to an optional survey. It runs on Microsoft Forms, a service of Microsoft. If you choose to open it, Microsoft processes your answers under its own privacy statement, and this may happen outside Switzerland. Nothing is sent to Microsoft unless you open the survey.", "Nach der Anmeldung laden wir dich zu einer freiwilligen Umfrage ein. Sie läuft über Microsoft Forms, einen Dienst von Microsoft. Wenn du sie öffnest, bearbeitet Microsoft deine Antworten gemäss seiner eigenen Datenschutzerklärung, möglicherweise auch ausserhalb der Schweiz. Solange du die Umfrage nicht öffnest, geht nichts an Microsoft.", "Après votre inscription, nous vous invitons à un sondage facultatif. Il fonctionne avec Microsoft Forms, un service de Microsoft. Si vous choisissez de l'ouvrir, Microsoft traite vos réponses selon sa propre déclaration de confidentialité, éventuellement hors de Suisse. Rien n'est envoyé à Microsoft tant que vous n'ouvrez pas le sondage."],
    ["6. How long we keep your data", "6. Wie lange wir deine Daten aufbewahren", "6. Durée de conservation"],
    ["We keep your sign-up until you unsubscribe or ask us to delete it, and at the latest <span class=\"ph\">[12 months]</span> after the end of the test phase. Emails you send us are kept as long as needed to answer you. Server logs are deleted automatically after a short time.", "Wir bewahren deine Anmeldung auf, bis du dich abmeldest oder die Löschung verlangst, längstens aber <span class=\"ph\">[12 Monate]</span> nach Ende der Testphase. E-Mails, die du uns schreibst, bewahren wir so lange auf, wie es für die Antwort nötig ist. Server-Logs werden nach kurzer Zeit automatisch gelöscht.", "Nous conservons votre inscription jusqu'à ce que vous vous désinscriviez ou nous demandiez de la supprimer, et au plus tard <span class=\"ph\">[12 mois]</span> après la fin de la phase de test. Les e-mails que vous nous envoyez sont conservés le temps nécessaire pour vous répondre. Les journaux de serveur sont supprimés automatiquement après peu de temps."],
    ["7. Your rights", "7. Deine Rechte", "7. Vos droits"],
    ["You can at any time:", "Du kannst jederzeit:", "Vous pouvez à tout moment&nbsp;:"],
    ["ask which data we hold about you and get a copy", "erfahren, welche Daten wir über dich haben, und eine Kopie erhalten", "demander quelles données nous détenons sur vous et en obtenir une copie"],
    ["have incorrect data corrected", "falsche Daten berichtigen lassen", "faire corriger des données inexactes"],
    ["have your data deleted", "deine Daten löschen lassen", "faire supprimer vos données"],
    ["withdraw your consent and unsubscribe, which stops all emails from us", "deine Einwilligung widerrufen und dich abmelden, dann erhältst du keine E-Mails mehr von uns", "retirer votre consentement et vous désinscrire, ce qui met fin à tous nos e-mails"],
    ["Write to <a href=\"mailto:hello@areon.app\">hello@areon.app</a>. We answer within 30 days. Every email we send also lets you unsubscribe. If you think we handle your data wrongly, you can contact the Federal Data Protection and Information Commissioner (FDPIC) at <a href=\"https://www.edoeb.admin.ch\" target=\"_blank\" rel=\"noopener\">edoeb.admin.ch</a>.", "Schreib an <a href=\"mailto:hello@areon.app\">hello@areon.app</a>. Wir antworten innert 30 Tagen. In jeder E-Mail von uns kannst du dich auch abmelden. Wenn du findest, dass wir deine Daten falsch bearbeiten, kannst du dich an den Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) wenden: <a href=\"https://www.edoeb.admin.ch\" target=\"_blank\" rel=\"noopener\">edoeb.admin.ch</a>.", "Écrivez à <a href=\"mailto:hello@areon.app\">hello@areon.app</a>. Nous répondons dans les 30 jours. Chaque e-mail que nous envoyons permet aussi de se désinscrire. Si vous estimez que nous traitons vos données de manière incorrecte, vous pouvez vous adresser au Préposé fédéral à la protection des données et à la transparence (PFPDT)&nbsp;: <a href=\"https://www.edoeb.admin.ch\" target=\"_blank\" rel=\"noopener\">edoeb.admin.ch</a>."],
    ["8. Security", "8. Sicherheit", "8. Sécurité"],
    ["The website uses an encrypted connection (HTTPS). Access to sign-up data is limited to the AREON team.", "Die Website nutzt eine verschlüsselte Verbindung (HTTPS). Zugriff auf die Anmeldedaten hat nur das AREON-Team.", "Le site utilise une connexion chiffrée (HTTPS). L'accès aux données d'inscription est réservé à l'équipe AREON."],
    ["9. Changes", "9. Änderungen", "9. Modifications"],
    ["We will update this policy when Areon changes, for example when the demo launches. The date at the top shows the latest version.", "Wir passen diese Erklärung an, wenn sich Areon verändert, zum Beispiel beim Start der Demo. Das Datum oben zeigt die aktuelle Version.", "Nous mettrons à jour cette politique lorsque Areon évoluera, par exemple au lancement de la démo. La date en haut indique la dernière version."],
    ["<span class=\"ph\">[Company or team name]</span><br><span class=\"ph\">[Street and number]</span><br><span class=\"ph\">[Postcode]</span> Bern<br>Switzerland", "<span class=\"ph\">[Firmen- oder Teamname]</span><br><span class=\"ph\">[Strasse und Nummer]</span><br><span class=\"ph\">[PLZ]</span> Bern<br>Schweiz", "<span class=\"ph\">[Nom de l'entreprise ou de l'équipe]</span><br><span class=\"ph\">[Rue et numéro]</span><br><span class=\"ph\">[NPA]</span> Berne<br>Suisse"],
    ["Email: <a href=\"mailto:hello@areon.app\">hello@areon.app</a>", "E-Mail: <a href=\"mailto:hello@areon.app\">hello@areon.app</a>", "E-mail&nbsp;: <a href=\"mailto:hello@areon.app\">hello@areon.app</a>"],
    ["Responsible for the content: <span class=\"ph\">[Full name of the responsible person]</span>", "Verantwortlich für den Inhalt: <span class=\"ph\">[Vollständiger Name der verantwortlichen Person]</span>", "Responsable du contenu&nbsp;: <span class=\"ph\">[Nom complet de la personne responsable]</span>"],
    ["[Only if registered: UID / company number CHE-xxx.xxx.xxx]", "[Nur falls im Handelsregister eingetragen: UID CHE-xxx.xxx.xxx]", "[Seulement si inscrite au registre du commerce&nbsp;: IDE CHE-xxx.xxx.xxx]"],
    ["Liability", "Haftung", "Responsabilité"],
    ["We write the content of this website with care, but we cannot guarantee that it is complete, correct or up to date. Areon is still being built, and what is described here may change before launch. We are not responsible for the content of external websites we link to.", "Wir erstellen die Inhalte dieser Website mit Sorgfalt, können aber nicht garantieren, dass sie vollständig, richtig und aktuell sind. Areon ist noch im Aufbau, und was hier beschrieben ist, kann sich bis zum Start ändern. Für die Inhalte externer Websites, auf die wir verlinken, sind wir nicht verantwortlich.", "Nous rédigeons le contenu de ce site avec soin, mais ne pouvons garantir qu'il soit complet, exact ou à jour. Areon est encore en construction et ce qui est décrit ici peut changer avant le lancement. Nous ne sommes pas responsables du contenu des sites externes vers lesquels nous renvoyons."],
    ["Copyright", "Urheberrecht", "Droits d'auteur"],
    ["The texts, the illustrations of Lucky, the film and the design of this website belong to AREON. Please ask us before using them.", "Die Texte, die Illustrationen von Lucky, der Film und das Design dieser Website gehören AREON. Bitte frag uns, bevor du sie verwendest.", "Les textes, les illustrations de Lucky, le film et le design de ce site appartiennent à AREON. Merci de nous demander avant de les utiliser."]
  ];

  var T = {};
  LIST.forEach(function (r) { T[r[0]] = r; });
  var norm = function (s) { return s.replace(/\s+/g, " ").trim(); };

  // Which language: ?lang= in the link, then the visitor's earlier choice, then the browser's language
  var lang = "en";
  try {
    var q = (location.search.match(/[?&]lang=(en|de|fr)\b/) || [])[1];
    var saved = localStorage.getItem("areon-lang");
    if (q) { lang = q; localStorage.setItem("areon-lang", q); }
    else if (LANGS.indexOf(saved) > -1) lang = saved;
    else {
      var nav = (navigator.languages || [navigator.language || "en"]);
      for (var i = 0; i < nav.length; i++) { var c = String(nav[i]).slice(0, 2).toLowerCase(); if (LANGS.indexOf(c) > -1) { lang = c; break; } }
    }
  } catch (x) {}
  document.documentElement.lang = lang;
  // Hide the page for a moment so English never flashes before German or French
  if (lang !== "en") {
    document.documentElement.classList.add("i18n-wait");
    var st = document.createElement("style"); st.textContent = ".i18n-wait body{visibility:hidden}"; (document.head || document.documentElement).appendChild(st);
    setTimeout(function () { document.documentElement.classList.remove("i18n-wait"); }, 2500);
  }

  var t = function (s) { var r = T[s]; return r ? (r[LANGS.indexOf(lang)] || s) : s; };

  var TAGS = "title,h1,h2,h3,h4,p,li,a,button,summary,label,option,small,span,b";
  var ATTRS = ["alt", "aria-label", "placeholder", "title"];
  var texts = [], attrs = [], meta = null, ready = false;

  function collect() {
    document.querySelectorAll(TAGS).forEach(function (el) {
      if (el.closest("[data-i18n]") || el.closest(".lang-switch")) return;
      var key = el.tagName === "TITLE" ? norm(el.textContent) : norm(el.innerHTML);
      if (!T[key]) return;
      // the form sends the English option, whatever language is shown
      if (el.tagName === "OPTION" && !el.hasAttribute("value")) el.setAttribute("value", el.textContent);
      el.setAttribute("data-i18n", "");
      texts.push([el, key]);
    });
    document.querySelectorAll("[alt],[aria-label],[placeholder],[title]").forEach(function (el) {
      if (el.closest(".lang-switch")) return;
      ATTRS.forEach(function (a) { var v = el.getAttribute(a); if (v && T[norm(v)]) attrs.push([el, a, norm(v)]); });
    });
    var m = document.querySelector('meta[name="description"]');
    if (m && T[norm(m.content)]) meta = [m, norm(m.content)];
  }

  function render() {
    var k = LANGS.indexOf(lang);
    texts.forEach(function (p) {
      var el = p[0], html = k ? (T[p[1]][k] || p[1]) : p[1];
      if (el.tagName === "TITLE") { document.title = html; return; }
      if (norm(el.innerHTML) === html) return;
      var keep = {};   // text filled in by the site (the email on the thank-you card)
      el.querySelectorAll("[id]").forEach(function (c) { keep[c.id] = c.textContent; });
      el.innerHTML = html;
      Object.keys(keep).forEach(function (id) { var c = el.querySelector("#" + id); if (c) c.textContent = keep[id]; });
    });
    attrs.forEach(function (p) { p[0].setAttribute(p[1], k ? (T[p[2]][k] || p[2]) : p[2]); });
    if (meta) meta[0].content = k ? T[meta[1]][k] : meta[1];
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang-switch button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.value === lang)); });
    document.querySelectorAll('input[name="lang"]').forEach(function (i) { i.value = lang; });
  }

  function switcher() {
    var d = document.createElement("div");
    d.className = "lang-switch";
    d.setAttribute("role", "group");
    d.setAttribute("aria-label", t("Language"));
    d.innerHTML = '<button type="button" value="en" lang="en" aria-label="English">EN</button><button type="button" value="de" lang="de" aria-label="Deutsch">DE</button><button type="button" value="fr" lang="fr" aria-label="Français">FR</button>';
    d.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) set(b.value); });
    return d;
  }

  function set(l) {
    if (LANGS.indexOf(l) < 0 || l === lang) return;
    lang = l;
    try { localStorage.setItem("areon-lang", l); } catch (x) {}
    if (/[?&]lang=/.test(location.search)) try { history.replaceState(null, "", location.pathname + location.hash); } catch (x) {}
    render();
    document.querySelectorAll(".lang-switch").forEach(function (s) { s.setAttribute("aria-label", t("Language")); });
    document.dispatchEvent(new CustomEvent("areon:lang", { detail: l }));
    if (window.ScrollTrigger) setTimeout(function () { ScrollTrigger.refresh(); }, 50);
  }

  function apply() {
    if (ready) return; ready = true;
    collect();
    // the switch: in the header (desktop), in the mobile menu and in the footer
    var head = document.querySelector(".site-header .nav"), pill = head && head.querySelector(".pill");
    if (head) head.insertBefore(switcher(), pill);
    var mob = document.querySelector(".menu nav");
    if (mob) mob.appendChild(switcher());
    var foot = document.querySelector(".foot-bar nav");
    if (foot) foot.appendChild(switcher());
    // tell the team which language each sign-up used
    document.querySelectorAll("#signup-form").forEach(function (f) {
      var i = document.createElement("input"); i.type = "hidden"; i.name = "lang"; f.appendChild(i);
    });
    render();
    document.documentElement.classList.remove("i18n-wait");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
  window.AREON_I18N = { apply: apply, t: t, set: set, lang: function () { return lang; } };
})();
