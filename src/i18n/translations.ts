import type { Lang } from "@/types/career";

/**
 * UI copy shared across the site. Project text lives in `content/projects/*.json`
 * (with French translations) and career copy lives in `src/data/career.ts`.
 */
export const translations: Record<string, { en: string; fr: string }> = {
  // Navigation
  "nav.home": { en: "Home", fr: "Accueil" },
  "nav.about": { en: "About", fr: "À propos" },
  "nav.experience": { en: "Experience", fr: "Parcours" },
  "nav.skills": { en: "Skills", fr: "Compétences" },
  "nav.projects": { en: "Projects", fr: "Projets" },
  "nav.music": { en: "Music", fr: "Musique" },
  "nav.contact": { en: "Contact", fr: "Contact" },
  "nav.openMenu": { en: "Open menu", fr: "Ouvrir le menu" },
  "nav.closeMenu": { en: "Close menu", fr: "Fermer le menu" },
  "nav.switchToFrench": { en: "Passer en français", fr: "Passer en anglais" },
  "footer.copyright": {
    en: "© 2026 Portfolio. Crafted with passion.",
    fr: "© 2026 Portfolio. Conçu avec passion.",
  },

  // Hero
  "hero.role": {
    en: "Game Developer — C++ / Unreal Engine / Unity · Esports Referee",
    fr: "Développeur de jeux — C++ / Unreal Engine / Unity · Arbitre e-sport",
  },
  "hero.tagline": {
    en: "Founder of Havoc Interactive. I build gameplay systems, browser games and live multiplayer experiences.",
    fr: "Fondateur de Havoc Interactive. Je conçois des systèmes de gameplay, des jeux navigateur et des expériences multijoueur en ligne.",
  },
  "hero.availability": {
    en: "Paris / Île-de-France · Open to opportunities",
    fr: "Paris / Île-de-France · Ouvert aux opportunités",
  },
  "hero.viewWork": { en: "View My Work", fr: "Voir mes projets" },
  "hero.contact": { en: "Get In Touch", fr: "Me contacter" },
  "hero.downloadCv": { en: "Download CV", fr: "Télécharger le CV" },
  "hero.cvFr": { en: "French", fr: "Français" },
  "hero.cvEn": { en: "English", fr: "Anglais" },
  "hero.github": { en: "GitHub profile", fr: "Profil GitHub" },
  "hero.linkedin": { en: "LinkedIn profile", fr: "Profil LinkedIn" },
  "hero.email": { en: "Send email", fr: "Envoyer un email" },
  "hero.youtube": { en: "YouTube channel", fr: "Chaîne YouTube" },
  "hero.scrollAbout": { en: "Scroll to About section", fr: "Aller à la section À propos" },

  // About
  "about.title1": { en: "About", fr: "À propos" },
  "about.title2": { en: "Me", fr: "de moi" },
  "about.subtitle": {
    en: "Passionate about creating engaging experiences",
    fr: "Passionné par la création d'expériences engageantes",
  },
  "about.intro": {
    en: "Founder of Havoc Interactive. I build gameplay systems, browser games and live multiplayer experiences — and I referee international esports competitions.",
    fr: "Fondateur de Havoc Interactive. Je conçois des systèmes de gameplay, des jeux navigateur et des expériences multijoueur en ligne — et j'arbitre des compétitions e-sport internationales.",
  },
  "about.game.title": { en: "Game Development", fr: "Développement de jeux" },
  "about.game.desc": {
    en: "Gameplay and tools programmer across Unreal Engine (C++/Blueprints) and Unity (C#), with full-stack experience on browser games.",
    fr: "Programmeur gameplay et outils sur Unreal Engine (C++/Blueprints) et Unity (C#), avec une expérience full-stack sur les jeux navigateur.",
  },
  "about.esports.title": { en: "Esports", fr: "E-sport" },
  "about.esports.desc": {
    en: "Referee for ESL FACEIT Group at EWC 2026, CDL Major 4 and DreamHack Stockholm — high-pressure, multi-game competition operations.",
    fr: "Arbitre pour ESL FACEIT Group à l'EWC 2026, au CDL Major 4 et à DreamHack Stockholm — opérations de compétition multi-jeux à haute pression.",
  },
  "about.community.title": { en: "Community", fr: "Communauté" },
  "about.community.desc": {
    en: "Built and managed the MangaDemon community (10k+ members) across Discord and social platforms.",
    fr: "Développement et animation de la communauté MangaDemon (10 000+ membres) sur Discord et les réseaux sociaux.",
  },
  "about.music.title": { en: "Music", fr: "Musique" },
  "about.music.desc": {
    en: "Writing, producing and releasing music — a long-running creative hobby.",
    fr: "Écriture, production et sortie de morceaux — un loisir créatif de longue date.",
  },
  "about.beyond.title1": { en: "Beyond", fr: "Au-delà" },
  "about.beyond.title2": { en: "Code", fr: "du code" },
  "about.beyond.subtitle": {
    en: "Music and creative projects",
    fr: "Musique et projets créatifs",
  },
  "about.music.card.title": { en: "Music & YouTube", fr: "Musique & YouTube" },
  "about.music.card.desc": {
    en: "Producing original tracks and sharing the creative process with a growing audience.",
    fr: "Production de morceaux originaux et partage du processus créatif avec une audience grandissante.",
  },

  // Music
  "music.beyond": { en: "Beyond Code · Music", fr: "Au-delà du code · Musique" },
  "music.section.title1": { en: "ROG", fr: "ROG" },
  "music.section.title2": { en: "Music", fr: "Musique" },
  "music.section.subtitle": {
    en: "Soundtracks for worlds not yet built — written, produced and released independently.",
    fr: "Des bandes originales pour des mondes encore à bâtir — écrites, produites et diffusées en indépendance.",
  },
  "music.section.latest": { en: "Latest release", fr: "Dernière sortie" },
  "music.section.selected": { en: "Selected tracks", fr: "Titres sélectionnés" },
  "music.section.allTracks": { en: "All {count} tracks", fr: "Les {count} morceaux" },
  "music.section.explore": { en: "Explore the music", fr: "Explorer la musique" },
  "music.section.watch": { en: "Watch on YouTube", fr: "Voir sur YouTube" },
  "music.section.open": { en: "Enter the ROG universe", fr: "Entrer dans l'univers ROG" },
  "music.section.platformsNote": {
    en: "YouTube now · more platforms coming soon",
    fr: "YouTube maintenant · d'autres plateformes bientôt",
  },
  "music.section.statTracks": { en: "tracks", fr: "morceaux" },
  "music.section.statPlaylist": { en: "Releases playlist", fr: "Playlist Releases" },
  "music.section.statIndependent": { en: "solo & independent", fr: "solo & indépendant" },

  "music.hero.badge": { en: "Solo sonic project", fr: "Projet sonore solo" },
  "music.hero.listen": { en: "Listen on YouTube", fr: "Écouter sur YouTube" },
  "music.hero.playlist": { en: "Releases playlist", fr: "Playlist Releases" },
  "music.hero.work": { en: "Work with ROG", fr: "Travailler avec ROG" },
  "music.hero.scroll": { en: "Explore the sound", fr: "Explorer le son" },
  "music.hero.statTracks": { en: "tracks", fr: "morceaux" },
  "music.hero.statPlatform": { en: "platform today", fr: "plateforme aujourd'hui" },
  "music.hero.statIndependent": { en: "solo & independent", fr: "solo & indépendant" },
  "music.hero.statSince": { en: "first releases", fr: "premières sorties" },

  "music.player.nowPlaying": { en: "Now playing", fr: "Lecture en cours" },
  "music.player.featured": { en: "Featured track", fr: "Titre à la une" },
  "music.player.play": { en: "Play", fr: "Lire" },
  "music.player.playTrack": { en: "Play {title}", fr: "Lire {title}" },
  "music.player.watch": { en: "Watch on YouTube", fr: "Voir sur YouTube" },
  "music.player.tracklist": { en: "Tracklist", fr: "Playlist" },
  "music.player.trackCount": { en: "{count} tracks", fr: "{count} morceaux" },
  "music.player.youtubeHint": { en: "Playback via YouTube", fr: "Lecture via YouTube" },
  "music.player.openPlaylist": { en: "Open the Releases playlist", fr: "Ouvrir la playlist Releases" },

  "music.releases.eyebrow": { en: "Latest releases", fr: "Dernières sorties" },
  "music.releases.title1": { en: "Press", fr: "Appuyez" },
  "music.releases.title2": { en: "play", fr: "sur play" },
  "music.releases.subtitle": {
    en: "Seven tracks. One universe. Start with the latest drop.",
    fr: "Sept morceaux. Un univers. Commencez par la dernière sortie.",
  },

  "music.discography.eyebrow": { en: "The catalogue", fr: "Le catalogue" },
  "music.discography.title1": { en: "Every", fr: "Tous les" },
  "music.discography.title2": { en: "track", fr: "morceaux" },
  "music.discography.subtitle": {
    en: "From the first delta sessions to the latest releases — all written, produced and released by ROG.",
    fr: "Des premières sessions du delta aux dernières sorties — écrits, produits et diffusés par ROG.",
  },
  "music.discography.play": { en: "Play", fr: "Lire" },
  "music.discography.watch": { en: "YouTube", fr: "YouTube" },

  "music.platforms.eyebrow": { en: "Where to listen", fr: "Où écouter" },
  "music.platforms.title1": { en: "YouTube now.", fr: "YouTube maintenant." },
  "music.platforms.title2": { en: "Everywhere soon.", fr: "Partout bientôt." },
  "music.platforms.subtitle": {
    en: "All seven tracks are live on YouTube today. Links for Spotify, Apple Music, Deezer, Amazon Music and more will appear here as they go live.",
    fr: "Les sept morceaux sont dès maintenant sur YouTube. Les liens Spotify, Apple Music, Deezer, Amazon Music et les autres plateformes apparaîtront ici dès leur mise en ligne.",
  },
  "music.platforms.live": { en: "Live now", fr: "En ligne" },
  "music.platforms.soon": { en: "Coming soon", fr: "Bientôt" },
  "music.platforms.liveDesc": {
    en: "All 7 tracks available now.",
    fr: "Les 7 morceaux sont disponibles.",
  },
  "music.platforms.soonDesc": {
    en: "Link coming soon.",
    fr: "Lien bientôt disponible.",
  },
  "music.platforms.follow": { en: "Follow on YouTube", fr: "Suivre sur YouTube" },
  "music.platforms.note": {
    en: "New platforms will be announced on YouTube and by email — nothing else to do for now.",
    fr: "Les nouvelles plateformes seront annoncées sur YouTube et par email — rien d'autre à faire pour l'instant.",
  },

  "music.about.eyebrow": { en: "The artist", fr: "L'artiste" },
  "music.about.title1": { en: "Sonic architect", fr: "Architecte sonore" },
  "music.about.title2": { en: "of unbuilt worlds", fr: "de mondes à bâtir" },
  "music.about.subtitle": {
    en: "ROG is the musical alias of Rayane Benabdeljalil — the same imagination that builds games, pointed at sound.",
    fr: "ROG est l'alias musical de Rayane Benabdeljalil — la même imagination qui construit des jeux, tournée vers le son.",
  },
  "music.pillars.worlds.title": { en: "Worlds first", fr: "Les mondes d'abord" },
  "music.pillars.worlds.desc": {
    en: "Every track starts as a place: a desert at dusk, a flooded delta, a machine waking up. The music is the soundtrack to a world that doesn't exist yet.",
    fr: "Chaque morceau naît d'un lieu : un désert au crépuscule, un delta inondé, une machine qui s'éveille. La musique est la bande originale d'un monde qui n'existe pas encore.",
  },
  "music.pillars.solo.title": { en: "Solo, end to end", fr: "Solo, de bout en bout" },
  "music.pillars.solo.desc": {
    en: "Writing, sound design, arrangement and release — one person, one vision, no filler.",
    fr: "Écriture, sound design, arrangement et sortie — une seule personne, une vision, sans remplissage.",
  },
  "music.pillars.refusal.title": { en: "The refusal to bow", fr: "Le refus de plier" },
  "music.pillars.refusal.desc": {
    en: "Slow, heavy, defiant music that stays standing when the tide comes in. Born in Morocco, forged in refusal.",
    fr: "Une musique lente, lourde et défante, qui reste debout quand la marée monte. Né au Maroc, forgé par le refus.",
  },
  "music.about.games": {
    en: "The same imagination goes into my games.",
    fr: "La même imagination nourrit mes jeux.",
  },
  "music.about.projects": { en: "See the game projects", fr: "Voir les projets de jeux" },
  "music.about.youtube": { en: "Visit the YouTube channel", fr: "Visiter la chaîne YouTube" },

  "music.work.eyebrow": { en: "Collaborate", fr: "Collaborer" },
  "music.work.title1": { en: "Need a soundtrack", fr: "Besoin d'une bande originale" },
  "music.work.title2": { en: "for your world?", fr: "pour votre monde ?" },
  "music.work.subtitle": {
    en: "Game soundtracks, trailers, sync, licensing and collaborations — tell me what you're building.",
    fr: "Bandes originales de jeux, trailers, sync, licences et collaborations — racontez-moi ce que vous construisez.",
  },
  "music.work.contact": { en: "Start a conversation", fr: "Démarrer la conversation" },
  "music.work.email": { en: "Email ROG", fr: "Écrire à ROG" },

  "music.cta.eyebrow": { en: "Follow the journey", fr: "Suivre le voyage" },
  "music.cta.title": {
    en: "New tracks, new platforms, same refusal.",
    fr: "Nouveaux morceaux, nouvelles plateformes, même refus.",
  },
  "music.cta.subtitle": {
    en: "Subscribe on YouTube to hear releases first. Streaming links will land here as they go live.",
    fr: "Abonnez-vous sur YouTube pour découvrir les sorties en premier. Les liens de streaming arriveront ici dès leur mise en ligne.",
  },
  "music.cta.youtube": { en: "Subscribe on YouTube", fr: "S'abonner sur YouTube" },
  "music.cta.playlist": { en: "Open Releases playlist", fr: "Ouvrir la playlist Releases" },

  // Experience
  "exp.title1": { en: "Experience", fr: "Parcours" },
  "exp.title2": { en: "& Esports", fr: "& e-sport" },
  "exp.subtitle": {
    en: "Professional roles, esports operations and community work.",
    fr: "Expériences professionnelles, opérations e-sport et community management.",
  },
  "exp.esports.title": { en: "Esports Refereeing", fr: "Arbitrage e-sport" },
  "exp.esports.company": { en: "ESL FACEIT Group — Freelance", fr: "ESL FACEIT Group — Freelance" },
  "exp.esports.role": { en: "Esports Referee", fr: "Arbitre e-sport" },
  "exp.roles.title": { en: "Professional Experience", fr: "Expérience professionnelle" },
  "exp.credentials.title": { en: "Education & Credentials", fr: "Formation & certifications" },
  "exp.education.title": { en: "Education", fr: "Formation" },
  "exp.certifications.title": { en: "Certifications", fr: "Certifications" },
  "exp.languages.title": { en: "Languages", fr: "Langues" },
  "exp.availability.title": { en: "Availability", fr: "Disponibilité" },
  "exp.availability.location": { en: "Location", fr: "Localisation" },
  "exp.availability.status": { en: "Status", fr: "Statut" },
  "exp.sourceNote": {
    en: "Dates follow the LinkedIn profile.",
    fr: "Les dates suivent le profil LinkedIn.",
  },

  // Skills
  "skills.title1": { en: "Skills", fr: "Compétences" },
  "skills.title2": { en: "& Expertise", fr: "& expertise" },
  "skills.subtitle": {
    en: "Click on any skill to learn more",
    fr: "Cliquez sur une compétence pour en savoir plus",
  },

  // Projects
  "projects.title1": { en: "Featured", fr: "Projets" },
  "projects.title2": { en: "Projects", fr: "phares" },
  "projects.subtitle": {
    en: "My latest game development work and community initiatives",
    fr: "Mes derniers projets de développement et initiatives communautaires",
  },
  "projects.otherTitle": { en: "Other Projects", fr: "Autres projets" },
  "projects.viewDetails": { en: "View Details", fr: "Voir le détail" },
  "projects.playNow": { en: "Play Now — Free", fr: "Jouer — Gratuit" },
  "projects.code": { en: "Code", fr: "Code" },
  "projects.website": { en: "Website", fr: "Site web" },
  "projects.docsPublished": { en: "{count} documents published", fr: "{count} documents publiés" },
  "projects.cards": { en: "{done}/{total} cards", fr: "{done}/{total} cartes" },
  "projects.student": { en: "Student project", fr: "Projet étudiant" },
  "projects.currentFocus": { en: "Current focus", fr: "Projet actuel" },

  // Project detail
  "detail.back": { en: "Back to Projects", fr: "Retour aux projets" },
  "detail.viewCode": { en: "View Code", fr: "Voir le code" },
  "detail.liveDemo": { en: "Live Demo", fr: "Démo en ligne" },
  "detail.visitWebsite": { en: "Visit Website", fr: "Visiter le site" },
  "detail.documentation": { en: "Documentation", fr: "Documentation" },
  "detail.about": { en: "About the Project", fr: "À propos du projet" },
  "detail.features": { en: "Key Features", fr: "Fonctionnalités clés" },
  "detail.challenges": { en: "Technical Challenges", fr: "Défis techniques" },
  "detail.role": { en: "My Role", fr: "Mon rôle" },
  "detail.playInBrowser": { en: "Play in Browser", fr: "Jouer dans le navigateur" },
  "detail.demoVideo": { en: "Demo Video", fr: "Vidéo de démonstration" },
  "detail.studentNote": {
    en: "Student project — compact overview. Detailed technical write-ups are intentionally omitted.",
    fr: "Projet étudiant — présentation synthétique. Les détails techniques sont volontairement omis.",
  },
  "detail.viewAll": { en: "View All Projects", fr: "Voir tous les projets" },
  "detail.docsNote": {
    en: "Technical documentation is in English (repository source language).",
    fr: "La documentation technique est en anglais (langue source du dépôt).",
  },

  // Progress dashboard
  "progress.status": { en: "Development status", fr: "État du développement" },
  "progress.title": { en: "Project dashboard", fr: "Tableau de bord du projet" },
  "progress.synced": { en: "Synced {time}", fr: "Synchronisé {time}" },
  "progress.cardsDone": { en: "cards done", fr: "cartes terminées" },
  "progress.currentSprint": { en: "Current sprint", fr: "Sprint actuel" },
  "progress.goal": { en: "Goal", fr: "Objectif" },
  "progress.load": { en: "Load", fr: "Charge" },
  "progress.wip": { en: "WIP limit", fr: "Limite WIP" },
  "progress.nextAction": { en: "Next action", fr: "Prochaine action" },
  "progress.sprintExit": { en: "Sprint exit", fr: "Sortie de sprint" },
  "progress.milestones": { en: "Milestones", fr: "Jalons" },
  "progress.roadmapUpdated": { en: "Roadmap updated {date}", fr: "Feuille de route mise à jour le {date}" },
  "progress.recentActivity": { en: "Recent activity", fr: "Activité récente" },
  "progress.releasesStack": { en: "Releases & stack", fr: "Versions & stack" },
  "progress.repositoryLastPushed": {
    en: "Repository last pushed {date}",
    fr: "Dernier push du dépôt le {date}",
  },
  "progress.repositoryActivity": { en: "Repository activity", fr: "Activité du dépôt" },
  "progress.viewRepository": { en: "View repository", fr: "Voir le dépôt" },
  "progress.stars": { en: "{count} stars", fr: "{count} étoiles" },
  "progress.forks": { en: "{count} forks", fr: "{count} forks" },
  "progress.openIssues": { en: "{count} open issues", fr: "{count} issues ouvertes" },
  "progress.commitsLast30": {
    en: "{count} commits in the last 30 days",
    fr: "{count} commits sur les 30 derniers jours",
  },
  "progress.milestoneDone": { en: "Done", fr: "Terminé" },
  "progress.milestoneInProgress": { en: "In progress", fr: "En cours" },
  "progress.milestoneNotStarted": { en: "Not started", fr: "Non commencé" },
  "progress.empty": { en: "Empty", fr: "Vide" },
  "progress.column.backlog": { en: "Backlog", fr: "Backlog" },
  "progress.column.ready": { en: "Ready", fr: "Prêt" },
  "progress.column.inProgress": { en: "In Progress", fr: "En cours" },
  "progress.column.verify": { en: "Verify", fr: "Vérification" },
  "progress.column.done": { en: "Done", fr: "Terminé" },
  "progress.metric.productStage": { en: "Product stage", fr: "Étape du produit" },
  "progress.metric.lastRelease": { en: "Last release", fr: "Dernière version" },
  "progress.metric.automation": { en: "Automation", fr: "Automatisation" },
  "progress.metric.biggestTechnical": {
    en: "Biggest technical blocker",
    fr: "Principal blocage technique",
  },
  "progress.metric.biggestGameplay": {
    en: "Biggest gameplay blocker",
    fr: "Principal blocage gameplay",
  },
  "progress.metric.primaryLanguage": { en: "Primary language", fr: "Langage principal" },
  "progress.metric.latestRelease": { en: "Latest release", fr: "Dernière version" },
  "progress.metric.githubStars": { en: "GitHub stars", fr: "Étoiles GitHub" },
  "progress.metric.openIssues": { en: "Open issues", fr: "Issues ouvertes" },
  "progress.metric.build": { en: "Build", fr: "Build" },
  "progress.metric.workingTree": { en: "Working tree", fr: "Working tree" },
  "progress.metric.coreArchitecture": { en: "Core architecture", fr: "Architecture principale" },
  "progress.sourceNote": {
    en: "Repository data (milestones, sprint, commits) stays in its source language.",
    fr: "Les données du dépôt (jalons, sprint, commits) restent dans leur langue source.",
  },

  // Documentation hub
  "docs.title": { en: "Documentation", fr: "Documentation" },
  "docs.count": {
    en: "{count} documents synced from the repository and rendered here.",
    fr: "{count} documents synchronisés depuis le dépôt et affichés ici.",
  },
  "docs.browse": { en: "Browse docs", fr: "Parcourir la documentation" },
  "docs.more": { en: "+{count} more in this group", fr: "+{count} autres dans ce groupe" },
  "docs.sourceNote": {
    en: "Technical documentation is in English (repository source language).",
    fr: "La documentation technique est en anglais (langue source du dépôt).",
  },
  "docs.group.overview": { en: "Overview", fr: "Vue d'ensemble" },
  "docs.group.production": { en: "Production", fr: "Production" },
  "docs.group.design": { en: "Design · GDD", fr: "Design · GDD" },
  "docs.group.architecture": { en: "Architecture · ADR", fr: "Architecture · ADR" },
  "docs.group.systems": { en: "Systems Reference", fr: "Référence systèmes" },
  "docs.group.art": { en: "Art & UI", fr: "Art & UI" },
  "docs.group.release": { en: "Release Notes", fr: "Notes de version" },

  // Docs reader
  "reader.back": { en: "Back to {project}", fr: "Retour à {project}" },
  "reader.repository": { en: "Repository", fr: "Dépôt" },
  "reader.docs": { en: "{count} docs", fr: "{count} docs" },
  "reader.search": { en: "Search docs…", fr: "Rechercher dans la documentation…" },
  "reader.searchAria": { en: "Search documentation", fr: "Rechercher dans la documentation" },
  "reader.noMatch": {
    en: "No document matches “{query}”.",
    fr: "Aucun document ne correspond à « {query} ».",
  },
  "reader.notFoundTitle": { en: "Document not found", fr: "Document introuvable" },
  "reader.notFoundDesc": {
    en: "This page may have been renamed in the repository. Re-run the portfolio sync to refresh the documentation index.",
    fr: "Cette page a peut-être été renommée dans le dépôt. Relancez la synchronisation du portfolio pour actualiser l'index.",
  },
  "reader.openFirst": { en: "Open the first document", fr: "Ouvrir le premier document" },
  "reader.updated": { en: "Updated {date}", fr: "Mis à jour le {date}" },
  "reader.docOf": { en: "Doc {index} of {total}", fr: "Document {index} sur {total}" },
  "reader.previous": { en: "Previous", fr: "Précédent" },
  "reader.next": { en: "Next", fr: "Suivant" },
  "reader.onThisPage": { en: "On this page", fr: "Sur cette page" },
  "reader.document": { en: "Document", fr: "Document" },
  "reader.title": { en: "{project} Docs", fr: "Documentation {project}" },
  "reader.navLabel": { en: "Project documentation", fr: "Documentation du projet" },

  // Download card
  "download.shipped": { en: "Shipped Build", fr: "Version publiée" },
  "download.title": { en: "Download {project}", fr: "Télécharger {project}" },
  "download.by": { en: "By {developer} · {version}", fr: "Par {developer} · {version}" },
  "download.also": { en: "Also available on", fr: "Aussi disponible sur" },
  "download.platform": { en: "Platform", fr: "Plateforme" },
  "download.installer": { en: "Installer", fr: "Installateur" },
  "download.disk": { en: "Disk Space", fr: "Espace disque" },
  "download.developer": { en: "Developer", fr: "Développeur" },
  "download.details": { en: "System & Storage Details", fr: "Détails système et stockage" },
  "download.installed": { en: "Installed Footprint", fr: "Taille installée" },
  "download.freeSpace": { en: "Free Space Recommended", fr: "Espace libre recommandé" },
  "download.downloadLabel": { en: "Download: {size}", fr: "Téléchargement : {size}" },
  "download.diskLabel": { en: "Disk Space: {size}", fr: "Espace disque : {size}" },
  "download.developerLabel": { en: "Developer: {developer}", fr: "Développeur : {developer}" },
  "download.noticeTitle": { en: "Indie Developer Notice:", fr: "Note du développeur indépendant :" },
  "download.noticeBody": {
    en: "Because this installer is freshly built and unsigned, Windows SmartScreen may show “Windows protected your PC”. Simply click More info → Run anyway to launch the setup.",
    fr: "Comme cet installateur est récent et non signé, Windows SmartScreen peut afficher « Windows a protégé votre PC ». Cliquez sur Plus d'informations → Exécuter quand même pour lancer l'installation.",
  },
  "download.installerLabel": { en: "Download Installer", fr: "Télécharger l'installateur" },

  // SpellBound feature
  "spell.live": { en: "Live Game", fr: "Jeu en ligne" },
  "spell.awaits": { en: "Awaits the reckoning · MMXXVI", fr: "L'attente du jugement · MMXXVI" },
  "spell.claim": { en: "Claim thy soul", fr: "Réclame ton âme" },
  "spell.view": { en: "View details", fr: "Voir le détail" },

  // Contact
  "contact.title1": { en: "Get In", fr: "Me" },
  "contact.title2": { en: "Touch", fr: "contacter" },
  "contact.subtitle": {
    en: "Let's collaborate on your next project",
    fr: "Collaborons sur votre prochain projet",
  },
  "contact.name": { en: "Name", fr: "Nom" },
  "contact.namePlaceholder": { en: "Your name", fr: "Votre nom" },
  "contact.email": { en: "Email", fr: "Email" },
  "contact.emailPlaceholder": { en: "your.email@example.com", fr: "votre.email@example.com" },
  "contact.message": { en: "Message", fr: "Message" },
  "contact.messagePlaceholder": { en: "Your message...", fr: "Votre message..." },
  "contact.send": { en: "Send Message", fr: "Envoyer le message" },
  "contact.sending": { en: "Sending...", fr: "Envoi..." },
  "contact.success": {
    en: "Message sent! I'll get back to you soon.",
    fr: "Message envoyé ! Je vous répondrai rapidement.",
  },
  "contact.error": {
    en: "Something went wrong. Please try again or email me directly.",
    fr: "Une erreur est survenue. Réessayez ou écrivez-moi directement par email.",
  },
  "contact.requiredName": { en: "Name is required", fr: "Le nom est requis" },
  "contact.maxName": {
    en: "Name must be less than 100 characters",
    fr: "Le nom doit faire moins de 100 caractères",
  },
  "contact.invalidEmail": { en: "Invalid email address", fr: "Adresse email invalide" },
  "contact.maxEmail": {
    en: "Email must be less than 255 characters",
    fr: "L'email doit faire moins de 255 caractères",
  },
  "contact.requiredMessage": { en: "Message is required", fr: "Le message est requis" },
  "contact.maxMessage": {
    en: "Message must be less than 1000 characters",
    fr: "Le message doit faire moins de 1000 caractères",
  },

  // Misc
  "video.none": {
    en: "No demo video available for this project yet.",
    fr: "Aucune vidéo de démonstration disponible pour ce projet.",
  },
  "notFound.message": { en: "Oops! Page not found", fr: "Oups ! Page introuvable" },
  "notFound.home": { en: "Return to Home", fr: "Retour à l'accueil" },
  "status.live": { en: "Live", fr: "En ligne" },
  "status.alpha": { en: "Alpha", fr: "Alpha" },
  "status.in-development": { en: "In development", fr: "En développement" },
  "status.prototype": { en: "Prototype", fr: "Prototype" },
  "status.archived": { en: "Archived", fr: "Archivé" },
};

export type TranslationKey = keyof typeof translations;

export const translate = (key: string, lang: Lang, vars?: Record<string, string | number>) => {
  const value = translations[key]?.[lang] ?? key;
  if (!vars) return value;
  return Object.entries(vars).reduce(
    (text, [name, replacement]) => text.split(`{${name}}`).join(String(replacement)),
    value
  );
};
