import { test } from "node:test";
import assert from "node:assert/strict";
import {
  emptyLesson,
  examples,
  ready,
  restore,
  plainText,
  sections,
  options,
  groups,
} from "../src/lib/lesson.js";

const lesson = { ...emptyLesson(), ...examples[1] };
const promptFor = (overrides = {}) =>
  plainText(sections({ ...lesson, ...overrides }));

test("aula incompleta, campos em branco e duração inválida bloqueiam a exportação", () => {
  assert.equal(ready(emptyLesson()), false);
  for (const patch of [
    { topic: "  " },
    { goal: "\n" },
    { group: "" },
    { group: "Outro" },
    { minutes: 0 },
    { minutes: 1.2 },
    { minutes: 601 },
    { minutes: NaN },
  ]) {
    assert.equal(ready({ ...lesson, ...patch }), false);
  }
  assert.equal(ready({ ...lesson, minutes: 1 }), true);
  assert.equal(ready({ ...lesson, minutes: 600 }), true);
});

test("todos os exemplos estão completos e não deixam marcadores na saída", () => {
  for (const sample of examples) {
    const value = { ...emptyLesson(), ...sample };
    assert.ok(ready(value));
    assert.doesNotMatch(promptFor(value), /\[|undefined|null/);
    assert.ok(promptFor(value).includes(sample.goal));
  }
});

test("o texto acompanha edições e preserva acentos, quebras e conteúdo literal", () => {
  const topic = "Ação & hipótese <teste>";
  const result = promptFor({
    topic,
    minutes: 75,
    profile: "Grupo A\nGrupo B",
    language: "Espanhol",
    tone: "Formal",
    curriculum: "Ementa local",
  });
  for (const part of [
    topic,
    "75 minutos",
    "Grupo A\nGrupo B",
    "Espanhol",
    "Formal",
    "Ementa local",
  ])
    assert.ok(result.includes(part));
  assert.ok(!result.includes(lesson.topic));
});

test("a rubrica e os demais complementos são independentes", () => {
  for (const [id, , instruction] of options) {
    assert.ok(promptFor({ extras: [id] }).includes(instruction));
    assert.ok(!promptFor({ extras: [] }).includes(instruction));
  }
  assert.doesNotMatch(promptFor({ extras: [] }), /rubrica|inclua também/i);
});

test("as orientações curriculares respeitam o público", () => {
  assert.equal(groups.length, 19);
  assert.match(promptFor({ group: "Pré-escola" }), /brincadeiras/);
  assert.match(promptFor(), /apenas códigos fornecidos/);
  assert.match(promptFor({ group: "EJA • Ensino Médio" }), /sem infantilizar/);
  for (const group of ["Graduação", "Pós-graduação"]) {
    assert.match(promptFor({ group }), /ementa/);
    assert.doesNotMatch(promptFor({ group }), /BNCC/);
  }
});

test("rascunhos válidos são restaurados e valores corrompidos são ignorados", () => {
  assert.deepEqual(restore(JSON.stringify(lesson)), lesson);
  for (const raw of [
    null,
    "{",
    "[]",
    "null",
    JSON.stringify({ ...lesson, extras: 123 }),
    JSON.stringify({ ...lesson, topic: 0 }),
  ]) {
    assert.deepEqual(restore(raw), emptyLesson());
  }
});

test("o docente escolhe o formato e os complementos entram só quando solicitados", () => {
  const basic = promptFor({ format: "  " });
  assert.match(basic, /Divida a aula em etapas/);
  assert.doesNotMatch(basic, /rubrica|inclua também/i);
  const custom = promptFor({ format: "Liste três perguntas para o debate." });
  assert.match(custom, /três perguntas para o debate/);
  assert.doesNotMatch(custom, /Divida a aula em etapas/);
});

test("um rascunho anterior ao guia conserva as escolhas do docente", () => {
  const legacy = { ...emptyLesson(), topic: "Retratos", extras: ["access"] };
  const { format, ...old } = legacy;
  assert.deepEqual(restore(JSON.stringify(old)), legacy);
});
