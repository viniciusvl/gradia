/**
 * Initial Academic Structure: Campuses, Centers, Courses and Curricula
 */
export const INITIAL_UNIVERSITY_DATA = [
  {
    id: "campus_1",
    name: "Campus I - João Pessoa",
    centers: [
      {
        id: "ci",
        name: "Centro de Informática (CI)",
        courses: [
          {
            id: "cc_ci",
            code: "CC_UFPB",
            name: "Ciência da Computação",
            description: "Bacharelado - Formação completa em Computação e Engenharia de Software",
            subjects: [
              { id: "P1_CALC1", name: "Cálculo Diferencial e Integral I", period: 1, credits: 4, workload: 60, prereqs: [], coreqs: [] },
              { id: "P1_VETOR", name: "Vetores e Geometria Analítica", period: 1, credits: 4, workload: 60, prereqs: [], coreqs: [] },
              { id: "P1_LP1", name: "Linguagem de Programação I", period: 1, credits: 4, workload: 60, prereqs: [], coreqs: [] },
              { id: "P1_IC", name: "Introdução à Computação", period: 1, credits: 4, workload: 60, prereqs: [], coreqs: [] },
              { id: "P1_METOD", name: "Metodologia Científica", period: 1, credits: 2, workload: 30, prereqs: [], coreqs: [] },

              { id: "P2_CALC2", name: "Cálculo Diferencial e Integral II", period: 2, credits: 4, workload: 60, prereqs: ["P1_CALC1"], coreqs: [] },
              { id: "P2_ALIN", name: "Álgebra Linear", period: 2, credits: 4, workload: 60, prereqs: ["P1_VETOR"], coreqs: [] },
              { id: "P2_LP2", name: "Linguagem de Programação II", period: 2, credits: 4, workload: 60, prereqs: ["P1_LP1"], coreqs: [] },
              { id: "P2_DISCR", name: "Matemática Discreta", period: 2, credits: 4, workload: 60, prereqs: ["P1_IC"], coreqs: [] },
              { id: "P2_IED", name: "Introdução à Estrutura de Dados", period: 2, credits: 4, workload: 60, prereqs: ["P1_LP1"], coreqs: [] },

              { id: "P3_ED", name: "Estruturas de Dados Avançadas", period: 3, credits: 4, workload: 60, prereqs: ["P2_IED"], coreqs: [] },
              { id: "P3_PROB", name: "Probabilidade e Estatística", period: 3, credits: 4, workload: 60, prereqs: ["P2_CALC2"], coreqs: [] },
              { id: "P3_OAC", name: "Org. e Arq. de Computadores", period: 3, credits: 4, workload: 60, prereqs: ["P2_DISCR"], coreqs: [] },
              { id: "P3_POO", name: "Programação Orientada a Objetos", period: 3, credits: 4, workload: 60, prereqs: ["P2_LP2"], coreqs: [] },

              { id: "P4_EDA", name: "Projeto e Análise de Algoritmos", period: 4, credits: 4, workload: 60, prereqs: ["P3_ED"], coreqs: [] },
              { id: "P4_SO", name: "Sistemas Operacionais", period: 4, credits: 4, workload: 60, prereqs: ["P3_OAC"], coreqs: [] },
              { id: "P4_BD", name: "Banco de Dados I", period: 4, credits: 4, workload: 60, prereqs: ["P3_ED"], coreqs: [] },
              { id: "P4_TEORI", name: "Teoria da Computação", period: 4, credits: 4, workload: 60, prereqs: ["P2_DISCR"], coreqs: [] },

              { id: "P5_REDES", name: "Redes de Computadores", period: 5, credits: 4, workload: 60, prereqs: ["P4_SO"], coreqs: [] },
              { id: "P5_ES", name: "Engenharia de Software", period: 5, credits: 4, workload: 60, prereqs: ["P3_POO"], coreqs: [] },
              { id: "P5_COMPIL", name: "Compiladores", period: 5, credits: 4, workload: 60, prereqs: ["P4_TEORI"], coreqs: [] },
              { id: "P5_IA", name: "Inteligência Artificial", period: 5, credits: 4, workload: 60, prereqs: ["P4_EDA", "P3_PROB"], coreqs: [] },

              { id: "P6_TCC1", name: "Trabalho de Conclusão de Curso I", period: 6, credits: 2, workload: 30, prereqs: ["P5_ES"], coreqs: [] },
              { id: "P6_SEG", name: "Segurança de Sistemas", period: 6, credits: 4, workload: 60, prereqs: ["P5_REDES"], coreqs: [] },
              { id: "P6_DISTRIB", name: "Sistemas Distribuídos", period: 6, credits: 4, workload: 60, prereqs: ["P5_REDES", "P4_SO"], coreqs: [] },

              { id: "P7_TCC2", name: "Trabalho de Conclusão de Curso II", period: 7, credits: 4, workload: 60, prereqs: ["P6_TCC1"], coreqs: [] }
            ]
          },
          {
            id: "ec_ci",
            code: "EC_UFPB",
            name: "Engenharia da Computação",
            description: "Bacharelado - Integração hardware e software de alta performance",
            subjects: [
              { id: "EC_CALC1", name: "Cálculo I", period: 1, credits: 4, workload: 60, prereqs: [], coreqs: [] },
              { id: "EC_PROG1", name: "Fundamentos de Programação", period: 1, credits: 4, workload: 60, prereqs: [], coreqs: [] },
              { id: "EC_FIS1", name: "Física Geral I", period: 1, credits: 4, workload: 60, prereqs: [], coreqs: [] },
              { id: "EC_CALC2", name: "Cálculo II", period: 2, credits: 4, workload: 60, prereqs: ["EC_CALC1"], coreqs: [] },
              { id: "EC_CIRCELET", name: "Circuitos Elétricos I", period: 2, credits: 4, workload: 60, prereqs: ["EC_FIS1"], coreqs: [] },
              { id: "EC_ED", name: "Estruturas de Dados", period: 2, credits: 4, workload: 60, prereqs: ["EC_PROG1"], coreqs: [] },
              { id: "EC_ELETRO", name: "Eletrônica Digital", period: 3, credits: 4, workload: 60, prereqs: ["EC_CIRCELET"], coreqs: [] },
              { id: "EC_SO", name: "Sistemas Operacionais", period: 3, credits: 4, workload: 60, prereqs: ["EC_ED"], coreqs: [] },
              { id: "EC_EMBARC", name: "Sistemas Embarcados", period: 4, credits: 4, workload: 60, prereqs: ["EC_ELETRO", "EC_SO"], coreqs: [] },
              { id: "EC_ROBOT", name: "Robótica Industrial", period: 4, credits: 4, workload: 60, prereqs: ["EC_EMBARC"], coreqs: [] }
            ]
          }
        ]
      },
      {
        id: "ct",
        name: "Centro de Tecnologia (CT)",
        courses: [
          {
            id: "em_ct",
            code: "EM_UFPB",
            name: "Engenharia Mecânica",
            description: "Bacharelado - Dinâmica de fluidos, térmica e manufatura",
            subjects: [
              { id: "EM_CALC1", name: "Cálculo I", period: 1, credits: 4, workload: 60, prereqs: [], coreqs: [] },
              { id: "EM_QUIM", name: "Química Geral", period: 1, credits: 4, workload: 60, prereqs: [], coreqs: [] },
              { id: "EM_DES", name: "Desenho Técnico", period: 1, credits: 4, workload: 60, prereqs: [], coreqs: [] },
              { id: "EM_CALC2", name: "Cálculo II", period: 2, credits: 4, workload: 60, prereqs: ["EM_CALC1"], coreqs: [] },
              { id: "EM_ESTAT", name: "Mecânica Estática", period: 2, credits: 4, workload: 60, prereqs: ["EM_CALC1"], coreqs: [] },
              { id: "EM_RESMAT", name: "Resistência dos Materiais", period: 3, credits: 4, workload: 60, prereqs: ["EM_ESTAT"], coreqs: [] },
              { id: "EM_TERMO", name: "Termodinâmica Aplicada", period: 3, credits: 4, workload: 60, prereqs: ["EM_CALC2"], coreqs: [] },
              { id: "EM_FLUIDOS", name: "Mecânica dos Fluidos", period: 4, credits: 4, workload: 60, prereqs: ["EM_TERMO"], coreqs: [] },
              { id: "EM_PROJ", name: "Projeto de Elementos de Máquinas", period: 4, credits: 4, workload: 60, prereqs: ["EM_RESMAT"], coreqs: [] }
            ]
          }
        ]
      },
      {
        id: "ccm",
        name: "Centro de Ciências Médicas (CCM)",
        courses: [
          {
            id: "med_ccm",
            code: "MED_UFPB",
            name: "Medicina",
            description: "Bacharelado - Ciências da Saúde e Formação Médica Geral",
            subjects: [
              { id: "MED_ANAT1", name: "Anatomia Humana I", period: 1, credits: 6, workload: 90, prereqs: [], coreqs: [] },
              { id: "MED_CITO", name: "Biologia Celular e Tecidual", period: 1, credits: 4, workload: 60, prereqs: [], coreqs: [] },
              { id: "MED_ANAT2", name: "Anatomia Humana II", period: 2, credits: 6, workload: 90, prereqs: ["MED_ANAT1"], coreqs: [] },
              { id: "MED_FISIO1", name: "Fisiologia Humana I", period: 2, credits: 4, workload: 60, prereqs: ["MED_CITO"], coreqs: [] },
              { id: "MED_FISIO2", name: "Fisiologia Humana II", period: 3, credits: 4, workload: 60, prereqs: ["MED_FISIO1"], coreqs: [] },
              { id: "MED_PATOL", name: "Patologia Geral", period: 3, credits: 4, workload: 60, prereqs: ["MED_ANAT2", "MED_FISIO1"], coreqs: [] },
              { id: "MED_FARMA", name: "Farmacologia Básica", period: 4, credits: 4, workload: 60, prereqs: ["MED_FISIO2"], coreqs: [] },
              { id: "MED_SEMIOL", name: "Semiologia Médica", period: 4, credits: 6, workload: 90, prereqs: ["MED_PATOL"], coreqs: [] },
              { id: "MED_CLIN", name: "Clínica Médica Integrada", period: 5, credits: 8, workload: 120, prereqs: ["MED_SEMIOL", "MED_FARMA"], coreqs: [] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "campus_4",
    name: "Campus IV - Litoral Norte (Rio Tinto / Mamanguape)",
    centers: [
      {
        id: "ccae",
        name: "Centro de Ciências Aplicadas e Educação (CCAE)",
        courses: [
          {
            id: "si_ccae",
            code: "SI_UFPB",
            name: "Sistemas de Informação",
            description: "Bacharelado - Gestão de Tecnologia e Desenvolvimento de Sistemas",
            subjects: [
              { id: "SI_INTRO", name: "Fundamentos de SI", period: 1, credits: 4, workload: 60, prereqs: [], coreqs: [] },
              { id: "SI_PROG1", name: "Algoritmos e Programação", period: 1, credits: 4, workload: 60, prereqs: [], coreqs: [] },
              { id: "SI_MAT", name: "Matemática Aplicada à TI", period: 1, credits: 4, workload: 60, prereqs: [], coreqs: [] },
              { id: "SI_PROG2", name: "Desenvolvimento Orientado a Objetos", period: 2, credits: 4, workload: 60, prereqs: ["SI_PROG1"], coreqs: [] },
              { id: "SI_BD", name: "Modelagem de Bancos de Dados", period: 2, credits: 4, workload: 60, prereqs: ["SI_INTRO"], coreqs: [] },
              { id: "SI_WEB", name: "Engenharia de Software Web", period: 3, credits: 4, workload: 60, prereqs: ["SI_PROG2", "SI_BD"], coreqs: [] },
              { id: "SI_GEST", name: "Gestão de Projetos de TI", period: 3, credits: 4, workload: 60, prereqs: ["SI_INTRO"], coreqs: [] },
              { id: "SI_TCC", name: "Projeto Final de Curso em SI", period: 4, credits: 6, workload: 90, prereqs: ["SI_WEB", "SI_GEST"], coreqs: [] }
            ]
          }
        ]
      }
    ]
  }
];

export const RBAC_ROLES = {
  aluno: {
    id: "aluno",
    badge: "Discente / Aluno",
    title: "Aluno de Graduação",
    userName: "Mikael (Aluno - Matrícula 2024001)",
    scopedCampusId: "campus_1",
    scopedCenterId: "ci",
    scopedCourseId: "cc_ci",
    isStudent: true,
    canCreateEntities: false,
    description: "Visão discente da matriz: acompanha histórico, marca disciplinas cursadas e visualiza progresso."
  },
  admin: {
    id: "admin",
    badge: "Admin Geral",
    title: "Administrador do Sistema",
    userName: "Prof. Dr. Administrador Geral",
    scopedCampusId: null,
    scopedCenterId: null,
    scopedCourseId: null,
    isStudent: false,
    canCreateEntities: true,
    description: "Acesso irrestrito a todos os Campi, Centros, Cursos e configurações globais."
  },
  reitor: {
    id: "reitor",
    badge: "Reitoria",
    title: "Reitor Universitário",
    userName: "Prof. Dr. Reitor (Campus I)",
    scopedCampusId: "campus_1",
    scopedCenterId: null,
    scopedCourseId: null,
    isStudent: false,
    canCreateEntities: false,
    description: "Gerencia todos os Centros e Cursos pertencentes ao Campus I."
  },
  diretor: {
    id: "diretor",
    badge: "Diretor de Centro",
    title: "Diretor de Centro (CI)",
    userName: "Prof. Dr. Diretor do Centro de Informática",
    scopedCampusId: "campus_1",
    scopedCenterId: "ci",
    scopedCourseId: null,
    isStudent: false,
    canCreateEntities: false,
    description: "Restrito ao Centro de Informática; gerencia e edita os cursos deste centro."
  },
  coordenador: {
    id: "coordenador",
    badge: "Coordenador",
    title: "Coordenador de Curso (CC)",
    userName: "Prof. Me. Coordenador de Ciência da Computação",
    scopedCampusId: "campus_1",
    scopedCenterId: "ci",
    scopedCourseId: "cc_ci",
    isStudent: false,
    canCreateEntities: false,
    description: "Acesso direto e restrito à matriz de Ciência da Computação."
  }
};
