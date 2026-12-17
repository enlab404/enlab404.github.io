/*
 * Tradução para o inglês do conteúdo de js/dados.js.
 *
 * Só entram aqui os textos. Links, anos, tipos, situações e arquivos vêm de dados.js.
 * Tudo que não estiver traduzido aqui aparece em português.
 *
 * Como casar cada item com o original:
 * - formacao, experiencias e competencias: pela posição. Mantenha a mesma ordem de dados.js.
 * - projetos e pesquisas: pelo slug.
 * - certificados: pelo caminho do arquivo.
 * - Listas de texto (resumo, stack, itens, palavrasChave) substituem a lista inteira.
 */
window.ENLAB_EN = {
  perfil: {
    titulo: 'Developer and researcher',
    localizacao: 'Recife, Brazil',
    resumo: [
      'I build web systems for companies and public institutions and research how machine learning can solve networking and localization problems.',
      'EN lab brings this work together: products in production, coursework, community outreach and academic research.',
    ],
    formacao: [
      {
        curso: 'Bachelor of Information Systems',
        instituicao: 'Center for Informatics (CIn), Federal University of Pernambuco (UFPE)',
        descricao: 'A degree that combines Computer Science and Business Administration to apply information and communication technology to organizational problems, focusing on management, information technology and human relations. Four years, 3,000 hours. Research since August 2026, advised by Victor Wanderley Costa de Medeiros, on locating grazing animals with LoRa, and outreach at UFPE’s Integrated Health Service (SIS).',
      },
      {
        curso: 'Associate Degree in Data Science',
        instituicao: 'Gran Faculdade',
        descricao: 'Program built on active learning and real problems, covering databases, data visualization, artificial intelligence and programming languages. Optional tracks in Big Data and Artificial Intelligence, and in Business Intelligence.',
      },
      {
        curso: 'Technical High School Diploma in Systems Development',
        instituicao: 'Federal Institute of Pernambuco (IFPE), Jaboatão dos Guararapes Campus',
        descricao: 'Training in programming, databases and software engineering. PIBEX outreach scholarship holder in 2025 and Programming 1 teaching assistant in 2024.',
      },
    ],
    experiencias: [
      {
        cargo: 'Programming 1 teaching assistant',
        instituicao: 'IFPE, Jaboatão dos Guararapes Campus',
        periodo: '2024.1',
        descricao: 'Teaching assistant for the introductory programming course in the Technical High School program in Systems Development, through the Institutional Teaching Assistant Program, 150 hours, supervised by Professor Havana Diogo Alves Andrade.',
      },
      {
        cargo: 'Developer I, PIBEX scholarship holder',
        instituicao: 'IFPE, pharmacy project at the Cristo Redentor Elderly Care Home',
        periodo: 'Feb 2025 to Dec 2025',
        descricao: 'Built a solution to manage the care home’s pharmacy, supervised by Professor Eric de Luna Sales.',
      },
      {
        cargo: 'Full stack developer (volunteer)',
        instituicao: 'Coro Alpha, church group',
        periodo: 'Oct 2025 to Dec 2025',
        descricao: 'Built the Coro Alpha mobile app to organize the group’s choir, as volunteer work.',
      },
      {
        cargo: 'Full stack development',
        instituicao: 'Gerens Partners — Inout',
        periodo: 'Jan 2026 to Jul 2026',
        descricao: 'Built Inout, a management system that brings clients, orders, requests and all of the operation’s finances into one place.',
      },
      {
        cargo: 'Full stack development',
        instituicao: 'Gerens Partners — GIC IM',
        periodo: 'Aug 2026 to present',
        descricao: 'Building GIC IM, a CRM with kanban pipelines to track relationships with clients and prospects.',
      },
      {
        cargo: 'Full stack development',
        instituicao: 'Gerens Partners — GIC Projetos',
        periodo: 'Aug 2026 to Oct 2026',
        descricao: 'Built GIC Projetos, which manages each project’s workflows, deadlines and deliverables on kanban boards.',
      },
      {
        cargo: 'Development and deployment',
        instituicao: 'Gerens Partners — Gerens Partners Portal',
        periodo: 'Aug 2026',
        descricao: 'Built the portal that gives access to Gerens’ systems, with an admin panel to edit the cards.',
      },
      {
        cargo: 'Full stack development',
        instituicao: '+Maker — Placar +Maker',
        periodo: 'Sep 2026 to Nov 2026',
        descricao: 'Built Placar +Maker, a class leaderboard based on points earned in robotics lessons, with an equipment inventory module.',
      },
      {
        cargo: 'Full stack development',
        instituicao: 'Gerens Partners — 2beez',
        periodo: 'Nov 2026 to present',
        descricao: 'Building 2beez, a PWA for field teams with visits, check-in and orders at the point of sale.',
      },
    ],
    competencias: [
      { grupo: 'Front-end' },
      { grupo: 'Back-end' },
      { grupo: 'Data and AI' },
      { grupo: 'Infrastructure' },
    ],
  },

  projetos: {
    inout: {
      titulo: 'Inout: operations and finance',
      resumo: 'Management system that brings clients, orders, requests and all of the operation’s finances into one place.',
      descricao: 'Records for clients, business groups, staff, suppliers, and products and services. Request tracking sheets generate orders and invoices. The finance module covers accounts payable and receivable, commissions, credit cards, petty cash, investments, contracts, budget and forecast, cash flow, income statement and ABC curve, with PDF reports and permissions by user profile.',
      papel: 'Full stack development',
    },
    'gic-im': {
      titulo: 'GIC IM: market intelligence',
      resumo: 'CRM with kanban pipelines to track relationships with clients and prospects.',
      descricao: 'Each company organizes its projects into pipelines with configurable stages and default stage groups. Cards follow templates with custom fields, get labels and assignees, and keep a rich-text history. The system notifies users, generates a PDF pipeline report and controls access with per-user permissions.',
      papel: 'Full stack development',
    },
    'gic-projetos': {
      titulo: 'GIC Projetos: workflows and deliverables',
      resumo: 'Manages each project’s workflows, deadlines and deliverables on kanban boards.',
      descricao: 'A fully self-configurable system: users define their own kanban boards, stages, card templates, labels and assignees without needing a developer. The team tracks deadlines and deliverables on the board, attaches files to cards, gets notifications, and each user sees only what their permissions allow.',
      papel: 'Full stack development',
    },
    'portal-gerens': {
      titulo: 'Gerens Partners Portal',
      resumo: 'Access page for Gerens’ systems, with an admin panel to edit the cards.',
      descricao: 'Static site in HTML, CSS and JavaScript that builds the access cards from a JSON file. The /admin panel lets staff create, edit, reorder and disable systems, and publishes the changes straight to the repository through the GitHub API, without needing a developer. Deployed in a Docker container with nginx.',
      papel: 'Development and deployment',
    },
    'placar-maker': {
      titulo: 'Placar +Maker',
      resumo: 'Class leaderboard based on points earned in robotics lessons, with an equipment inventory module.',
      descricao: 'Teachers log each lesson with a scoring criterion and the leaderboard shows each class’s position, with filters by school, teacher, class and period. Students see only their own class’s score. The inventory module tracks equipment by unit and by quantity, loans to teachers with partial returns, physical counts, stock and overdue alerts, and reports.',
      papel: 'Full stack development',
    },
    '2beez': {
      titulo: '2beez: visits, routes and orders',
      resumo: 'PWA for field teams: visits, check-in and orders at the point of sale, with routes and ordering over WhatsApp.',
      descricao: 'Sales reps plan the day’s routes, check in at visits and place orders right at the point of sale from their phones. A WhatsApp channel automated with n8n lets customers place orders, browse products and see past orders. It works as an installable PWA and serves several companies, each with its own access.',
      papel: 'Full stack development',
    },
    'coro-alpha': {
      titulo: 'Coro Alpha',
      resumo: 'Mobile app to organize a church group’s choir, built as volunteer work.',
      descricao: 'App built with React Native, with a Node.js and Express API, to support the management of the Coro Alpha choir. A volunteer project run with the same structure as a commercial one: requirements gathering with the group, development, release and follow-up.',
      papel: 'Full stack development (volunteer)',
      parceiro: 'Coro Alpha, church group',
    },
    'fichas-clinicas': {
      titulo: 'Clinical Forms: Clínica Digital UFPE',
      resumo: 'Clinical form builder that lets UFPE’s teaching clinics create, approve and fill in their own templates.',
      descricao: 'UFPE’s teaching clinics used a platform where they could not create their own form templates: each template depended on the platform team, and meanwhile forms were filled in text documents, outside the patient record. We built the Clinical Form Builder, a module of the Clínica Digital UFPE portal that lets each clinic build templates with a visual builder (sections, groups, drag and drop and 19 field types), link them to Brazilian public health system procedures (SIGTAP), set visibility rules and automatic calculations, take them through review, approval and versioned publishing, and fill them in on the patient record. The module runs as a microfrontend (Module Federation) inside the portal, with single sign-on via Keycloak and its own REST API and database. A project for the Software Development course (CIN0136) at CIn/UFPE, from October to December 2026, over 5 sprints with six pairs of students.',
      papel: 'Full stack developer (Pair 1)',
      parceiro: 'UFPE teaching clinics and NUTES (Telehealth Center of HC-UFPE)',
      participacao: [
        'Delivered the builder’s foundation with my classmate Eric, which the other five pairs built on, and the card view of the template library.',
        'Set up the CI quality pipeline: merges are blocked when the API contract (OpenAPI + Orval client) or the database migrations are out of date.',
        'Integrated Keycloak roles, mapping the clinic’s roles to module profiles without breaking existing users.',
        'Made sure the production database starts with sample forms and fixed the 400 error in the SIGTAP search.',
        'Wrote the architecture documentation: README, ADRs and C4 diagrams.',
      ],
      creditos: 'Software Development course (CIN0136), CIn/UFPE, taught by Professors Vinicius Garcia and Kiev Gama. Platform framework by Filipe Aguiar (HC-UFPE). Strong contributions from André Guilherme and Eliseu Brito. In partnership with UFPE’s teaching clinics and NUTES. The whole Form Builder team (six pairs).',
      midia: {
        descricaoVideo: 'Walkthrough of the Clinical Form Builder screens.',
        galeria: [
          { alt: 'Form builder with the “Motor assessment” section, four fields and the field type palette.' },
          { alt: 'Template library in card view.' },
          { alt: 'New template linked to a public health system procedure (SIGTAP).' },
          { alt: 'Creating a field with visibility and required rules.' },
          { alt: 'Supervisor approving or returning a template.' },
          { alt: 'Template version history.' },
          { alt: 'Filling in a published form on the patient record.' },
        ],
      },
    },
    'localizacao-lora-pastagem': {
      titulo: 'Locating grazing animals with LoRa: ML versus analytical methods',
      resumo: 'Research at CIn/UFPE comparing RSSI/SNR fingerprinting with classical methods (TDOA, trilateration) in pastures with irregular terrain.',
      descricao: 'Hypothesis: machine learning methods (RSSI/SNR fingerprinting) outperform classical analytical approaches in rural areas with irregular terrain and sparse gateway coverage, at the cost of more calibration data and a more complex deployment. The study measures the mean localization error of RSSI trilateration, TDOA, KNN, random forest and neural networks under different gateway densities; analyzes how LoRa signal variation over the day (temperature, humidity, vegetation) affects model stability; estimates the minimum calibration effort for performance suited to animal monitoring; and identifies the conditions (terrain, tree cover, number of gateways) under which the advantage of ML becomes significant.',
      papel: 'Researcher, advised by Victor Wanderley Costa de Medeiros',
      parceiro: 'Center for Informatics (CIn), UFPE',
    },
    'farmacia-abrigo-cristo-redentor': {
      titulo: 'Pharmacy management at the Cristo Redentor Elderly Care Home',
      resumo: 'Software to manage the pharmacy of an elderly care home, built as a PIBEX scholarship holder.',
      descricao: 'IFPE PIBEX outreach project “Development of a solution to manage the pharmacy of the Cristo Redentor Elderly Care Home”, carried out from February to December 2025, during the 3rd year of the Technical High School program in Systems Development. Worked as Developer I, advised by Professor Eric de Luna Sales.',
      papel: 'Developer I (PIBEX scholarship holder)',
      parceiro: 'Cristo Redentor Elderly Care Home / IFPE',
      stack: ['Web system'],
    },
    'biblioteca-comunitaria-sis': {
      titulo: 'Community library at the Integrated Health Service (SIS)',
      resumo: 'Setting up the community library at UFPE’s SIS.',
      descricao: 'UFPE outreach project to set up the community library at the Integrated Health Service (SIS), ongoing since April 2026.',
      papel: 'Participant',
      parceiro: 'Integrated Health Service (SIS), UFPE',
      stack: ['To be defined'],
    },
  },

  certificados: {
    'assets/certificados/omif-2025-mencao-honrosa.pdf': {
      titulo: 'Honorable Mention — 7th Mathematics Olympiad of the Federal Institutes (OMIF)',
      instituicao: 'Federal Institute of Paraná (IFPR), Irati Campus',
      dataExibicao: 'December 3, 2025',
      descricao: 'Awarded an Honorable Mention in the 2nd round of the 7th OMIF, held November 21–23, 2025.',
    },
    'assets/certificados/omif-2025-participacao.pdf': {
      titulo: 'Participation — 7th Mathematics Olympiad of the Federal Institutes (OMIF)',
      instituicao: 'Federal Institute of Paraná (IFPR), Irati Campus',
      dataExibicao: 'November 21–23, 2025',
      descricao: 'Took part in the 2nd round of the 7th OMIF, including a short course on Graph Theory and a talk on Algorithms and Functions.',
    },
    'assets/certificados/omif-2024-mencao-honrosa.pdf': {
      titulo: 'Honorable Mention — 6th Mathematics Olympiad of the Federal Institutes (OMIF)',
      instituicao: 'Federal Institute of Mato Grosso (IFMT), Cuiabá Bela Vista Campus',
      dataExibicao: 'May 27, 2024',
      descricao: 'Awarded an Honorable Mention at the 6th OMIF, held May 24–26, 2024.',
    },
    'assets/certificados/omif-2024-participacao.pdf': {
      titulo: 'Participation — 6th Mathematics Olympiad of the Federal Institutes (OMIF)',
      instituicao: 'Federal Institute of Mato Grosso (IFMT), Cuiabá Bela Vista Campus',
      dataExibicao: 'May 24–26, 2024',
      descricao: 'Took part in the 2nd round of the 6th OMIF, including a short course on Spherical Geometry and talks on the Axiom of Choice and on mathematical proof.',
    },
    'assets/certificados/udemy-formacao-cientista-de-dados.jpg': {
      titulo: 'Data Scientist Training: The Complete Course 2026',
      instituicao: 'Udemy · Instructor Fernando Amaral',
      dataExibicao: 'February 21, 2026',
      descricao: '47 hours.',
    },
    'assets/certificados/cisco-data-analytics-essentials.pdf': {
      instituicao: 'Cisco Networking Academy · IFPE, Jaboatão dos Guararapes Campus',
      dataExibicao: 'June 20, 2024',
    },
    'assets/certificados/cisco-pcap-programming-essentials-python.pdf': {
      dataExibicao: 'April 13, 2024',
    },
    'assets/certificados/cisco-introduction-data-science.pdf': {
      instituicao: 'Cisco Networking Academy · IFPE, Jaboatão dos Guararapes Campus',
      dataExibicao: 'April 20, 2024',
    },
    'assets/certificados/cisco-introduction-iot.pdf': {
      dataExibicao: 'April 20, 2024',
    },
    'assets/certificados/cisco-networking-essentials.pdf': {
      dataExibicao: 'January 2, 2024',
    },
    'assets/certificados/cisco-fundamentos-python-1.pdf': {
      titulo: 'Python Essentials 1',
      instituicao: 'Cisco Networking Academy · IFPE, Jaboatão dos Guararapes Campus',
      dataExibicao: 'November 27, 2023',
    },
  },

  pesquisas: {
    'localizacao-lora-pastagem': {
      titulo: 'Locating grazing animals with LoRa: machine learning versus analytical methods',
      modalidade: 'Academic research',
      orientacao: 'Prof. Victor Wanderley Costa de Medeiros (CIn, UFPE)',
      resumo: 'Compares RSSI/SNR fingerprinting (KNN, random forest and neural networks) with classical analytical methods (RSSI trilateration and TDOA) in pastures with irregular terrain and sparse gateway coverage. Evaluates mean localization error by gateway density, the effect of signal variation over the day (temperature, humidity, vegetation), the minimum calibration effort, and the conditions under which the advantage of machine learning becomes significant.',
      palavrasChave: ['LoRa', 'fingerprinting', 'RSSI', 'SNR', 'TDOA', 'animal monitoring', 'machine learning'],
    },
  },
};
