const ROADBOOK_DATA = {
  of: {
    nom: "ENEART",
    siret: "Non renseigné",
    adresse: "Non renseigné",
    telephone: "Non renseigné",
    email: "Non renseigné",
    site_web: "Non renseigné",
    responsable: "Non renseigné",
    referent_qualite: "Non renseigné",
    nda: "Non renseigné",
    effectif: "Non renseigné",
    ca: "Non renseigné",
    perimetre: "Non renseigné",
    sites: [],
    certifications: []
  },
  kpi: {
    stagiaires: "Non renseigné",
    heures: "Non renseigné",
    formations: "Non renseigné",
    taux_satisfaction: "Non renseigné",
    taux_completion: "Non renseigné",
    taux_emploi: "Non renseigné"
  },
  audit: {
    date: "Non renseigné",
    auditeur: "Non renseigné",
    type: "Non renseigné",
    resultat_global: "Non renseigné",
    observations: []
  },
  meta: {
    date_generation: new Date().toLocaleDateString('fr-FR'),
    version: "1.0",
    referentiel: "RNQ 2021",
    auditeur_argalis: "Non renseigné",
    date_audit_prevu: "Non renseigné"
  },
  criteres: [
    {
      id: "c1",
      titre: "Critère 1",
      resume: "Les conditions d'information du public sur les prestations proposées, les délais pour y accéder et les résultats obtenus.",
      avancement: 0,
      indicateurs: [
        {
          id: "i1_1", numero: "1.1",
          titre: "Information du public sur les prestations",
          statut: "a_preparer",
          objectif: "L'organisme informe le public sur les prestations proposées, les délais pour y accéder et les résultats obtenus.",
          exigences: [
            "Informations accessibles et à jour",
            "Délais d'accès communiqués",
            "Résultats obtenus publiés"
          ],
          preuves_attendues: [
            "Site web / plaquette commerciale",
            "Catalogue de formations",
            "Indicateurs de résultats publiés"
          ],
          preuves_fournies: [],
          procedures: "À compléter",
          actions: ["Mettre à jour le site web", "Publier les indicateurs de résultats"],
          notes: "",
          references: ["RNQ 2021 – Indicateur 1"],
          pieces_jointes: []
        },
        {
          id: "i1_2", numero: "1.2",
          titre: "Information sur les délais d'accès",
          statut: "a_preparer",
          objectif: "L'organisme communique des délais d'accès réalistes et vérifiables.",
          exigences: ["Délais affichés sur supports de communication", "Délais cohérents avec la réalité"],
          preuves_attendues: ["Supports de communication", "Exemples de délais communiqués"],
          preuves_fournies: [],
          procedures: "À compléter",
          actions: ["Documenter les délais moyens d'accès"],
          notes: "",
          references: ["RNQ 2021 – Indicateur 2"],
          pieces_jointes: []
        }
      ]
    },
    {
      id: "c2",
      titre: "Critère 2",
      resume: "L'identification précise des objectifs des prestations proposées et l'adaptation de ces prestations aux publics bénéficiaires.",
      avancement: 0,
      indicateurs: [
        {
          id: "i2_1", numero: "2.1",
          titre: "Identification des objectifs de la prestation",
          statut: "a_preparer",
          objectif: "Les objectifs de la prestation sont clairement identifiés et formalisés.",
          exigences: ["Objectifs pédagogiques définis", "Objectifs mesurables et évaluables"],
          preuves_attendues: ["Programme de formation", "Fiche descriptive de la formation"],
          preuves_fournies: [],
          procedures: "À compléter",
          actions: ["Rédiger les objectifs pédagogiques pour chaque formation"],
          notes: "",
          references: ["RNQ 2021 – Indicateur 3"],
          pieces_jointes: []
        },
        {
          id: "i2_2", numero: "2.2",
          titre: "Adaptation aux publics bénéficiaires",
          statut: "a_preparer",
          objectif: "Les prestations sont adaptées aux publics bénéficiaires identifiés.",
          exigences: ["Positionnement des apprenants réalisé", "Adaptation pédagogique documentée"],
          preuves_attendues: ["Outil de positionnement", "Exemples d'adaptations réalisées"],
          preuves_fournies: [],
          procedures: "À compléter",
          actions: ["Mettre en place un outil de positionnement"],
          notes: "",
          references: ["RNQ 2021 – Indicateur 4"],
          pieces_jointes: []
        }
      ]
    },
    {
      id: "c3",
      titre: "Critère 3",
      resume: "L'adaptation aux publics bénéficiaires des prestations et des modalités d'accueil, d'accompagnement, de suivi et d'évaluation.",
      avancement: 0,
      indicateurs: [
        {
          id: "i3_1", numero: "3.1",
          titre: "Modalités d'accueil et d'accompagnement",
          statut: "a_preparer",
          objectif: "Les modalités d'accueil et d'accompagnement sont définies et adaptées.",
          exigences: ["Procédure d'accueil formalisée", "Accompagnement individualisé prévu"],
          preuves_attendues: ["Livret d'accueil", "Procédure d'accompagnement"],
          preuves_fournies: [],
          procedures: "À compléter",
          actions: ["Créer un livret d'accueil stagiaire"],
          notes: "",
          references: ["RNQ 2021 – Indicateur 9"],
          pieces_jointes: []
        }
      ]
    },
    {
      id: "c4",
      titre: "Critère 4",
      resume: "L'adéquation des moyens pédagogiques, techniques et d'encadrement aux prestations mises en œuvre.",
      avancement: 0,
      indicateurs: [
        {
          id: "i4_1", numero: "4.1",
          titre: "Moyens pédagogiques et techniques",
          statut: "a_preparer",
          objectif: "Les moyens pédagogiques et techniques sont adaptés aux formations dispensées.",
          exigences: ["Ressources pédagogiques disponibles", "Équipements techniques fonctionnels"],
          preuves_attendues: ["Inventaire des ressources", "Photos/descriptif des locaux"],
          preuves_fournies: [],
          procedures: "À compléter",
          actions: ["Réaliser un inventaire des moyens pédagogiques"],
          notes: "",
          references: ["RNQ 2021 – Indicateur 13"],
          pieces_jointes: []
        }
      ]
    },
    {
      id: "c5",
      titre: "Critère 5",
      resume: "La qualification et le développement des connaissances et compétences des personnels chargés de mettre en œuvre les prestations.",
      avancement: 0,
      indicateurs: [
        {
          id: "i5_1", numero: "5.1",
          titre: "Qualification des formateurs",
          statut: "a_preparer",
          objectif: "Les formateurs disposent des qualifications requises pour les formations dispensées.",
          exigences: ["CV et diplômes des formateurs", "Expérience professionnelle vérifiable"],
          preuves_attendues: ["CV des formateurs", "Diplômes et certifications"],
          preuves_fournies: [],
          procedures: "À compléter",
          actions: ["Collecter les CV et diplômes de tous les formateurs"],
          notes: "",
          references: ["RNQ 2021 – Indicateur 17"],
          pieces_jointes: []
        }
      ]
    },
    {
      id: "c6",
      titre: "Critère 6",
      resume: "L'inscription et l'investissement du prestataire dans son environnement professionnel.",
      avancement: 0,
      indicateurs: [
        {
          id: "i6_1", numero: "6.1",
          titre: "Inscription dans l'environnement professionnel",
          statut: "a_preparer",
          objectif: "L'organisme est inscrit et actif dans son environnement professionnel.",
          exigences: ["Partenariats documentés", "Veille sectorielle réalisée"],
          preuves_attendues: ["Conventions de partenariat", "Compte-rendus de veille"],
          preuves_fournies: [],
          procedures: "À compléter",
          actions: ["Formaliser les partenariats existants"],
          notes: "",
          references: ["RNQ 2021 – Indicateur 21"],
          pieces_jointes: []
        }
      ]
    },
    {
      id: "c7",
      titre: "Critère 7",
      resume: "Le recueil et la prise en compte des appréciations et des réclamations des parties prenantes.",
      avancement: 0,
      indicateurs: [
        {
          id: "i7_1", numero: "7.1",
          titre: "Recueil des appréciations",
          statut: "a_preparer",
          objectif: "L'organisme recueille et analyse les appréciations des parties prenantes.",
          exigences: ["Enquêtes de satisfaction réalisées", "Résultats analysés et exploités"],
          preuves_attendues: ["Questionnaires de satisfaction", "Tableaux de bord des résultats"],
          preuves_fournies: [],
          procedures: "À compléter",
          actions: ["Mettre en place un système de recueil des appréciations"],
          notes: "",
          references: ["RNQ 2021 – Indicateur 27"],
          pieces_jointes: []
        }
      ]
    }
  ]
};
