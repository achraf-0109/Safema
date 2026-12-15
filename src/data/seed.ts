import type { SafemaDatabase } from '../types';

const now = Date.now();
const hoursAgo = (h: number) => new Date(now - h * 3600 * 1000).toISOString();
const daysAgo = (d: number) => new Date(now - d * 24 * 3600 * 1000).toISOString();
const daysFromNow = (d: number) => new Date(now + d * 24 * 3600 * 1000).toISOString();

export function createSeedDatabase(): SafemaDatabase {
  return {
    departments: [
      {
        id: 'dept-production',
        name: 'Production',
        description: 'Lignes de fabrication, conditionnement et pilotage des équipements automatisés.',
        memberCount: 42,
        managerName: 'Youssef Tazi',
        color: '#087E8B',
      },
      {
        id: 'dept-maintenance',
        name: 'Maintenance',
        description: 'Maintenance préventive, interventions techniques et consignation énergétique.',
        memberCount: 18,
        managerName: 'Rachid Berrada',
        color: '#102B46',
      },
      {
        id: 'dept-logistique',
        name: 'Logistique',
        description: 'Réception, stockage en hauteur, préparation de commandes et expédition.',
        memberCount: 28,
        managerName: 'Salma Idrissi',
        color: '#21C4C3',
      },
      {
        id: 'dept-qualite',
        name: 'Qualité',
        description: 'Contrôle en laboratoire, audits conformité et traçabilité des lots.',
        memberCount: 14,
        managerName: 'Hajar Alaoui',
        color: '#0EA5E9',
      },
      {
        id: 'dept-admin',
        name: 'Administration',
        description: 'Bureaux administratifs, accueil visiteurs et fonctions support.',
        memberCount: 20,
        managerName: 'Omar Chraibi',
        color: '#64748B',
      },
    ],

    employees: [
      {
        id: 'emp-karim',
        employeeCode: 'SFM-1042',
        fullName: 'Karim Benali',
        role: 'employee',
        jobTitle: 'Opérateur de ligne confirmé',
        departmentId: 'dept-production',
        avatarUrl: '',
        points: 185,
        completedModuleIds: ['mod-epi', 'mod-machines'],
        badgeIds: ['badge-first-report', 'badge-engaged'],
        joinedAt: daysAgo(180),
      },
      {
        id: 'emp-nadia',
        employeeCode: 'HSE-0012',
        fullName: 'Nadia El Mansouri',
        role: 'hse',
        jobTitle: 'Responsable Hygiène, Sécurité & Environnement',
        departmentId: 'dept-qualite',
        avatarUrl: '',
        points: 340,
        completedModuleIds: ['mod-epi', 'mod-machines', 'mod-electrique', 'mod-incendie'],
        badgeIds: ['badge-first-report', 'badge-champion', 'badge-expert', 'badge-ambassador'],
        joinedAt: daysAgo(420),
      },
      {
        id: 'emp-amina',
        employeeCode: 'SFM-1088',
        fullName: 'Amina Ziani',
        role: 'employee',
        jobTitle: 'Technicienne de maintenance',
        departmentId: 'dept-maintenance',
        avatarUrl: '',
        points: 245,
        completedModuleIds: ['mod-electrique', 'mod-epi', 'mod-machines'],
        badgeIds: ['badge-first-report', 'badge-champion', 'badge-engaged'],
        joinedAt: daysAgo(260),
      },
      {
        id: 'emp-mehdi',
        employeeCode: 'SFM-1104',
        fullName: 'Mehdi Kettani',
        role: 'employee',
        jobTitle: 'Cariste & Agent logistique',
        departmentId: 'dept-logistique',
        avatarUrl: '',
        points: 160,
        completedModuleIds: ['mod-manutention', 'mod-organisation'],
        badgeIds: ['badge-first-report'],
        joinedAt: daysAgo(150),
      },
      {
        id: 'emp-sara',
        employeeCode: 'SFM-1129',
        fullName: 'Sara Ouazzani',
        role: 'employee',
        jobTitle: 'Analyste contrôle qualité',
        departmentId: 'dept-qualite',
        avatarUrl: '',
        points: 210,
        completedModuleIds: ['mod-chimique', 'mod-epi'],
        badgeIds: ['badge-engaged', 'badge-expert'],
        joinedAt: daysAgo(210),
      },
      {
        id: 'emp-tariq',
        employeeCode: 'SFM-1155',
        fullName: 'Tariq Fassi',
        role: 'employee',
        jobTitle: 'Coordinateur administratif',
        departmentId: 'dept-admin',
        avatarUrl: '',
        points: 115,
        completedModuleIds: ['mod-organisation', 'mod-incendie'],
        badgeIds: ['badge-engaged'],
        joinedAt: daysAgo(95),
      },
    ],

    zones: [
      {
        id: 'zone-embouteillage',
        name: "Ligne d'embouteillage",
        departmentId: 'dept-production',
        imageUrl: '/assets/zones/zone-production.jpg',
        description:
          'Zone de conditionnement automatisée à haute cadence avec convoyeurs, bras robotisés et circuits de lavage sous pression.',
        hazards: [
          'Sols humides et risques de glissade',
          'Organes en mouvement et points de pincement',
          'Niveau sonore élevé (> 85 dB)',
          'Projection accidentelle de liquide',
        ],
        mandatoryPpe: [
          'Chaussures de sécurité antidérapantes (S3)',
          'Protections auditives',
          'Lunettes de protection',
          'Gilet haute visibilité pour les visiteurs',
        ],
        instructions: [
          {
            id: 'inst-1',
            title: 'Respecter les allées piétonnes balisées',
            description: 'Circulez exclusivement dans les couloirs verts et jaunes prévus à cet effet.',
            category: 'procedure',
          },
          {
            id: 'inst-2',
            title: 'Vérifier la présence des carters de protection',
            description: "Ne jamais intervenir sur un convoyeur sans arrêt d'urgence verrouillé.",
            category: 'procedure',
          },
          {
            id: 'inst-3',
            title: 'Signaler immédiatement toute fuite au sol',
            description: 'Baliser la zone humide avant de prévenir la maintenance.',
            category: 'urgence',
          },
        ],
        prohibitedActions: [
          'Neutraliser ou contourner un capteur de sécurité',
          'Porter des bijoux, montres ou vêtements amples près des convoyeurs',
          'Utiliser un téléphone portable en marchant le long de la ligne',
        ],
        emergencyProcedure:
          "En cas d'incident grave, actionner le bouton coup-de-poing d'arrêt d'urgence le plus proche et contacter le poste de secours interne (poste 15).",
        qrPath: '/zones/zone-embouteillage',
        updatedAt: daysAgo(5),
      },
      {
        id: 'zone-stockage',
        name: 'Zone de stockage',
        departmentId: 'dept-logistique',
        imageUrl: '/assets/zones/zone-logistics.jpg',
        description:
          'Entrepôt à rayonnages grande hauteur avec circulation permanente de chariots élévateurs et transpalettes électriques.',
        hazards: [
          'Coactivité piétons / chariots élévateurs',
          'Chute de palettes ou de charges en hauteur',
          'Troubles musculo-squelettiques lors de la manutention',
        ],
        mandatoryPpe: [
          'Gilet haute visibilité classe 2',
          'Chaussures de sécurité à embout renforcé',
          'Casque de protection dans les allées de gerbage',
        ],
        instructions: [
          {
            id: 'inst-st-1',
            title: 'Établir un contact visuel avec le cariste',
            description: 'Attendez le signal du conducteur avant de traverser une allée logistique.',
            category: 'procedure',
          },
          {
            id: 'inst-st-2',
            title: 'Respecter la charge maximale des racks',
            description: 'Vérifier les étiquettes de charge avant tout stockage en hauteur.',
            category: 'procedure',
          },
        ],
        prohibitedActions: [
          'Circuler sous une fourche levée',
          'Dépasser 10 km/h en chariot élévateur',
          'Obstruer les issues de secours et les robinets incendie armés',
        ],
        emergencyProcedure:
          "En cas de chute de charge ou de choc, sécuriser l'allée, ne pas déplacer une personne blessée et alerter les secours internes.",
        qrPath: '/zones/zone-stockage',
        updatedAt: daysAgo(8),
      },
      {
        id: 'zone-maintenance',
        name: 'Atelier de maintenance',
        departmentId: 'dept-maintenance',
        imageUrl: '/assets/zones/zone-production.jpg',
        description:
          'Atelier dédié aux réparations mécaniques, usinage léger, soudure et préparation des interventions de consignation.',
        hazards: [
          'Projections de particules métalliques et étincelles',
          'Manipulation d’outillage électroportatif',
          'Risques thermiques et brûlures',
        ],
        mandatoryPpe: [
          'Lunettes de sécurité anti-projections',
          'Gants anti-coupures ou ignifugés selon la tâche',
          'Chaussures de sécurité',
          'Tablier et visière pour travaux de meulage',
        ],
        instructions: [
          {
            id: 'inst-mnt-1',
            title: 'Appliquer la procédure LOTO (Consignation)',
            description: 'Cadenasser toute source d’énergie avant démontage.',
            category: 'procedure',
          },
          {
            id: 'inst-mnt-2',
            title: 'Permis de feu obligatoire',
            description: 'Tout travail par point chaud nécessite un permis de feu validé par le service HSE.',
            category: 'procedure',
          },
        ],
        prohibitedActions: [
          'Utiliser une machine sans carter de meule ou dispositif de protection',
          'Laisser des câbles ou flexibles traverser les allées sans protection',
        ],
        emergencyProcedure:
          "Couper l'alimentation générale de l'atelier via l'arrêt coup-de-poing rouge à l'entrée et utiliser l'extincteur CO2 en cas de départ de feu électrique.",
        qrPath: '/zones/zone-maintenance',
        updatedAt: daysAgo(4),
      },
      {
        id: 'zone-nettoyage',
        name: 'Zone de nettoyage',
        departmentId: 'dept-production',
        imageUrl: '/assets/zones/zone-production.jpg',
        description:
          'Station de nettoyage en place (NEP), préparation des solutions détergentes et désinfection des équipements.',
        hazards: [
          'Manipulation de produits corrosifs et irritants',
          'Sols extrêmement glissants lors des lavages',
          'Vapeurs chimiques en espace confiné',
        ],
        mandatoryPpe: [
          'Gants résistants aux produits chimiques (nitrile/néoprène)',
          'Écran facial ou lunettes-masque',
          'Bottes antidérapantes étanches',
          'Tablier de protection chimique',
        ],
        instructions: [
          {
            id: 'inst-net-1',
            title: 'Consulter la Fiche de Données de Sécurité (FDS)',
            description: 'Vérifier les incompatibilités chimiques avant tout mélange.',
            category: 'procedure',
          },
          {
            id: 'inst-net-2',
            title: 'Tester le rince-œil avant prise de poste',
            description: "S'assurer que la douche de sécurité et le rince-œil sont dégagés.",
            category: 'urgence',
          },
        ],
        prohibitedActions: [
          'Transvaser un produit chimique dans un récipient non étiqueté',
          'Mélanger des solutions acides et alcalines',
        ],
        emergencyProcedure:
          'En cas de projection cutanée ou oculaire, rincer immédiatement à grande eau pendant 15 minutes au rince-œil de la station et prévenir le service médical.',
        qrPath: '/zones/zone-nettoyage',
        updatedAt: daysAgo(3),
      },
      {
        id: 'zone-chargement',
        name: 'Zone de chargement',
        departmentId: 'dept-logistique',
        imageUrl: '/assets/zones/zone-logistics.jpg',
        description:
          'Quais d’expédition poids lourds équipés de niveleurs hydrauliques et systèmes de blocage de roues.',
        hazards: [
          'Départ intempestif du poids lourd pendant le chargement',
          'Chute de hauteur depuis le bord du quai',
          'Écrasement entre véhicule et quai',
        ],
        mandatoryPpe: [
          'Gilet haute visibilité',
          'Chaussures de sécurité',
          'Gants de manutention',
        ],
        instructions: [
          {
            id: 'inst-chg-1',
            title: 'Vérifier le calage des roues du camion',
            description: 'Le feu vert de quai doit être actif avant toute entrée dans la remorque.',
            category: 'procedure',
          },
        ],
        prohibitedActions: [
          'Rester derrière un camion en manœuvre de recul',
          'Sauter depuis le quai de chargement vers la cour',
        ],
        emergencyProcedure:
          "Stopper immédiatement les manœuvres, actionner l'alarme de quai et alerter le responsable logistique et les secours.",
        qrPath: '/zones/zone-chargement',
        updatedAt: daysAgo(6),
      },
      {
        id: 'zone-electrique',
        name: 'Zone électrique',
        departmentId: 'dept-maintenance',
        imageUrl: '/assets/zones/zone-production.jpg',
        description:
          'Local technique abritant les tableaux généraux basse tension (TGBT), variateurs de vitesse et onduleurs.',
        hazards: [
          'Électrisation et électrocution',
          'Arc électrique (Flash arc)',
          'Départ de feu d’origine électrique',
        ],
        mandatoryPpe: [
          'Habilitation électrique valide obligatoire',
          'Gants isolants conformes à la tension',
          'Écran facial anti-arc électrique',
          'Chaussures à semelle isolante',
        ],
        instructions: [
          {
            id: 'inst-el-1',
            title: 'Accès strictement réservé au personnel habilité',
            description: 'La lecture de cette fiche ne vaut jamais autorisation de pénétrer sans habilitation.',
            category: 'interdiction',
          },
          {
            id: 'inst-el-2',
            title: 'Vérification d’Absence de Tension (VAT)',
            description: 'Toujours réaliser une VAT avant toute intervention sur un circuit consigné.',
            category: 'procedure',
          },
        ],
        prohibitedActions: [
          'Entrer dans le local sans habilitation électrique en cours de validité',
          'Stocker du matériel combustible dans le local électrique',
          'Utiliser de l’eau en cas d’incendie électrique',
        ],
        emergencyProcedure:
          "Ne jamais toucher une victime encore sous tension. Couper l'alimentation au sectionneur général, alerter les secours (15 / 150) et utiliser exclusivement un extincteur CO2.",
        qrPath: '/zones/zone-electrique',
        updatedAt: daysAgo(2),
      },
      {
        id: 'zone-bureaux',
        name: 'Bureaux administratifs',
        departmentId: 'dept-admin',
        imageUrl: '/assets/zones/zone-logistics.jpg',
        description:
          'Espaces tertiaires, salles de réunion et postes informatiques ouverts aux collaborateurs et visiteurs.',
        hazards: [
          'Chutes de plain-pied (câbles, sols fraîchement lavés)',
          'Troubles posturaux et fatigue visuelle sur écran',
          'Évacuation incendie des étages',
        ],
        mandatoryPpe: [
          'Aucun EPI spécifique requis hors visite des zones industrielles',
        ],
        instructions: [
          {
            id: 'inst-bur-1',
            title: 'Maintenir les couloirs et escaliers dégagés',
            description: 'Tenir la main courante dans les escaliers et ranger les câbles sous les bureaux.',
            category: 'procedure',
          },
          {
            id: 'inst-bur-2',
            title: 'Connaître le point de rassemblement',
            description: 'En cas d’alarme, rejoindre le point de rassemblement Nord sans utiliser les ascenseurs.',
            category: 'urgence',
          },
        ],
        prohibitedActions: [
          'Brancher des multiprises en cascade',
          'Bloquer les portes coupe-feu en position ouverte',
        ],
        emergencyProcedure:
          "Suivre le balisage vert d'évacuation vers l'escalier le plus proche et se présenter au guide-file au point de rassemblement.",
        qrPath: '/zones/zone-bureaux',
        updatedAt: daysAgo(10),
      },
    ],

    acknowledgments: [
      {
        id: 'ack-1',
        employeeId: 'emp-karim',
        zoneId: 'zone-embouteillage',
        employeeDepartmentId: 'dept-production',
        zoneDepartmentId: 'dept-production',
        isCrossDepartment: false,
        acknowledgedAt: daysAgo(2),
      },
      {
        id: 'ack-2',
        employeeId: 'emp-amina',
        zoneId: 'zone-embouteillage',
        employeeDepartmentId: 'dept-maintenance',
        zoneDepartmentId: 'dept-production',
        isCrossDepartment: true,
        acknowledgedAt: daysAgo(1),
      },
      {
        id: 'ack-3',
        employeeId: 'emp-mehdi',
        zoneId: 'zone-chargement',
        employeeDepartmentId: 'dept-logistique',
        zoneDepartmentId: 'dept-logistique',
        isCrossDepartment: false,
        acknowledgedAt: hoursAgo(14),
      },
    ],

    reports: [
      {
        id: 'rep-1',
        reference: 'SIG-2026-014',
        type: 'danger',
        title: 'Câble d’alimentation endommagé près du convoyeur B',
        description:
          'Gaine isolante entaillée sur environ 4 cm au niveau du passage de roue du chariot de maintenance.',
        departmentId: 'dept-production',
        zoneId: 'zone-embouteillage',
        severity: 'critique',
        status: 'en_cours',
        reporterId: 'emp-karim',
        reporterName: 'Karim Benali',
        createdAt: daysAgo(3),
        updatedAt: daysAgo(2),
        hseFeedback:
          'Zone balisée immédiatement. Intervention électrique programmée pour remplacement complet du câble.',
        pointsAwarded: false,
      },
      {
        id: 'rep-2',
        reference: 'SIG-2026-013',
        type: 'presque_accident',
        title: 'Palette mal filmée instable en allée 4',
        description:
          'Lors du passage en allée 4, deux cartons supérieurs ont glissé sans blesser personne. Filmage insuffisant détecté.',
        departmentId: 'dept-logistique',
        zoneId: 'zone-stockage',
        severity: 'elevee',
        status: 'resolu',
        reporterId: 'emp-mehdi',
        reporterName: 'Mehdi Kettani',
        createdAt: daysAgo(7),
        updatedAt: daysAgo(4),
        hseFeedback:
          'Excellente remontée. Palette re-filmée et rappel de la consigne de double banderolage effectué en briefing matin.',
        pointsAwarded: true,
        validatedBy: 'Nadia El Mansouri',
        validatedAt: daysAgo(4),
      },
      {
        id: 'rep-3',
        reference: 'SIG-2026-012',
        type: 'amelioration',
        title: 'Ajout d’un miroir convexe à la sortie de l’atelier maintenance',
        description:
          'La visibilité est réduite à l’intersection entre l’atelier maintenance et l’allée principale des chariots.',
        departmentId: 'dept-maintenance',
        zoneId: 'zone-maintenance',
        severity: 'moyenne',
        status: 'resolu',
        reporterId: 'emp-amina',
        reporterName: 'Amina Ziani',
        createdAt: daysAgo(11),
        updatedAt: daysAgo(6),
        hseFeedback:
          'Proposition approuvée ! Miroir grand angle installé et marquage au sol renforcé.',
        pointsAwarded: true,
        validatedBy: 'Nadia El Mansouri',
        validatedAt: daysAgo(6),
      },
      {
        id: 'rep-4',
        reference: 'SIG-2026-011',
        type: 'anomalie',
        title: 'Éclairage faible devant le rince-œil de la zone nettoyage',
        description:
          'Un néon clignote et réduit la visibilité du panneau de signalisation du rince-œil.',
        departmentId: 'dept-production',
        zoneId: 'zone-nettoyage',
        severity: 'moyenne',
        status: 'nouveau',
        reporterId: 'emp-sara',
        reporterName: 'Sara Ouazzani',
        createdAt: daysAgo(1),
        updatedAt: daysAgo(1),
        pointsAwarded: false,
      },
    ],

    correctiveActions: [
      {
        id: 'act-1',
        reportId: 'rep-1',
        title: 'Remplacement du câble et pose d’un passe-câble renforcé',
        description:
          'Consigner la ligne B, remplacer le câble abîmé et installer une goulotte de protection anti-écrasement.',
        assigneeName: 'Rachid Berrada',
        departmentId: 'dept-maintenance',
        dueDate: daysFromNow(2),
        status: 'en_cours',
        createdAt: daysAgo(2),
      },
      {
        id: 'act-2',
        reportId: 'rep-2',
        title: 'Re-filmage palette et briefing équipe logistique',
        description: 'Vérifier les 12 palettes du lot et rappeler le standard de filmage 4 tours.',
        assigneeName: 'Salma Idrissi',
        departmentId: 'dept-logistique',
        dueDate: daysAgo(3),
        status: 'terminee',
        createdAt: daysAgo(6),
        completedAt: daysAgo(4),
      },
      {
        id: 'act-3',
        reportId: 'rep-3',
        title: 'Pose d’un miroir hémisphérique sortie atelier',
        description: 'Fixer un miroir de sécurité 60 cm à 2,40 m de hauteur face au couloir logistique.',
        assigneeName: 'Amina Ziani',
        departmentId: 'dept-maintenance',
        dueDate: daysAgo(5),
        status: 'terminee',
        createdAt: daysAgo(9),
        completedAt: daysAgo(6),
      },
    ],

    learningModules: [
      {
        id: 'mod-sols-glissants',
        title: 'Simulation : Fuite d’eau près d’une machine',
        topic: 'Sols glissants & prévention des chutes',
        category: 'sols_glissants',
        kind: 'simulation',
        durationMinutes: 4,
        pointsReward: 15,
        summary:
          'Apprenez à réagir efficacement face à un risque de glissade à proximité d’un équipement en fonctionnement.',
        keyTakeaways: [
          'Toujours sécuriser et baliser la zone avant toute autre démarche.',
          'Évaluer le risque électrique si l’eau approche d’un coffret ou câble.',
          'Alerter la maintenance et tracer l’incident dans Safema.',
        ],
        imageUrl: '/assets/zones/zone-production.jpg',
        quiz: {
          id: 'quiz-sols',
          questions: [
            {
              id: 'q-sols-1',
              prompt:
                "Vous remarquez une fuite d'eau à proximité d'une machine. Quelle est la première action à effectuer ?",
              options: [
                'Continuer à travailler et attendre la fin du poste pour le signaler',
                'Baliser immédiatement la zone pour éviter qu’un collègue ne glisse et vérifier l’absence de risque électrique',
                'Éponger rapidement sans prévenir personne',
              ],
              correctIndex: 1,
              explanation:
                'La priorité absolue est de protéger les personnes en balisant la zone humide et en vérifiant qu’aucun câble sous tension n’est au contact de l’eau, puis d’alerter et signaler.',
            },
            {
              id: 'q-sols-2',
              prompt:
                'Quel EPI réduit directement le risque de chute sur sol humide en zone de production ?',
              options: [
                'Des chaussures de sécurité antidérapantes (norme SRC / S3)',
                'Des gants de manutention',
                'Un gilet haute visibilité',
              ],
              correctIndex: 0,
              explanation:
                'Les chaussures de sécurité à semelle antidérapante certifiée SRC offrent une adhérence optimale sur sols humides ou gras.',
            },
          ],
        },
      },
      {
        id: 'mod-epi',
        title: 'Maîtriser le port des EPI obligatoires',
        topic: 'Équipements de Protection Individuelle',
        category: 'epi',
        kind: 'module',
        durationMinutes: 5,
        pointsReward: 20,
        summary:
          'Comprendre le rôle de chaque EPI, comment vérifier leur conformité et quand les remplacer.',
        keyTakeaways: [
          'Un EPI endommagé doit être remplacé immédiatement avant la prise de poste.',
          'Chaque zone dispose de ses EPI spécifiques affichés sur sa fiche QR.',
          'Les protections auditives perdent leur efficacité si elles sont mal positionnées.',
        ],
        imageUrl: '/assets/hero/hero-safety.jpg',
        quiz: {
          id: 'quiz-epi',
          questions: [
            {
              id: 'q-epi-1',
              prompt: 'Que faire si vos lunettes de protection présentent une fissure sur l’écran ?',
              options: [
                'Les utiliser uniquement pour les tâches courtes',
                'Les remplacer immédiatement avant d’entrer en zone à risque',
                'Mettre du ruban adhésif transparent sur la fissure',
              ],
              correctIndex: 1,
              explanation:
                'Un EPI fissuré ou dégradé n’assure plus la protection mécanique certifiée et doit être remplacé sans délai.',
            },
          ],
        },
      },
      {
        id: 'mod-electrique',
        title: 'Prévention des risques électriques',
        topic: 'Risques électriques & consignation',
        category: 'electrique',
        kind: 'module',
        durationMinutes: 6,
        pointsReward: 20,
        summary:
          'Identifier les anomalies électriques simples et comprendre les règles d’accès aux locaux TGBT.',
        keyTakeaways: [
          'Seul le personnel habilité peut ouvrir une armoire électrique.',
          'Ne jamais toucher une victime encore en contact avec un conducteur sous tension.',
          'Signaler immédiatement toute gaine abîmée ou prise descellée.',
        ],
        imageUrl: '/assets/zones/zone-production.jpg',
        quiz: {
          id: 'quiz-elec',
          questions: [
            {
              id: 'q-elec-1',
              prompt:
                'Une armoire électrique est entrouverte dans un couloir. Vous n’êtes pas habilité électrique. Que faites-vous ?',
              options: [
                'Je referme l’armoire en appuyant fort sur le loquet',
                'Je garde une distance de sécurité, j’empêche l’accès et je signale immédiatement l’anomalie à la maintenance/HSE',
                'J’essaie de voir à l’intérieur si un voyant clignote',
              ],
              correctIndex: 1,
              explanation:
                'Sans habilitation, il est interdit d’intervenir sur une armoire électrique ouverte. Sécuriser le périmètre et prévenir le service compétent protège tout le monde.',
            },
          ],
        },
      },
      {
        id: 'mod-chimique',
        title: 'Manipulation sûre des produits chimiques',
        topic: 'Risques chimiques & FDS',
        category: 'chimique',
        kind: 'module',
        durationMinutes: 6,
        pointsReward: 20,
        summary:
          'Lire les pictogrammes SGH/CLP, respecter le stockage et réagir en cas de projection.',
        keyTakeaways: [
          'Toujours conserver les produits dans leur contenant d’origine étiqueté.',
          'Connaître l’emplacement du rince-œil le plus proche.',
          'Porter gants chimiques et lunettes-masque lors des transvasements.',
        ],
        imageUrl: '/assets/zones/zone-production.jpg',
        quiz: {
          id: 'quiz-chim',
          questions: [
            {
              id: 'q-chim-1',
              prompt: 'En cas de projection de produit détergent dans les yeux, combien de temps faut-il rincer ?',
              options: [
                '30 secondes avec un mouchoir humide',
                'Au moins 15 minutes sous le rince-œil en maintenant les paupières ouvertes',
                '2 minutes puis attendre la fin de la douleur',
              ],
              correctIndex: 1,
              explanation:
                'Un rinçage abondant et continu d’au moins 15 minutes est indispensable pour diluer et éliminer le produit chimique avant prise en charge médicale.',
            },
          ],
        },
      },
      {
        id: 'mod-machines',
        title: 'Utilisation sûre des machines & convoyeurs',
        topic: 'Sécurité machines',
        category: 'machines',
        kind: 'module',
        durationMinutes: 5,
        pointsReward: 20,
        summary:
          'Bonnes pratiques autour des organes mobiles, capteurs de sécurité et arrêts d’urgence.',
        keyTakeaways: [
          'Ne jamais shunter un capteur de porte ou une barrière immatérielle.',
          'Attendre l’arrêt complet avant toute opération de débourrage.',
          'Respecter la procédure de consignation LOTO.',
        ],
        imageUrl: '/assets/zones/zone-production.jpg',
        quiz: {
          id: 'quiz-mach',
          questions: [
            {
              id: 'q-mach-1',
              prompt: 'Un carton bloque un convoyeur. Quelle est la bonne pratique ?',
              options: [
                'Tirer le carton rapidement pendant que le tapis tourne encore',
                'Arrêter le convoyeur, sécuriser la commande et dégager l’obstacle en toute sécurité',
                'Pousser avec un bâton sans arrêter la ligne',
              ],
              correctIndex: 1,
              explanation:
                'Intervenir sur une machine en mouvement expose à un risque grave d’entraînement ou d’écrasement. L’arrêt complet et sécurisé est impératif.',
            },
          ],
        },
      },
      {
        id: 'mod-incendie',
        title: 'Simulation : Départ de feu & évacuation',
        topic: 'Prévention incendie',
        category: 'incendie',
        kind: 'simulation',
        durationMinutes: 5,
        pointsReward: 15,
        summary:
          'Choisir le bon moyen d’extinction et appliquer les réflexes d’évacuation sans panique.',
        keyTakeaways: [
          'Alerter avant d’agir si le feu prend de l’ampleur.',
          'Utiliser un extincteur CO2 sur un feu d’origine électrique.',
          'Ne jamais utiliser l’ascenseur lors d’une alarme incendie.',
        ],
        imageUrl: '/assets/zones/zone-logistics.jpg',
        quiz: {
          id: 'quiz-inc',
          questions: [
            {
              id: 'q-inc-1',
              prompt: 'Un début de fumée apparaît sur un coffret électrique. Quel extincteur utilisez-vous ?',
              options: [
                'Un extincteur à eau pulvérisée sans additif',
                'Un extincteur au dioxyde de carbone (CO2)',
                'Un seau d’eau du poste de nettoyage',
              ],
              correctIndex: 1,
              explanation:
                'Le CO2 est non conducteur et n’endommage pas les installations électriques tout en étouffant le départ de feu.',
            },
          ],
        },
      },
      {
        id: 'mod-manutention',
        title: 'Gestes et postures en manutention manuelle',
        topic: 'Manutention & ergonomie',
        category: 'manutention',
        kind: 'module',
        durationMinutes: 4,
        pointsReward: 20,
        summary:
          'Protéger votre dos grâce aux appuis stables, au rapprochement de la charge et aux aides mécaniques.',
        keyTakeaways: [
          'Plier les jambes et garder le dos droit lors du soulèvement.',
          'Éviter toute torsion du buste avec une charge en main.',
          'Privilégier le transpalette dès que la charge dépasse 20 kg.',
        ],
        imageUrl: '/assets/zones/zone-logistics.jpg',
        quiz: {
          id: 'quiz-manut',
          questions: [
            {
              id: 'q-manut-1',
              prompt: 'Pour soulever une caisse de 18 kg posée au sol, quelle posture adoptez-vous ?',
              options: [
                'Jambes tendues et dos courbé pour aller plus vite',
                'Pieds encadrant la charge, genoux fléchis, dos droit et charge collée au corps',
                'En pivotant le buste pendant la montée',
              ],
              correctIndex: 1,
              explanation:
                'Garder la charge proche du centre de gravité et pousser avec les cuisses réduit considérablement la pression sur les disques lombaires.',
            },
          ],
        },
      },
      {
        id: 'mod-organisation',
        title: 'Organisation 5S du poste de travail',
        topic: 'Organisation & propreté',
        category: 'organisation',
        kind: 'module',
        durationMinutes: 4,
        pointsReward: 20,
        summary:
          'Un poste rangé et des allées dégagées préviennent la majorité des chutes et heurts du quotidien.',
        keyTakeaways: [
          'Ne rien laisser dépasser dans les voies de circulation.',
          'Maintenir un accès permanent aux extincteurs et coffrets d’urgence.',
          'Ranger chaque outil à sa place après utilisation.',
        ],
        imageUrl: '/assets/zones/zone-logistics.jpg',
        quiz: {
          id: 'quiz-org',
          questions: [
            {
              id: 'q-org-1',
              prompt: 'Pourquoi est-il interdit de poser temporairement une palette devant un extincteur ?',
              options: [
                'Uniquement pour des raisons esthétiques lors des audits',
                'Parce que chaque seconde compte en cas de départ de feu et l’accès doit rester immédiat',
                'Parce que la palette risque d’être abîmée',
              ],
              correctIndex: 1,
              explanation:
                'L’accessibilité permanente des moyens de secours (extincteurs, RIA, issues) est vitale pour maîtriser un incident dès les premières secondes.',
            },
          ],
        },
      },
    ],

    learningProgress: [
      {
        employeeId: 'emp-karim',
        moduleId: 'mod-epi',
        completed: true,
        score: 1,
        totalQuestions: 1,
        completedAt: daysAgo(12),
      },
      {
        employeeId: 'emp-karim',
        moduleId: 'mod-machines',
        completed: true,
        score: 1,
        totalQuestions: 1,
        completedAt: daysAgo(6),
      },
    ],

    challenges: [
      {
        id: 'chal-1',
        title: 'Défi de la semaine : Zéro angle mort',
        description:
          'Complétez la simulation "Fuite d’eau" et scannez au moins un QR code de zone cette semaine.',
        pointsReward: 25,
        targetCount: 2,
        currentCount: 1,
        endDate: daysFromNow(4),
        badgeId: 'badge-engaged',
      },
      {
        id: 'chal-2',
        title: 'Vigilance partagée : 100 % EPI conformes',
        description:
          'Signalez toute anomalie d’équipement ou proposez une amélioration ergonomique.',
        pointsReward: 30,
        targetCount: 1,
        currentCount: 0,
        endDate: daysFromNow(10),
        badgeId: 'badge-champion',
      },
    ],

    pointTransactions: [
      {
        id: 'pt-1',
        employeeId: 'emp-karim',
        amount: 20,
        reason: 'Module complété : Maîtriser le port des EPI obligatoires',
        sourceType: 'learning',
        sourceId: 'mod-epi',
        createdAt: daysAgo(12),
      },
      {
        id: 'pt-2',
        employeeId: 'emp-karim',
        amount: 20,
        reason: 'Module complété : Utilisation sûre des machines & convoyeurs',
        sourceType: 'learning',
        sourceId: 'mod-machines',
        createdAt: daysAgo(6),
      },
      {
        id: 'pt-3',
        employeeId: 'emp-mehdi',
        amount: 30,
        reason: 'Signalement validé : Palette mal filmée instable en allée 4',
        sourceType: 'report',
        sourceId: 'rep-2',
        createdAt: daysAgo(4),
      },
      {
        id: 'pt-4',
        employeeId: 'emp-amina',
        amount: 50,
        reason: 'Amélioration approuvée : Miroir convexe sortie atelier maintenance',
        sourceType: 'improvement',
        sourceId: 'rep-3',
        createdAt: daysAgo(6),
      },
    ],

    badges: [
      {
        id: 'badge-first-report',
        name: 'Premier signalement',
        description: 'A soumis son premier signalement de prévention sur Safema.',
        iconName: 'Flag',
        color: '#087E8B',
        criteria: '1 signalement soumis',
      },
      {
        id: 'badge-champion',
        name: 'Champion de la prévention',
        description: 'A contribué activement à l’élimination de risques sur le terrain.',
        iconName: 'Award',
        color: '#F59E0B',
        criteria: '200 points sécurité atteints',
      },
      {
        id: 'badge-expert',
        name: 'Expert sécurité',
        description: 'A validé au moins 4 modules de formation interactive.',
        iconName: 'GraduationCap',
        color: '#102B46',
        criteria: '4 modules terminés',
      },
      {
        id: 'badge-engaged',
        name: 'Collaborateur engagé',
        description: 'Participe régulièrement aux défis hebdomadaires et consignes QR.',
        iconName: 'ShieldCheck',
        color: '#21C4C3',
        criteria: 'Participation active',
      },
      {
        id: 'badge-ambassador',
        name: 'Ambassadeur Safema',
        description: 'Modèle d’exemplarité et de partage de la culture sécurité.',
        iconName: 'Sparkles',
        color: '#16A34A',
        criteria: '300 points sécurité atteints',
      },
    ],

    campaigns: [
      {
        id: 'camp-1',
        title: 'Semaine de prévention des chutes',
        description:
          'Vigilance accrue sur les sols humides, les câbles au sol et le respect des allées piétonnes dans toutes les zones de production.',
        topic: 'Prévention des glissades & chutes',
        targetDepartmentId: 'all',
        startDate: daysAgo(3),
        endDate: daysFromNow(11),
        imageUrl: '/assets/zones/zone-production.jpg',
        linkedModuleId: 'mod-sols-glissants',
        isActive: true,
      },
      {
        id: 'camp-2',
        title: 'Les EPI sauvent des vies',
        description:
          'Campagne de vérification systématique des lunettes, protections auditives et gants adaptés avant chaque prise de poste.',
        topic: 'Équipements de Protection Individuelle',
        targetDepartmentId: 'dept-production',
        startDate: daysAgo(10),
        endDate: daysFromNow(18),
        imageUrl: '/assets/hero/hero-safety.jpg',
        linkedModuleId: 'mod-epi',
        isActive: true,
      },
      {
        id: 'camp-3',
        title: 'Objectif vigilance collective',
        description:
          'Encourageons le dialogue sécurité entre départements lors de chaque intervention croisée via le scan QR.',
        topic: 'Culture sécurité partagée',
        targetDepartmentId: 'all',
        startDate: daysAgo(5),
        endDate: daysFromNow(25),
        imageUrl: '/assets/zones/zone-logistics.jpg',
        linkedModuleId: 'mod-organisation',
        isActive: true,
      },
      {
        id: 'camp-4',
        title: 'Chaque signalement compte',
        description:
          'Remonter un presque-accident ou une anomalie mineure permet d’agir avant qu’un accident ne survienne.',
        topic: 'Prévention proactive',
        targetDepartmentId: 'all',
        startDate: daysAgo(15),
        endDate: daysFromNow(30),
        imageUrl: '/assets/hero/hero-safety.jpg',
        linkedModuleId: 'mod-machines',
        isActive: true,
      },
    ],

    notifications: [
      {
        id: 'notif-1',
        targetRole: 'employee',
        targetEmployeeId: 'emp-karim',
        title: 'Nouvelle campagne : Semaine de prévention des chutes',
        message: 'Découvrez la simulation "Fuite d’eau près d’une machine" et gagnez +15 points.',
        type: 'info',
        linkTo: '/app/learning/mod-sols-glissants',
        isRead: false,
        createdAt: hoursAgo(4),
      },
      {
        id: 'notif-2',
        targetRole: 'employee',
        targetEmployeeId: 'emp-karim',
        title: 'Signalement SIG-2026-014 pris en charge',
        message: 'Le service HSE a assigné une action corrective pour le câble endommagé.',
        type: 'warning',
        linkTo: '/app/reports/rep-1',
        isRead: false,
        createdAt: daysAgo(2),
      },
      {
        id: 'notif-3',
        targetRole: 'hse',
        title: 'Signalement critique en cours : SIG-2026-014',
        message: 'Câble d’alimentation endommagé près du convoyeur B — échéance action dans 2 jours.',
        type: 'danger',
        linkTo: '/hse/reports/rep-1',
        isRead: false,
        createdAt: hoursAgo(6),
      },
      {
        id: 'notif-4',
        targetRole: 'hse',
        title: 'Nouveau signalement : SIG-2026-011',
        message: 'Sara Ouazzani a signalé un éclairage faible devant le rince-œil (Zone de nettoyage).',
        type: 'warning',
        linkTo: '/hse/reports/rep-4',
        isRead: false,
        createdAt: daysAgo(1),
      },
    ],

    dailyTips: [
      {
        id: 'tip-1',
        title: 'Réflexe zone humide',
        content:
          "Une flaque non signalée est la première cause de glissade en atelier. Balisez d'abord, prévenez ensuite.",
        category: 'Sols glissants',
      },
      {
        id: 'tip-2',
        title: 'Entrée en zone inconnue',
        content:
          'Avant d’intervenir dans un autre département, scannez le QR code d’entrée pour vérifier les EPI requis.',
        category: 'Vigilance croisée',
      },
    ],
  };
}
