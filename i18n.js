/* ───────────────────────────────────────────────────────────────────────────
   Languages: English (source, in projects.js), Italian, Spanish.
   - Chosen language: ?lang=xx in the URL, else the one picked with the flag
     button (saved in the browser), else English.
   - UI strings: window.t("key", { var }) .
   - Content: the IT/ES texts below are merged over projects.js at load time,
     matched by project id (archive entries by position). A field that has no
     translation here stays in English.
   Load this file right AFTER projects.js.
   ─────────────────────────────────────────────────────────────────────────── */

(function () {
  const LANGS = ["en", "it", "es"];
  let lang = "en";
  try {
    const q = new URLSearchParams(window.location.search).get("lang");
    const saved = localStorage.getItem("lang");
    if (LANGS.includes(q)) { lang = q; localStorage.setItem("lang", q); }
    else if (LANGS.includes(saved)) lang = saved;
  } catch (e) {}
  window.LANG = lang;
  window.LANG_NAMES = { en: "English", it: "Italiano", es: "Español" };
  document.documentElement.lang = lang;

  // ── UI strings ────────────────────────────────────────────────────────
  const UI = {
    en: {
      "view.label": "View", "view.3d": "3D", "view.list": "List", "flight.more": "More projects", "flight.first": "Back to the first projects", "flight.hint": "Scroll to fly from island to island", "flight.dots": "Islands", "flight.goto": "Fly to {t}", "nav.work": "Work", "nav.jams": "Game jams", "nav.about": "About", "about": "About me", "photo.soon": "Photo", "nav.skills": "Skills", "nav.contact": "Contact",
      "skip": "Skip to content", "cv": "CV (PDF)",
      "theme.light": "Switch to light theme", "theme.dark": "Switch to dark theme",
      "lang.label": "Language",
      "hero.title1": "XR / Unity Developer", "hero.title2": "Gameplay & UX",
      "hero.sub1": "Unity XR Developer focused on gameplay and UX,",
      "hero.sub2": "with a published paper on VR.",
      "hero.badge": "Published in IEEE Transactions on Learning Technologies",
      "featured": "Featured projects", "myRole": "My role", "role": "Role", "tools": "Tools",
      "viewProject": "View project", "chooseProject": "Choose a project", "teamOf": "Team of {n}",
      "archive": "Academic archive", "archiveCount": "{n} projects", "rolePrefix": "Role:",
      "skills": "Skills", "skills.note": "Years and projects where each skill was used · tap a skill to see them", "skills.n": "{n} projects", "skills.one": "1 project", "skills.since": "since {y}", "skills.offsite": "not on this site",
      "contact.title": "Let’s build something in XR.",
      "contact.sub": "Open to XR and game development roles in Italy and abroad.",
      "sendMessage": "Send a message", "close": "Close",
      "form.name": "Name", "form.email": "Email", "form.message": "Message",
      "form.error": "The message could not be sent. Please try again later.",
      "form.sending": "Sending…", "form.send": "Send message",
      "form.sent": "Thanks, your message has been sent.",
      "contact.email": "Send an email", "form.mailto": "Your email app should open with your message ready to send.",
      "mailSubject": "Message from {name}",
      "footer.tagline": "XR / Unity Developer · Gameplay & UX",
      "teamSize": "Team size", "people": "{n} people", "period": "Period", "year": "Year",
      "context": "Context", "credits": "Credits", "event": "Event", "theme": "Jam theme", "notFound": "Project not found", "allProjects": "All projects",
      "contributions": "Contributions", "whatIDid": "What I did", "gallery": "Gallery", "openImage": "Open image", "prevImage": "Previous image", "nextImage": "Next image", "links": "Links",
      "nextProject": "Next project", "projectFacts": "Project facts", "cover": "{t} cover",
    },
    it: {
      "view.label": "Vista", "view.3d": "3D", "view.list": "Lista", "flight.more": "Altri progetti", "flight.first": "Torna ai primi progetti", "flight.hint": "Scorri per volare da un’isola all’altra", "flight.dots": "Isole", "flight.goto": "Vola a {t}", "nav.work": "Progetti", "nav.jams": "Game jam", "nav.about": "Chi sono", "about": "Chi sono", "photo.soon": "Foto", "nav.skills": "Competenze", "nav.contact": "Contatti",
      "skip": "Vai al contenuto", "cv": "CV (PDF)",
      "theme.light": "Passa al tema chiaro", "theme.dark": "Passa al tema scuro",
      "lang.label": "Lingua",
      "hero.title1": "Sviluppatrice XR / Unity", "hero.title2": "Gameplay & UX",
      "hero.sub1": "Sviluppatrice Unity XR specializzata in gameplay e UX,",
      "hero.sub2": "con un articolo pubblicato sulla VR.",
      "hero.badge": "Pubblicato su IEEE Transactions on Learning Technologies",
      "featured": "Progetti in evidenza", "myRole": "Il mio ruolo", "role": "Ruolo", "tools": "Strumenti",
      "viewProject": "Vedi progetto", "chooseProject": "Scegli un progetto", "teamOf": "Team di {n}",
      "archive": "Archivio accademico", "archiveCount": "{n} progetti", "rolePrefix": "Ruolo:",
      "skills": "Competenze", "skills.note": "Anni e progetti in cui ha usato ogni competenza · tocca una competenza per vederli", "skills.n": "{n} progetti", "skills.one": "1 progetto", "skills.since": "dal {y}", "skills.offsite": "non presente sul sito",
      "contact.title": "Costruiamo qualcosa insieme in XR.",
      "contact.sub": "Disponibile per ruoli nello sviluppo XR e di videogiochi, in Italia e all’estero.",
      "sendMessage": "Invia un messaggio", "close": "Chiudi",
      "form.name": "Nome", "form.email": "Email", "form.message": "Messaggio",
      "form.error": "Non è stato possibile inviare il messaggio. Riprova più tardi.",
      "form.sending": "Invio…", "form.send": "Invia messaggio",
      "form.sent": "Grazie, il tuo messaggio è stato inviato.",
      "contact.email": "Invia un'email", "form.mailto": "Dovrebbe aprirsi la tua app di posta con il messaggio pronto da inviare.",
      "mailSubject": "Messaggio da {name}",
      "footer.tagline": "Sviluppatrice XR / Unity · Gameplay & UX",
      "teamSize": "Dimensione del team", "people": "{n} persone", "period": "Periodo", "year": "Anno",
      "context": "Contesto", "credits": "Crediti", "event": "Evento", "theme": "Tema della jam", "notFound": "Progetto non trovato", "allProjects": "Tutti i progetti",
      "contributions": "Contributi", "whatIDid": "Cosa ho fatto", "gallery": "Galleria", "openImage": "Apri immagine", "prevImage": "Immagine precedente", "nextImage": "Immagine successiva", "links": "Link",
      "nextProject": "Progetto successivo", "projectFacts": "Dettagli del progetto", "cover": "Copertina di {t}",
    },
    es: {
      "view.label": "Vista", "view.3d": "3D", "view.list": "Lista", "flight.more": "Más proyectos", "flight.first": "Volver a los primeros proyectos", "flight.hint": "Desplázate para volar de una isla a otra", "flight.dots": "Islas", "flight.goto": "Volar a {t}", "nav.work": "Proyectos", "nav.jams": "Game jams", "nav.about": "Sobre mí", "about": "Sobre mí", "photo.soon": "Foto", "nav.skills": "Habilidades", "nav.contact": "Contacto",
      "skip": "Ir al contenido", "cv": "CV (PDF)",
      "theme.light": "Cambiar al tema claro", "theme.dark": "Cambiar al tema oscuro",
      "lang.label": "Idioma",
      "hero.title1": "Desarrolladora XR / Unity", "hero.title2": "Gameplay & UX",
      "hero.sub1": "Desarrolladora Unity XR especializada en gameplay y UX,",
      "hero.sub2": "con un artículo publicado sobre VR.",
      "hero.badge": "Publicado en IEEE Transactions on Learning Technologies",
      "featured": "Proyectos destacados", "myRole": "Mi rol", "role": "Rol", "tools": "Herramientas",
      "viewProject": "Ver proyecto", "chooseProject": "Elige un proyecto", "teamOf": "Equipo de {n}",
      "archive": "Archivo académico", "archiveCount": "{n} proyectos", "rolePrefix": "Rol:",
      "skills": "Habilidades", "skills.note": "Años y proyectos en los que usó cada habilidad · toca una habilidad para verlos", "skills.n": "{n} proyectos", "skills.one": "1 proyecto", "skills.since": "desde {y}", "skills.offsite": "no está en este sitio",
      "contact.title": "Creemos algo juntos en XR.",
      "contact.sub": "Disponible para puestos de desarrollo XR y de videojuegos, en Italia y en el extranjero.",
      "sendMessage": "Envía un mensaje", "close": "Cerrar",
      "form.name": "Nombre", "form.email": "Correo electrónico", "form.message": "Mensaje",
      "form.error": "No se ha podido enviar el mensaje. Inténtalo de nuevo más tarde.",
      "form.sending": "Enviando…", "form.send": "Enviar mensaje",
      "form.sent": "Gracias, tu mensaje se ha enviado.",
      "contact.email": "Enviar un email", "form.mailto": "Debería abrirse tu aplicación de correo con el mensaje listo para enviar.",
      "mailSubject": "Mensaje de {name}",
      "footer.tagline": "Desarrolladora XR / Unity · Gameplay & UX",
      "teamSize": "Tamaño del equipo", "people": "{n} personas", "period": "Periodo", "year": "Año",
      "context": "Contexto", "credits": "Créditos", "event": "Evento", "theme": "Tema de la jam", "notFound": "Proyecto no encontrado", "allProjects": "Todos los proyectos",
      "contributions": "Contribuciones", "whatIDid": "Qué hice", "gallery": "Galería", "openImage": "Abrir imagen", "prevImage": "Imagen anterior", "nextImage": "Imagen siguiente", "links": "Enlaces",
      "nextProject": "Siguiente proyecto", "projectFacts": "Datos del proyecto", "cover": "Portada de {t}",
    },
  };

  window.t = function (key, vars) {
    let s = (UI[lang] && UI[lang][key]) || UI.en[key] || key;
    if (vars) for (const k in vars) s = s.split("{" + k + "}").join(vars[k]);
    return s;
  };

  window.setLang = function (l) {
    try { localStorage.setItem("lang", l); } catch (e) {}
    // Drop a ?lang=xx that would override the choice, then reload in place.
    // (Assigning location.href to the same URL with a #hash only scrolls, it doesn't reload.)
    try {
      const u = new URL(window.location.href);
      if (u.searchParams.has("lang")) {
        u.searchParams.delete("lang");
        window.history.replaceState(null, "", u.toString());
      }
    } catch (e) {}
    window.location.reload();
  };

  if (lang === "en") return;

  // ── Short labels used in several places (tools, link labels, skill groups) ──
  const LABELS = {
    it: {
      "Hand interaction": "Interazione con le mani", "Head-gaze interaction": "Interazione head-gaze",
      "Play on itch.io": "Gioca su itch.io", "Game page": "Pagina del gioco", "Event reel": "Video dell’evento", "Render video": "Video dei render",
      "Event stream (ITA)": "Diretta dell’evento (ITA)", "Article (ITA)": "Articolo (ITA)",
      "Read the paper": "Leggi l’articolo",
      "Engine & code": "Engine e codice", "XR & animation": "XR e animazione", "Design & tools": "Design e strumenti",
      "Soft skills": "Soft skill", "Languages": "Lingue", "C++ (academic)": "C++ (universitario)", "Game design": "Game design", "UX design": "UX design", "Narrative design": "Narrative design",
      "BitAgorà web app (Blazor) · internship": "Web app BitAgorà (Blazor) · tirocinio", "BitAgorà web apps (Blazor) · as an employee": "Web app BitAgorà (Blazor) · da dipendente",
      "Advanced C++ course project": "Progetto del corso di C++ avanzato", "BitAgorà projects (Blazor and others)": "Progetti BitAgorà (Blazor e altri)",
      "BitAgorà web apps (Blazor)": "Web app BitAgorà (Blazor)", "Other BitAgorà projects": "Altri progetti BitAgorà",
      "Communication": "Comunicazione", "Leadership": "Leadership", "Public speaking": "Public speaking",
      "Italian · native": "Italiano · madrelingua", "English · C1": "Inglese · C1", "Spanish · B2": "Spagnolo · B2",
      "Team of 2": "Team di 2", "Solo": "Da sola",
    },
    es: {
      "Hand interaction": "Interacción con las manos", "Head-gaze interaction": "Interacción head-gaze",
      "Play on itch.io": "Juega en itch.io", "Game page": "Página del juego", "Event reel": "Vídeo del evento", "Render video": "Vídeo de los renders",
      "Event stream (ITA)": "Directo del evento (ITA)", "Article (ITA)": "Artículo (ITA)",
      "Read the paper": "Leer el artículo",
      "Engine & code": "Motor y código", "XR & animation": "XR y animación", "Design & tools": "Diseño y herramientas",
      "Soft skills": "Habilidades interpersonales", "Languages": "Idiomas", "C++ (academic)": "C++ (académico)",
      "BitAgorà web app (Blazor) · internship": "Web app de BitAgorà (Blazor) · prácticas", "BitAgorà web apps (Blazor) · as an employee": "Web apps de BitAgorà (Blazor) · como empleada",
      "Advanced C++ course project": "Proyecto del curso de C++ avanzado", "BitAgorà projects (Blazor and others)": "Proyectos de BitAgorà (Blazor y otros)",
      "BitAgorà web apps (Blazor)": "Web apps de BitAgorà (Blazor)", "Other BitAgorà projects": "Otros proyectos de BitAgorà",
      "Communication": "Comunicación", "Leadership": "Liderazgo", "Public speaking": "Hablar en público",
      "Italian · native": "Italiano · nativo", "English · C1": "Inglés · C1", "Spanish · B2": "Español · B2",
      "Team of 2": "Equipo de 2", "Solo": "En solitario",
    },
  };
  const tl = (s) => (LABELS[lang] && LABELS[lang][s]) || s;

  // ── Content ───────────────────────────────────────────────────────────
  const IT_LEMONS_ROLE = "Sviluppatrice Unity XR · contributo parziale al design UX";
  const ES_LEMONS_ROLE = "Desarrolladora Unity XR · contribución parcial al diseño UX";
  const IT_COLD_ROLE = IT_LEMONS_ROLE + " · contributo al game design (embodiment dell’utente)";
  const ES_COLD_ROLE = ES_LEMONS_ROLE + " · contribución al game design (embodiment del usuario)";

  const CONTENT = {
    it: {
      about: [
        "Ciao! Sono **Chiara**, **sviluppatrice XR / Unity** con una laurea magistrale in Ingegneria Informatica (Grafica e Multimedia) e un Master in Game Design.",
        "In **Lemons in the Room** ho sviluppato **esperienze VR e di realtà mista per Meta Quest** usate negli ospedali durante le cure, tra cui un **dispositivo medico certificato**. Ho co-sviluppato quattro progetti, due dei quali come sviluppatrice principale, contribuendo a **UX e game design** in ognuno.",
        "In precedenza, come **R&D Engineer** in BitAgorà, ho esplorato come integrare il metaverso nel business dell’azienda. La mia tesi magistrale, sul body swapping in VR per la simulazione di colloqui di lavoro, è stata poi **pubblicata** su IEEE Transactions on Learning Technologies; sempre durante la magistrale ho **guidato e presentato** una VR escape room al Museo Egizio di Torino.",
        "Oltre allo sviluppo, porto ottime capacità di **comunicazione**, **leadership** e **public speaking**, maturate partecipando a tre Model United Nations e come rappresentante degli studenti sia in triennale sia in magistrale. Do il meglio in **team collaborativi e multiculturali**.",
      ],
      sections: {
        lemons: { notice: "Immagine di anteprima puramente indicativa: progetto sotto NDA", noticeGroup: "Immagini di anteprima puramente indicative: progetti sotto NDA", role: IT_LEMONS_ROLE },
        research: { title: "Progetti VR pubblicati ed esposti" },
        jams: { title: "Game jam", note: "Prototipi e demo realizzati in pochi giorni: build veloci, non rifinite.", notice: "Prototipo da jam: realizzato in pochi giorni, non rifinito", noticeGroup: "Prototipi da jam: realizzati in pochi giorni, non rifiniti" },
        other: { title: "Altri lavori" },
      },
      projects: {
        "lemo": {
          posterAlt: "Un paziente adulto si rilassa su una poltrona reclinabile con un visore Meta Quest, in una stanza di cura calma e luminosa",
          period: "apr–dic 2026", myRole: IT_LEMONS_ROLE, role: IT_LEMONS_ROLE,
          summary: "Dispositivo medico certificato: esperienza VR per Meta Quest rivolta a pazienti adulti, pensata per la calma, il respiro e la riduzione del distress durante trattamenti e attese prolungate.",
          contributions: [
            "Diverse esperienze immersive di rilassamento: logica di interazione, macchine a stati, movimento, VFX/SFX e narrazione guidata dalla voce",
            "Il flusso di uscita dalla sessione in VR",
            "Integrazione audio con FMOD Studio",
          ],
        },
        "lemopark": {
          posterAlt: "I personaggi cartoon di Lemo Park in un parco soleggiato con una ruota panoramica",
          period: "mar–dic 2026", myRole: IT_LEMONS_ROLE, role: IT_LEMONS_ROLE,
          summary: "Esperienza VR/MR per Meta Quest rivolta ai piccoli pazienti, che coinvolge attivamente i bambini durante trattamenti e cure.",
          contributions: [
            "Gesti con hand tracking e interazione head-gaze, con passaggio automatico dall’una all’altra",
            "Comandi vocali multilingua",
            "Gestione delle scene e architettura del flusso di gioco",
            "Postazioni di mini-giochi con tutorial e feedback di vittoria/sconfitta",
            "Sistemi per i personaggi: look-at, lip-sync e animazioni",
            "Cinematiche e video reel per il team commerciale",
            "Gestione dell’audio, configurazione dei LOD e localizzazione della UI",
          ],
        },
        "cold-valley": {
          posterAlt: "Un adulto e una bambina si rilassano fianco a fianco su poltrone reclinabili con visori Meta Quest, in una stanza di cura calma e luminosa",
          period: "ott–dic 2026", myRole: IT_COLD_ROLE, role: IT_COLD_ROLE,
          summary: "Esperienza VR per Meta Quest usata durante le cure, pensata sia per pazienti adulti sia pediatrici.",
          contributions: [
            "Avatar a corpo intero con calibrazione per ogni utente",
            "Supporto a diverse posture dell’utente per rafforzare l’embodiment",
            "Shader ed effetti visivi personalizzati",
          ],
        },
        "firefly-guardians": {
          posterAlt: "Tre coniglietti cartoon in una foresta incantata piena di lucciole",
          period: "giu–dic 2026", myRole: IT_LEMONS_ROLE, role: IT_LEMONS_ROLE,
          summary: "Esperienza VR pediatrica per Meta Quest, usata dai bambini durante i trattamenti; una sua versione mini-gioco fa parte di Lemo Park.",
          contributions: [
            "Architettura e flusso dell’esperienza",
            "Passthrough in realtà mista per un’uscita sicura",
            "Interazioni principali, UI e tutorial",
          ],
        },
        "memories-of-mariette": {
          gallery: [
            { alt: "Una mano virtuale bianca tiene un oggetto dell’antico Egitto in una sala di museo con teche",
              caption: "Interazione con gli oggetti per risolvere uno degli enigmi." },
            { alt: "Una sala del museo con colonne, teche e statue egizie, illuminata da raggi di sole",
              caption: "L’ambiente." },
            { alt: "L’inventario del giocatore: una sacca di stoffa aperta, da cui viene presa una chiave",
              caption: "L’inventario." },
          ],
          posterAlt: "Una mano virtuale tiene un reperto dell’antico Egitto in una sala di museo, in VR",
          badge: "Presentato al Museo Egizio di Torino",
          summary: "Escape room in VR realizzata appositamente per una mostra temporanea sull’Aida di Verdi al Museo Egizio di Torino, con il Politecnico di Torino e Robin Studio.",
          description: [
            "Escape room in VR realizzata durante il corso universitario di VR appositamente per una mostra temporanea sull’Aida di Verdi al Museo Egizio di Torino, in collaborazione con il Politecnico di Torino e Robin Studio.",
            "Il giocatore è Amelia Edwards, egittologa inglese che risolve enigmi per recuperare una pagina delle memorie di Auguste Mariette. Mariette fu l’egittologo che scrisse il soggetto originale dell’Aida di Verdi.",
            "L’ho presentata io stessa durante un evento dedicato al Museo Egizio il 6 giugno 2022.",
          ],
          role: "Team leader del gruppo di studenti",
          roleCard: "Team leader · programmazione VR · game design",
          contributions: [
            "Team leader del gruppo di studenti",
            "Programmazione VR",
            "Ricerca storica per riprodurre fedelmente il luogo e gli oggetti",
            "Game design",
          ],
        },
        "vr-body-swapping": {
          posterAlt: "Vista in prima persona in VR, alla scrivania davanti a un selezionatore virtuale durante un colloquio di lavoro",
          gallery: [
            { alt: "Vista in prima persona dell’intervistato: le mani virtuali dell’utente sulla scrivania, di fronte al selezionatore virtuale",
              caption: "Fase 1: l’utente risponde alle domande in prima persona, nei panni dell’intervistato." },
            { alt: "Vista esterna dell’ufficio: l’avatar dell’utente risponde al selezionatore dall’altro lato della scrivania",
              caption: "Fase 2: l’utente si vede rispondere da un punto di vista esterno." },
            { alt: "Vista dal posto del selezionatore: l’avatar dell’utente risponde dall’altro lato della scrivania",
              caption: "Fase 3: l’utente si vede rispondere in prima persona, nei panni del selezionatore." },
          ],
          shortTitle: "VR Body Swapping per i colloqui di lavoro",
          yearLabel: "2022 (articolo 2024)",
          summary: "Formazione in VR ai colloqui di lavoro: i partecipanti rispondono nei panni di un avatar di sé stessi, poi rivivono le proprie risposte da una vista esterna o nei panni del selezionatore, per valutare meglio il proprio stile comunicativo.",
          description: [
            "La mia tesi magistrale (Politecnico di Torino, con la UPC di Barcellona), pubblicata su IEEE Transactions on Learning Technologies (2024).",
            "Una simulazione di colloquio di lavoro in VR in cui i partecipanti incarnano un avatar di sé stessi in tre condizioni: nessuno scambio di prospettiva, vista esterna, prospettiva del selezionatore.",
            "19 partecipanti. Sia la vista esterna sia la prospettiva del selezionatore si sono rivelate più efficaci per autovalutare lo stile comunicativo, con un alto livello di embodiment in tutte le condizioni.",
          ],
          role: "Sviluppo VR · animazioni · test dell’applicazione · parte dell’analisi dei risultati · tesi · co-scrittura dell’articolo",
          roleCard: "Sviluppo VR · animazioni · tesi · co-autrice",
          contributions: [
            "Sviluppo VR", "Animazioni", "Test dell’applicazione",
            "Parte dell’analisi dei risultati", "Tesi", "Co-scrittura dell’articolo",
          ],
        },
        "neverending-christmas": {
          posterAlt: "Copertina di Neverending Christmas: un Babbo Natale spaventato con un bastoncino di zucchero davanti a un grande fantasma, in una foresta buia piena di luci",
          event: "Spooky Game Jam 2025 · meno di una settimana di sviluppo",
          theme: "“Trapped in Christmas Purgatory”: purgatorio, loop temporali e aldilà, trasformati in un Natale esistenziale",
          summary: "Prototipo da jam: un survival in cui Babbo Natale, intrappolato in un loop natalizio, cerca i regali rubati.",
          description: [
            "Per Babbo Natale la mattina di Natale continua a ripetersi: alcuni regali sono stati rubati, i bambini hanno smesso di credere e la loro Tristezza, Rabbia, Invidia e Perdita di Speranza sono diventate apparizioni che infestano il loop. Trova i regali rubati prima che finisca il giorno, sopravvivi alle emozioni in carne e ossa e spezza il ciclo.",
            "Accolto bene dagli altri partecipanti; l’organizzatore della jam ha scritto: “Using candy canes as makeshift boomerangs was genius.”",
          ],
          role: "Project Manager · game designer · sviluppatrice",
        },
        "graveity-shifter": {
          posterAlt: "Copertina di GRAVEity Shifter: un personaggio con maschera da medico della peste, cilindro, falce e lanterna davanti alla luna piena",
          event: "“Fail/Safe” Game Jam 2025 · meno di una settimana di sviluppo",
          theme: "Un’immagine: una città alla Escher in cui le persone camminano su pareti e soffitti, con la gravità che tira in ogni direzione",
          summary: "Prototipo da jam: un platform puzzle in cui cambi la gravità per sbloccare e raggiungere un portale.",
          description: [
            "Tutto il gioco, un unico livello, ruota intorno al cambio di gravità per trovare la strada verso il portale.",
            "Accolto bene dagli organizzatori e dagli altri partecipanti della jam.",
          ],
          role: "Project Manager · game designer · sviluppatrice",
        },
        "bob-the-fluffy-wrecker": {
          posterAlt: "Copertina di Bob: un gatto arancione paffuto seduto in un salotto colorato",
          event: "Global Game Jam 2024 · circa due giorni di sviluppo",
          theme: "“Make me laugh”",
          summary: "Prototipo da jam: una simulazione 3D in terza persona per PC in cui sei un gatto che distrugge più oggetti possibile mentre il padrone è fuori casa.",
          role: "Team leader · contributo a gameplay e game design",
        },
        "metaverse-rd": {
          title: "Showcase di R&D per il metaverso",
          posterAlt: "Avatar con felpa gialla visto dal basso sotto un porticato curvo, contro un cielo nuvoloso",
          context: "R&D presso BitAgorà", role: "R&D presso BitAgorà",
          summary: "Ambienti interattivi, ottimizzazione dei modelli e visual scripting.",
          description: [
            "BitAgorà stava esplorando come integrare il metaverso nel proprio core business, e in questa attività di R&D ho avuto un ruolo fondamentale.",
            "Ho scelto la piattaforma più adatta allo scopo in quel momento, Spatial.io, e mi sono stati poi affidati i due progetti qui sotto, accolti molto bene in azienda.",
          ],
          roleCard: "Ambienti interattivi · ottimizzazione dei modelli · visual scripting",
          parts: [
            {
              text: "Esperienza nel metaverso per la convention annuale dell’azienda: una serie di mini-giochi e interazioni raccontava al resto dell’azienda il lavoro svolto dal team di sviluppo durante l’anno.",
              role: "Lead developer · concept e game design (in autonomia) · allestimento della scena 3D · ottimizzazione di modelli e texture",
              gallery: [
                { alt: "Avatar nel mondo di MetaDev, accanto a una torre futuristica e a un porticato curvo" },
                { alt: "Avatar davanti a una console mentre parla con un bot, con l’elenco delle missioni a schermo" },
                { alt: "Avatar che scala una torre attraverso un anello di luce, durante una sfida" },
                { alt: "Veicolo su un percorso a bivio in cui il giocatore sceglie la strada, in un mini-gioco" },
              ],
            },
            {
              text: "Showroom virtuale che mostra a consulenti commerciali e di soluzione come aziende di settori diversi potrebbero presentare i propri prodotti in ambienti immersivi. Interazioni da semplici a complesse, più wearable.",
              role: "Unica sviluppatrice · concept e game design · allestimento della scena 3D · ottimizzazione di modelli e texture",
              gallery: [
                { alt: "Avatar in uno showroom virtuale luminoso, davanti a un totem interattivo tra piedistalli con prodotti" },
                { alt: "Avatar accanto a due divani nello showroom, con il comando per sedersi" },
                { alt: "Avatar accanto a un piedistallo con un cappello da indossare, con il comando Wear" },
                { alt: "Avatar davanti a modellini di case con portali che portano ad altri spazi" },
              ],
            },
          ],
        },
        "whispering-leaves": {
          context: "Project work · Master in Game Design",
          badge: "Dettagli disponibili su richiesta",
          summary: "Concept di gioco per Meta Quest, in realtà mista e virtuale: prendersi cura delle proprie piante trasforma la casa in una foresta magica.",
          description: [
            "Project work del Master in Game Design, progettato in un team di 2 persone.",
            "Un’esperienza XR a metà tra applied game e casual game, in cui relax e mondo fantastico crescono insieme alle piante del giocatore.",
          ],
          role: "Concept · narrative design · game design e piano di produzione (in co-autorialità)",
          roleCard: "Concept · narrative design · game design",
          contributions: [
            "Il concept e l’ambientazione",
            "Narrative design: il mondo, la sua storia e il ruolo dei personaggi",
            "Game design e piano di produzione, insieme al team",
          ],
          credits: "Render: Alessandro Chiarle · Disegni dei personaggi: Emanuele Marcantonio",
          posterAlt: "Un soggiorno di notte trasformato in una foresta magica: erba alta sul pavimento, lucciole luminose e farfalle blu e dorate",
          gallery: [
            { alt: "Un soggiorno di notte trasformato in una foresta magica: erba alta sul pavimento, lucciole luminose e farfalle blu e dorate" },
            { alt: "Primo piano di un fiore luminoso in vaso su un tavolino, con farfalle e lucciole intorno e l’erba che copre il pavimento" },
            { alt: "Vista ampia della stanza con erba, piante e farfalle che volano vicino alle lampade" },
            { alt: "Concept art di due creature cartoon: una verde con un tubo e un pipistrello viola che porta una pianta appassita" },
            { alt: "Concept art di una fatina con i capelli verdi, ali a foglia e un vestito a petali" },
            { alt: "Concept art di un allegro giardiniere verde con bandana a fiori, guanti e paletta" },
          ],
        },
        "infectomon": {
          gallery: [
            { alt: "Lo sticker a pavimento di Infectomon al congresso, con il QR code da inquadrare per giocare" },
            { alt: "La classifica di Infectomon su uno smartphone, con i nomi dei giocatori sfocati" },
            { alt: "Infectomon proiettato sul grande schermo durante una sessione sul palco del congresso nazionale SIMIT" },
          ],
          posterAlt: "Il titolo di Infectomon con tre patogeni cartoon: un fungo, un virus e un germe a nido d’ape",
          context: "Tirocinio presso Whitesock · Master in Game Design",
          summary: "Quiz 2D gamificato per un congresso medico, che si apriva inquadrando un QR code con la fotocamera.",
          description: [
            "Quiz 2D gamificato per un congresso medico, usato dai partecipanti durante l’evento.",
            "Il quiz si apriva inquadrando un QR code con la fotocamera (riconoscimento QR incluso).",
          ],
          role: "Wireframe completo e UI design in Figma · riconoscimento QR · front-end del gameplay in Unity (WebGL)",
          roleCard: "Wireframe e UI in Figma · riconoscimento QR · front-end del gameplay",
          contributions: [
            "L’intero wireframe e il mockup della UI, in Figma",
            "Riconoscimento del QR code per aprire il quiz",
            "Tutto il front-end del gameplay in Unity (WebGL), compresi punteggio e classifica",
          ],
        },
      },
      archive: [
        { text: "Corso di Computer Graphics: scena Blender con simulazioni di fluidi, fumo, fuoco e tessuti, più un gioco di Carrom in C++/OpenGL con gestione delle collisioni.", role: "Funzionalità principali · modellazione 3D · design" },
        { text: "Opera in AR (Unity + Vuforia) per il workshop “Glitch” di Recontemporary, esposta a Biella. Stampa: La Stampa.", role: "Design · foto del marker · app AR" },
        { text: "Spot pubblicitario fittizio realizzato in Blender.", role: "Animazione · storyboard" },
        { title: "Monitoraggio della distanza di sicurezza", text: "App anti-Covid in OpenCV/Python.", role: "Team leader · funzionalità principali · UI" },
        { title: "Espressioni facciali ed EEG nei tour artistici virtuali", text: "Progetto in Matlab.", role: "Analisi delle depth map · progettazione" },
      ],
    },

    es: {
      about: [
        "¡Hola! Soy **Chiara**, **desarrolladora XR / Unity** con un máster universitario en Ingeniería Informática (Gráficos y Multimedia) y un máster de posgrado en Game Design.",
        "En **Lemons in the Room** desarrollé **experiencias de VR y realidad mixta para Meta Quest** que se usan en hospitales durante los tratamientos, entre ellas un **dispositivo médico certificado**. Codesarrollé cuatro proyectos, dos de ellos como desarrolladora principal, y contribuí al **diseño UX y al game design** en todos.",
        "Antes, como **R&D Engineer** en BitAgorà, exploré cómo integrar el metaverso en el negocio de la empresa. Mi tesis de máster, sobre body swapping en VR para simular entrevistas de trabajo, se **publicó** después en IEEE Transactions on Learning Technologies; también durante el máster **dirigí y presenté** una VR escape room en el Museo Egipcio de Turín.",
        "Más allá del código, aporto grandes habilidades de **comunicación**, **liderazgo** y **hablar en público**, desarrolladas participando en tres Model United Nations y como representante de los estudiantes tanto en el grado como en el máster. Doy lo mejor de mí en **equipos colaborativos y multiculturales**.",
      ],
      sections: {
        lemons: { notice: "Imagen de vista previa meramente orientativa: proyecto bajo NDA", noticeGroup: "Imágenes de vista previa meramente orientativas: proyectos bajo NDA", role: ES_LEMONS_ROLE },
        research: { title: "Proyectos VR publicados y expuestos" },
        jams: { note: "Prototipos y demos hechos en pocos días: builds rápidas, sin pulir.", notice: "Prototipo de jam: hecho en pocos días, sin pulir", noticeGroup: "Prototipos de jam: hechos en pocos días, sin pulir" },
        other: { title: "Otros trabajos" },
      },
      projects: {
        "lemo": {
          posterAlt: "Un paciente adulto se relaja en un sillón reclinable con unas gafas Meta Quest, en una sala de cuidados tranquila y luminosa",
          period: "abr–dic 2026", myRole: ES_LEMONS_ROLE, role: ES_LEMONS_ROLE,
          summary: "Producto sanitario certificado: experiencia VR para Meta Quest dirigida a pacientes adultos, centrada en la calma, la respiración y la reducción del distrés durante tratamientos y esperas prolongadas.",
          contributions: [
            "Varias experiencias inmersivas de relajación: lógica de interacción, máquinas de estados, movimiento, VFX/SFX y narración guiada por voz",
            "El flujo de salida de la sesión en VR",
            "Integración de audio con FMOD Studio",
          ],
        },
        "lemopark": {
          posterAlt: "Los personajes de dibujos de Lemo Park en un parque soleado con una noria",
          period: "mar–dic 2026", myRole: ES_LEMONS_ROLE, role: ES_LEMONS_ROLE,
          summary: "Experiencia VR/MR para Meta Quest dirigida a pacientes pediátricos, que mantiene a los niños implicados activamente durante tratamientos y cuidados.",
          contributions: [
            "Gestos con hand tracking e interacción head-gaze, con cambio automático entre ambos",
            "Comandos de voz multilingües",
            "Gestión de escenas y arquitectura del flujo de juego",
            "Estaciones de minijuegos con tutoriales y feedback de victoria/derrota",
            "Sistemas de personajes: look-at, lip-sync y animaciones",
            "Cinemáticas y vídeos para el equipo comercial",
            "Gestión del audio, configuración de LOD y localización de la UI",
          ],
        },
        "cold-valley": {
          posterAlt: "Un adulto y una niña se relajan uno al lado del otro en sillones reclinables con gafas Meta Quest, en una sala de cuidados tranquila y luminosa",
          period: "oct–dic 2026", myRole: ES_COLD_ROLE, role: ES_COLD_ROLE,
          summary: "Experiencia VR para Meta Quest utilizada durante los cuidados, pensada para pacientes tanto adultos como pediátricos.",
          contributions: [
            "Avatar de cuerpo completo con calibración para cada usuario",
            "Soporte para distintas posturas del usuario para reforzar el embodiment",
            "Shaders y efectos visuales personalizados",
          ],
        },
        "firefly-guardians": {
          posterAlt: "Tres conejitos de dibujos en un bosque encantado lleno de luciérnagas",
          period: "jun–dic 2026", myRole: ES_LEMONS_ROLE, role: ES_LEMONS_ROLE,
          summary: "Experiencia VR pediátrica para Meta Quest, utilizada por los niños durante los tratamientos; una versión en minijuego forma parte de Lemo Park.",
          contributions: [
            "Arquitectura y flujo de la experiencia",
            "Passthrough de realidad mixta para una salida segura",
            "Interacciones principales, UI y tutorial",
          ],
        },
        "memories-of-mariette": {
          gallery: [
            { alt: "Una mano virtual blanca sostiene un objeto del antiguo Egipto en una sala de museo con vitrinas",
              caption: "Interacción con los objetos para resolver uno de los enigmas." },
            { alt: "Una sala del museo con columnas, vitrinas y estatuas egipcias, iluminada por rayos de sol",
              caption: "El entorno." },
            { alt: "El inventario del jugador: una bolsa de tela abierta, de la que se saca una llave",
              caption: "El inventario." },
          ],
          posterAlt: "Una mano virtual sostiene un objeto del antiguo Egipto en una sala de museo, en VR",
          badge: "Presentado en el Museo Egipcio de Turín",
          summary: "Escape room en VR creada específicamente para una exposición temporal sobre la Aida de Verdi en el Museo Egipcio de Turín, con el Politecnico di Torino y Robin Studio.",
          description: [
            "Escape room en VR creada durante la asignatura universitaria de VR específicamente para una exposición temporal sobre la Aida de Verdi en el Museo Egipcio de Turín, en colaboración con el Politecnico di Torino y Robin Studio.",
            "El jugador es Amelia Edwards, egiptóloga inglesa que resuelve enigmas para recuperar una página de las memorias de Auguste Mariette. Mariette fue el egiptólogo que escribió el argumento original de la Aida de Verdi.",
            "La presenté yo misma en un evento dedicado en el Museo Egipcio el 6 de junio de 2022.",
          ],
          role: "Líder del equipo de estudiantes",
          roleCard: "Líder de equipo · programación VR · game design",
          contributions: [
            "Líder del equipo de estudiantes",
            "Programación VR",
            "Investigación histórica para reproducir fielmente el lugar y los objetos",
            "Game design",
          ],
        },
        "vr-body-swapping": {
          posterAlt: "Vista en primera persona en VR, en un escritorio frente a un reclutador virtual durante una entrevista de trabajo",
          gallery: [
            { alt: "Vista en primera persona del entrevistado: las manos virtuales del usuario sobre el escritorio, frente al reclutador virtual",
              caption: "Fase 1: el usuario responde a las preguntas en primera persona, como entrevistado." },
            { alt: "Vista externa de la oficina: el avatar del usuario responde al reclutador al otro lado del escritorio",
              caption: "Fase 2: el usuario se ve a sí mismo respondiendo desde un punto de vista externo." },
            { alt: "Vista desde el asiento del reclutador: el avatar del usuario responde al otro lado del escritorio",
              caption: "Fase 3: el usuario se ve a sí mismo respondiendo en primera persona, desde la perspectiva del reclutador." },
          ],
          shortTitle: "VR Body Swapping para entrevistas de trabajo",
          yearLabel: "2022 (artículo 2024)",
          summary: "Formación en VR para entrevistas de trabajo: los participantes responden encarnando un avatar de sí mismos y luego reviven sus respuestas desde una vista externa o encarnando al reclutador, para autoevaluar mejor su estilo de comunicación.",
          description: [
            "Mi tesis de máster (Politecnico di Torino, con la UPC de Barcelona), publicada en IEEE Transactions on Learning Technologies (2024).",
            "Una simulación de entrevista de trabajo en VR en la que los participantes encarnan un avatar de sí mismos en tres condiciones: sin cambio de perspectiva, vista externa y perspectiva del reclutador.",
            "19 participantes. Tanto la vista externa como la perspectiva del reclutador resultaron más eficaces para autoevaluar el estilo de comunicación, con un alto nivel de embodiment en todas las condiciones.",
          ],
          role: "Desarrollo VR · animaciones · pruebas de la aplicación · parte del análisis de resultados · tesis · coautoría del artículo",
          roleCard: "Desarrollo VR · animaciones · tesis · coautora",
          contributions: [
            "Desarrollo VR", "Animaciones", "Pruebas de la aplicación",
            "Parte del análisis de resultados", "Tesis", "Coautoría del artículo",
          ],
        },
        "neverending-christmas": {
          posterAlt: "Portada de Neverending Christmas: un Papá Noel asustado con un bastón de caramelo frente a un gran fantasma, en un bosque oscuro lleno de luces",
          event: "Spooky Game Jam 2025 · menos de una semana de desarrollo",
          theme: "“Trapped in Christmas Purgatory”: purgatorio, bucles temporales y el más allá, convertidos en una Navidad existencial",
          summary: "Prototipo de jam: un juego de supervivencia en el que Papá Noel, atrapado en un bucle navideño, busca los regalos robados.",
          description: [
            "Para Papá Noel la mañana de Navidad se repite una y otra vez: algunos regalos fueron robados, los niños dejaron de creer y su Tristeza, Ira, Envidia y Pérdida de Esperanza se convirtieron en apariciones que acechan el bucle. Encuentra los regalos robados antes de que acabe el día, sobrevive a las emociones hechas carne y rompe el ciclo.",
            "Bien recibido por otros participantes; el organizador de la jam escribió: “Using candy canes as makeshift boomerangs was genius.”",
          ],
          role: "Project Manager · game designer · desarrolladora",
        },
        "graveity-shifter": {
          posterAlt: "Portada de GRAVEity Shifter: un personaje con máscara de médico de la peste, sombrero de copa, guadaña y farol frente a la luna llena",
          event: "“Fail/Safe” Game Jam 2025 · menos de una semana de desarrollo",
          theme: "Una imagen: una ciudad al estilo de Escher en la que la gente camina por paredes y techos, con la gravedad tirando en todas direcciones",
          summary: "Prototipo de jam: un juego de plataformas y puzles en el que cambias la gravedad para desbloquear y alcanzar un portal.",
          description: [
            "Todo el juego, un único nivel, gira en torno al cambio de gravedad para encontrar el camino hasta el portal.",
            "Bien recibido por los organizadores y otros participantes de la jam.",
          ],
          role: "Project Manager · game designer · desarrolladora",
        },
        "bob-the-fluffy-wrecker": {
          posterAlt: "Portada de Bob: un gato naranja regordete sentado en un salón colorido",
          event: "Global Game Jam 2024 · unos dos días de desarrollo",
          theme: "“Make me laugh”",
          summary: "Prototipo de jam: una simulación 3D en tercera persona para PC en la que eres un gato que destruye tantos objetos como puede mientras su dueño no está.",
          role: "Líder de equipo · contribución al gameplay y al game design",
        },
        "metaverse-rd": {
          title: "Demos de I+D para el metaverso",
          posterAlt: "Avatar con sudadera amarilla visto desde abajo bajo un pórtico curvo, contra un cielo nublado",
          context: "I+D en BitAgorà", role: "I+D en BitAgorà",
          summary: "Entornos interactivos, optimización de modelos y visual scripting.",
          description: [
            "BitAgorà estaba explorando cómo integrar el metaverso en su core business, y en esa labor de I+D tuve un papel fundamental.",
            "Elegí la plataforma más adecuada para el objetivo en ese momento, Spatial.io, y después se me confiaron los dos proyectos de abajo, muy bien recibidos en la empresa.",
          ],
          roleCard: "Entornos interactivos · optimización de modelos · visual scripting",
          parts: [
            {
              text: "Experiencia en el metaverso para la convención anual de la empresa: una serie de minijuegos e interacciones contaba al resto de la empresa el trabajo del equipo de desarrollo durante el año.",
              role: "Lead developer · concepto y game design (en solitario) · montaje de la escena 3D · optimización de modelos y texturas",
              gallery: [
                { alt: "Avatar en el mundo de MetaDev, junto a una torre futurista y un pórtico curvo" },
                { alt: "Avatar frente a una consola hablando con un bot, con la lista de misiones en pantalla" },
                { alt: "Avatar escalando una torre a través de un anillo de luz, durante un reto" },
                { alt: "Vehículo en un recorrido con bifurcación en el que el jugador elige el camino, en un minijuego" },
              ],
            },
            {
              text: "Showroom virtual que muestra a consultores comerciales y de soluciones cómo empresas de distintos sectores podrían presentar sus productos en entornos inmersivos. Interacciones de básicas a complejas, además de wearables.",
              role: "Única desarrolladora · concepto y game design · montaje de la escena 3D · optimización de modelos y texturas",
              gallery: [
                { alt: "Avatar en un showroom virtual luminoso, ante un tótem interactivo entre pedestales con productos" },
                { alt: "Avatar junto a dos sofás en el showroom, con la indicación para sentarse" },
                { alt: "Avatar junto a un pedestal con un sombrero que se puede poner, con la indicación Wear" },
                { alt: "Avatar frente a maquetas de casas con portales que llevan a otros espacios" },
              ],
            },
          ],
        },
        "whispering-leaves": {
          context: "Project work · Máster en Game Design",
          badge: "Detalles disponibles bajo petición",
          summary: "Concepto de juego para Meta Quest, en realidad mixta y virtual: cuidar de tus plantas convierte tu casa en un bosque mágico.",
          description: [
            "Project work del Máster en Game Design, diseñado en un equipo de 2 personas.",
            "Una experiencia XR a medio camino entre applied game y casual game, en la que la relajación y un mundo fantástico crecen junto a las plantas del jugador.",
          ],
          role: "Concepto · narrative design · game design y plan de producción (en coautoría)",
          roleCard: "Concepto · narrative design · game design",
          contributions: [
            "El concepto y la ambientación",
            "Narrative design: el mundo, su historia y el papel de los personajes",
            "Game design y plan de producción, junto con el equipo",
          ],
          credits: "Renders: Alessandro Chiarle · Diseño de personajes: Emanuele Marcantonio",
          posterAlt: "Un salón de noche convertido en un bosque mágico: hierba alta en el suelo, luciérnagas brillantes y mariposas azules y doradas",
          gallery: [
            { alt: "Un salón de noche convertido en un bosque mágico: hierba alta en el suelo, luciérnagas brillantes y mariposas azules y doradas" },
            { alt: "Primer plano de una flor luminosa en una maceta sobre una mesa, con mariposas y luciérnagas alrededor y hierba cubriendo el suelo" },
            { alt: "Vista amplia de la habitación con hierba, plantas y mariposas volando cerca de las lámparas" },
            { alt: "Concept art de dos criaturas cartoon: una verde con un tubo y un murciélago morado que lleva una planta marchita" },
            { alt: "Concept art de un hada con el pelo verde, alas de hoja y un vestido de pétalos" },
            { alt: "Concept art de un alegre jardinero verde con pañuelo de flores, guantes y pala" },
          ],
        },
        "infectomon": {
          gallery: [
            { alt: "La pegatina de suelo de Infectomon en el congreso, con el código QR para escanear y jugar" },
            { alt: "La clasificación de Infectomon en un smartphone, con los nombres de los jugadores difuminados" },
            { alt: "Infectomon en la pantalla grande durante una sesión en el escenario del congreso nacional SIMIT" },
          ],
          posterAlt: "El título de Infectomon con tres patógenos de dibujos: un hongo, un virus y un germen en forma de panal",
          context: "Prácticas en Whitesock · Máster en Game Design",
          summary: "Quiz 2D gamificado para un congreso médico, que se abría enfocando un código QR con la cámara.",
          description: [
            "Quiz 2D gamificado para un congreso médico, utilizado por los asistentes durante el evento.",
            "El quiz se abría enfocando un código QR con la cámara (reconocimiento QR incluido).",
          ],
          role: "Wireframe completo y diseño de UI en Figma · reconocimiento QR · front-end del gameplay en Unity (WebGL)",
          roleCard: "Wireframe y UI en Figma · reconocimiento QR · front-end del gameplay",
          contributions: [
            "Todo el wireframe y el mockup de la UI, en Figma",
            "Reconocimiento del código QR para abrir el quiz",
            "Todo el front-end del gameplay en Unity (WebGL), incluidos la puntuación y la clasificación",
          ],
        },
      },
      archive: [
        { text: "Asignatura de Computer Graphics: escena de Blender con simulaciones de fluidos, humo, fuego y tela, además de un juego de Carrom en C++/OpenGL con gestión de colisiones.", role: "Funcionalidades principales · modelado 3D · diseño" },
        { text: "Obra en AR (Unity + Vuforia) para el taller “Glitch” de Recontemporary, expuesta en Biella. Prensa: La Stampa.", role: "Diseño · foto del marcador · app AR" },
        { text: "Anuncio ficticio realizado en Blender.", role: "Animación · storyboard" },
        { title: "Control de la distancia de seguridad", text: "App anti-COVID en OpenCV/Python.", role: "Líder de equipo · funcionalidades principales · UI" },
        { title: "Expresiones faciales y EEG en visitas virtuales de arte", text: "Proyecto en Matlab.", role: "Análisis de mapas de profundidad · diseño del proyecto" },
      ],
    },
  };

  // ── Merge ─────────────────────────────────────────────────────────────
  // Arrays of objects (e.g. parts) merge item by item; anything else replaces.
  function merge(target, over) {
    if (!target || !over) return;
    for (const k in over) {
      const v = over[k];
      if (Array.isArray(v) && v.length && typeof v[0] === "object" && Array.isArray(target[k])) {
        v.forEach((item, i) => merge(target[k][i], item));
      } else {
        target[k] = v;
      }
    }
  }
  const C = CONTENT[lang];
  window.SECTIONS.forEach((s) => {
    merge(s, C.sections[s.id]);
    if (s.tools) s.tools = s.tools.map(tl);
  });
  window.PROJECTS.forEach((p) => {
    merge(p, C.projects[p.id]);
    if (p.tools) p.tools = p.tools.map(tl);
    if (p.links) p.links = p.links.map((l) => Object.assign({}, l, { label: tl(l.label) }));
    if (p.parts) p.parts.forEach((x) => { x.team = tl(x.team); if (x.tools) x.tools = x.tools.map(tl); });
  });
  window.ARCHIVE.forEach((a, i) => {
    merge(a, C.archive[i]);
    if (a.links) a.links = a.links.map((l) => Object.assign({}, l, { label: tl(l.label) }));
  });
  if (C.about) window.ABOUT = C.about;
  window.SKILLS = window.SKILLS.map(([group, list]) => [tl(group), list.map((s) =>
    typeof s === "string" ? tl(s) : Object.assign({}, s, { label: tl(s.name), extra: (s.extra || []).map((e) => Object.assign({}, e, { title: tl(e.title) })) }))]);
})();
