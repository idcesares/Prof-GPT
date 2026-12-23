export const levels = {
  "Educação Infantil": ["Creche", "Pré-escola"],
  "Ensino Fundamental": Array.from(
    { length: 9 },
    (_, i) => `${i + 1}º ano do Fundamental`,
  ),
  "Ensino Médio": [
    "1ª série do Médio",
    "2ª série do Médio",
    "3ª série do Médio",
  ],
  "Educação de Jovens e Adultos": [
    "EJA • Anos iniciais",
    "EJA • Anos finais",
    "EJA • Ensino Médio",
  ],
  "Ensino Superior": ["Graduação", "Pós-graduação"],
};
export const groups = Object.values(levels).flat();

export const options = [
  [
    "rubric",
    "Rubrica de avaliação",
    "Crie uma rubrica com quatro níveis e evidências observáveis para cada nível.",
  ],
  [
    "access",
    "Acessibilidade e inclusão",
    "Ofereça alternativas de participação e registro para diferentes ritmos e necessidades de acesso.",
  ],
  [
    "questions",
    "Dúvidas frequentes",
    "Antecipe duas dificuldades e proponha uma pergunta de mediação para cada uma.",
  ],
  [
    "extension",
    "Continuação da aula",
    "Sugira um desafio curto que retome a aprendizagem no próximo encontro.",
  ],
];

export function emptyLesson() {
  return {
    topic: "",
    group: "",
    minutes: 50,
    goal: "",
    subject: "",
    content: "",
    profile: "",
    resources: "",
    curriculum: "",
    language: "Português do Brasil",
    tone: "Claro e acolhedor",
    extras: ["rubric", "access"],
  };
}

/** @typedef {ReturnType<typeof emptyLesson>} Lesson */

export const examples = [
  {
    topic: "Onde se esconde o som?",
    group: "Pré-escola",
    minutes: 30,
    subject: "Música",
    goal: "Explorar sons de objetos e perceber diferenças de intensidade.",
    resources: "Papel, caixas de papelão e colheres de madeira.",
  },
  {
    topic: "Para onde vai a água da chuva?",
    group: "5º ano do Fundamental",
    subject: "Ciências",
    goal: "Comparar a infiltração da água em superfícies diferentes e explicar o que acontece no pátio da escola.",
    resources: "Pátio, terra, água, copos e caderno. Sem internet.",
  },
  {
    topic: "Uma foto, duas histórias",
    group: "2ª série do Médio",
    subject: "Arte",
    goal: "Produzir dois enquadramentos de uma mesma cena e justificar como cada recorte muda a leitura da imagem.",
    resources: "Câmeras compartilhadas. Fotografar apenas objetos.",
  },
  {
    topic: "O que custa comprar a prazo?",
    group: "EJA • Ensino Médio",
    subject: "Matemática",
    goal: "Comparar o custo total de duas propostas de parcelamento e justificar uma escolha.",
    resources: "Folhetos de lojas e calculadora. Usar valores fictícios.",
  },
  {
    topic: "Como avaliar uma resposta de IA?",
    group: "Graduação",
    subject: "Tecnologias educacionais",
    minutes: 90,
    goal: "Confrontar afirmações geradas por IA com fontes primárias e documentar como se chegou a uma conclusão.",
    resources: "Duas respostas impressas e os textos de referência.",
  },
];

/** @param {Lesson} lesson */
export function validDuration(lesson) {
  return (
    Number.isInteger(lesson.minutes) &&
    lesson.minutes >= 1 &&
    lesson.minutes <= 600
  );
}

/** @param {Lesson} lesson */
export function ready(lesson) {
  return Boolean(
    lesson.topic.trim() &&
    groups.includes(lesson.group) &&
    validDuration(lesson) &&
    lesson.goal.trim(),
  );
}

/** @param {string} group */
function curriculumGuide(group) {
  if (levels["Ensino Superior"].includes(group))
    return "Se houver ementa, relacione a atividade a ela. Caso contrário, indique o que conferir no plano de ensino.";
  if (levels["Educação Infantil"].includes(group))
    return "Priorize brincadeiras e interações. Relacione a proposta aos campos de experiências da BNCC e documente a aprendizagem por observação.";
  if (levels["Educação de Jovens e Adultos"].includes(group))
    return "Considere as experiências de jovens e adultos, sem infantilizar. Indique o que conferir no currículo local da EJA.";
  return "Sugira uma conexão com a BNCC para conferência docente. Use apenas códigos fornecidos pelo professor.";
}

/** @param {Lesson} lesson */
export function sections(lesson) {
  const {
    topic,
    group,
    minutes,
    goal,
    subject,
    content,
    profile,
    resources,
    curriculum,
    language,
    tone,
    extras,
  } = lesson;
  const details = [
    ["Componente", subject],
    ["Conteúdos", content],
    ["Perfil da turma", profile],
    ["Recursos e limites", resources],
    ["Referência curricular", curriculum],
  ]
    .filter(([, value]) => value.trim())
    .map(([key, value]) => key + " – " + value.trim());

  const additions = options
    .filter(([id]) => extras.includes(id))
    .map(([, , request]) => request);
  return [
    {
      title: "Proposta",
      lines: [
        `Elabore um plano de aula de ${validDuration(lesson) ? minutes + (minutes === 1 ? " minuto" : " minutos") : "[duração]"}.\nTurma – ${group || "[turma]"}\nTema – ${topic.trim() || "[tema da aula]"}`,
      ],
    },
    {
      title: "Objetivo de aprendizagem",
      lines: [goal.trim() || "[o que a turma vai aprender]"],
    },
    ...(details.length
      ? [{ title: "Contexto informado pelo docente", lines: details }]
      : []),
    {
      title: "Roteiro da aula",
      lines: [
        "Abra com uma pergunta que mobilize conhecimentos prévios. Proponha uma atividade em que a turma investigue ou crie algo e um fechamento que revele o que aprendeu.",
        "Distribua o tempo entre as etapas, respeitando a duração total. Indique materiais, ações da turma, mediação docente e o que observar para decidir se é preciso retomar o objetivo.",
      ],
    },
    ...(group
      ? [
          {
            title: "Referências curriculares",
            lines: [
              curriculumGuide(group),
              "Não invente códigos, fontes ou citações. Sinalize suposições.",
            ],
          },
        ]
      : []),
    ...(additions.length ? [{ title: "Inclua também", lines: additions }] : []),
    {
      title: "Apresentação",
      lines: [
        `Idioma – ${language.trim() || emptyLesson().language}\nTom – ${tone.trim() || emptyLesson().tone}`,
        "Use um título e seções breves. Termine com três perguntas para que eu possa revisar o plano com você.",
      ],
    },
  ];
}

/** @param {ReturnType<typeof sections>} blocks */
export function plainText(blocks) {
  return blocks
    .map(({ title, lines }) => title.toUpperCase() + "\n" + lines.join("\n"))
    .join("\n\n");
}

export const draftKey = "prof-gpt:lesson:1";

/** @param {string | null} raw */
export function restore(raw) {
  const base = emptyLesson();
  if (!raw) return base;
  try {
    const parsed = JSON.parse(raw);
    for (const [key, value] of Object.entries(base)) {
      if (typeof value === "string" && typeof parsed[key] !== "string")
        return base;
    }
    const extras = parsed.extras;
    if (
      !Array.isArray(extras) ||
      !extras.every((id) => options.some(([key]) => key === id))
    )
      return base;
    if (parsed.group && !groups.includes(parsed.group)) return base;
    if (parsed.minutes !== undefined && typeof parsed.minutes !== "number")
      return base;
    return { ...parsed, minutes: parsed.minutes };
  } catch {
    return base;
  }
}
