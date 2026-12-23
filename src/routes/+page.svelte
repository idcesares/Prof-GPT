<script lang="ts">
  import { onMount, tick } from "svelte";
  import {
    BookOpen,
    CircleHelp,
    Moon,
    Sun,
    PenLine,
    RotateCcw,
    ChevronDown,
    Users,
    SlidersHorizontal,
    LockKeyhole,
    X,
    ArrowUpRight,
    ArrowDown,
    Clock3,
    ArrowRight,
  } from "@lucide/svelte";
  import Flight from "../lib/Flight.svelte";
  import Guide from "../lib/Guide.svelte";
  import Preview from "../lib/Preview.svelte";
  import {
    emptyLesson,
    defaultFormat,
    examples,
    rainLesson,
    levels,
    options,
    restore,
    draftKey,
    type Lesson,
  } from "../lib/lesson.js";
  import "./page.css";

  let lesson = $state<Lesson>(emptyLesson());
  let dark = $state(false);
  let hydrated = $state(false);
  let stored = $state(false);
  let panel = $state<"examples" | "help" | "reset">("examples");
  let dialog: HTMLDialogElement;
  let form: HTMLFormElement;
  let undo = $state<Lesson>();
  let changed = $derived(
    JSON.stringify(lesson) !== JSON.stringify(emptyLesson()),
  );

  onMount(() => {
    try {
      lesson = restore(sessionStorage.getItem(draftKey));
      dark = sessionStorage.getItem("prof-gpt:dark") === "yes";
    } catch {
      stored = false;
    }
    hydrated = true;
  });

  $effect(() => {
    if (!hydrated) return;
    try {
      if (changed) sessionStorage.setItem(draftKey, JSON.stringify(lesson));
      else sessionStorage.removeItem(draftKey);
      stored = true;
    } catch {
      stored = false;
    }
  });

  function theme() {
    dark = !dark;
    try {
      sessionStorage.setItem("prof-gpt:dark", dark ? "yes" : "no");
    } catch {
      /* Tema temporário */
    }
  }

  function openPanel(name: typeof panel) {
    panel = name;
    tick().then(() => dialog.showModal());
  }

  async function loadLesson(next: Lesson, keep = true) {
    undo = keep && changed ? $state.snapshot(lesson) : undefined;
    lesson = next;
    dialog.close();
    await tick();
    form.querySelectorAll("details").forEach((detail) => (detail.open = false));
    form
      .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
        "input,textarea",
      )
      .forEach((el) => el.setCustomValidity(""));
    form.querySelector("input")?.focus();
  }

  async function practice() {
    await loadLesson({ ...emptyLesson(), ...rainLesson });
    const resources = form.querySelector<HTMLTextAreaElement>("#resources");
    const context = resources?.closest("details");
    if (context) context.open = true;
    resources?.focus();
  }

  function validate() {
    for (const field of form.querySelectorAll<
      HTMLInputElement | HTMLTextAreaElement
    >("input[required], textarea[required]")) {
      field.setCustomValidity(field.value.trim() ? "" : "Preencha este campo.");
    }
    form.reportValidity();
  }
</script>

<svelte:head>
  <title>Prof. GPT · Guia de prompts para professores</title>
  <meta
    name="description"
    content="Aprenda a escrever um prompt para planejar aulas. Compare exemplos, defina o objetivo e escolha como receber a resposta."
  />
</svelte:head>

<div class={["app", { dark }]}>
  <header>
    <div class="wrap top">
      <div class="brand">
        <img src="/marca.svg" width="40" height="40" alt="" />Prof. GPT
      </div>
      <nav aria-label="Ferramentas">
        <button onclick={() => openPanel("examples")}
          ><BookOpen size={18} />Exemplos</button
        >
        <button
          class="help"
          aria-label="Como usar"
          onclick={() => openPanel("help")}
          ><CircleHelp size={18} /><span>Como usar</span></button
        >
        <button
          class="icon theme"
          aria-label={dark ? "Ativar tema claro" : "Ativar tema escuro"}
          onclick={theme}
        >
          {#if dark}<Sun size={19} />{:else}<Moon size={19} />{/if}
        </button>
      </nav>
    </div>
  </header>

  <main class="wrap">
    <div class="intro">
      <div>
        <h1>
          Da ideia <em
            >à aula.<svg viewBox="0 0 208 14" aria-hidden="true"
              ><path
                fill="currentColor"
                d="M1 11Q68 -5 202 5L207 8Q101 3 3 14Z"
              /></svg
            ></em
          >
        </h1>
        <p>Aprenda a escrever um prompt para planejar sua aula.</p>
      </div>
      <Flight />
    </div>
    <Guide {changed} onpractice={practice} />
    <noscript
      ><p>
        Você pode ler o guia acima sem JavaScript. Para montar e copiar seu
        prompt, ative o JavaScript no navegador.
      </p></noscript
    >
    <div class="workspace">
      <form
        bind:this={form}
        onsubmit={(e) => e.preventDefault()}
        oninput={(e) => {
          undo = undefined;
          if (
            e.target instanceof HTMLInputElement ||
            e.target instanceof HTMLTextAreaElement
          )
            e.target.setCustomValidity("");
        }}
      >
        <div class="formhead">
          <PenLine size={22} />
          <h2>Sua aula</h2>
          <button
            type="button"
            class="clear"
            disabled={!changed}
            onclick={() => openPanel("reset")}
            ><RotateCcw size={15} />Limpar</button
          >
        </div>
        {#if undo}
          <div class="notice" role="status">
            Rascunho substituído. <button
              type="button"
              onclick={() => undo && loadLesson(undo, false)}>Desfazer</button
            >
          </div>
        {/if}
        <div class="fields">
          <label
            >Tema da aula
            <small>Uma pergunta ajuda a delimitar o assunto.</small>
            <input
              required
              maxlength="120"
              bind:value={lesson.topic}
              placeholder="Ex. Por que se formam poças no pátio?"
            />
          </label>
          <div class="pair">
            <label
              >Turma
              <span class="control">
                <select required bind:value={lesson.group}>
                  <option value="">Selecione a turma</option>
                  {#each Object.entries(levels) as [level, groups]}
                    <optgroup label={level}>
                      {#each groups as group}<option>{group}</option>{/each}
                    </optgroup>
                  {/each}
                </select>
                <ChevronDown size={17} />
              </span>
            </label>
            <label
              >Duração
              <span class="control duration">
                <Clock3 size={17} />
                <input
                  type="number"
                  aria-label="Duração em minutos"
                  required
                  min="1"
                  max="600"
                  step="1"
                  bind:value={lesson.minutes}
                />
                <span>min</span>
              </span>
            </label>
          </div>
          <label
            >Objetivo de aprendizagem
            <small
              >Escolha uma ação que você possa observar, como comparar, explicar
              ou criar.</small
            >
            <textarea
              rows="3"
              required
              maxlength="1200"
              bind:value={lesson.goal}
              placeholder="Ex. Comparar o caminho da água na terra e no cimento."
            ></textarea>
          </label>
        </div>
        <details>
          <summary
            ><Users size={19} />Conteúdo e contexto<ChevronDown
              size={18}
            /></summary
          >
          <div class="fields">
            <label
              >Disciplina ou componente<input
                maxlength="100"
                bind:value={lesson.subject}
                placeholder="Ex. Ciências"
              /></label
            >
            <label
              >Conteúdos<textarea
                maxlength="1200"
                rows="2"
                bind:value={lesson.content}
                placeholder="Quais conceitos precisam aparecer?"
              ></textarea></label
            >
            <label
              >Perfil da turma <small
                >Descreva o grupo sem identificar estudantes.</small
              ><textarea
                rows="2"
                maxlength="500"
                bind:value={lesson.profile}
                placeholder="Interesses, conhecimentos prévios, acessibilidade"
              ></textarea></label
            >
            <label
              >Recursos e restrições<small
                >O que a IA precisa saber para propor algo viável?</small
              ><textarea
                rows="2"
                maxlength="500"
                id="resources"
                bind:value={lesson.resources}
                placeholder="Materiais, espaço e acesso à internet"
              ></textarea></label
            >
            <label
              >Referência curricular<textarea
                rows="2"
                maxlength="900"
                bind:value={lesson.curriculum}
                placeholder="Trecho da ementa ou habilidade curricular já conferida"
              ></textarea></label
            >
          </div>
        </details>
        <details>
          <summary
            ><SlidersHorizontal size={19} />Ajustes da resposta<ChevronDown
              size={18}
            /></summary
          >
          <div class="fields">
            <label
              >Formato da resposta<small
                >Escolha como vai usar o plano. Se deixar em branco, o pedido
                será um roteiro por etapas.</small
              ><textarea
                maxlength="400"
                rows="3"
                bind:value={lesson.format}
                placeholder={defaultFormat}
              ></textarea></label
            >
            <div class="choices">
              {#each options as [key, name]}
                <label
                  ><input
                    type="checkbox"
                    value={key}
                    bind:group={lesson.extras}
                  />{name}</label
                >
              {/each}
            </div>
            <label
              >Idioma<input
                maxlength="80"
                bind:value={lesson.language}
                placeholder="Português do Brasil"
              /></label
            >
            <label
              >Tom de voz<input
                maxlength="100"
                bind:value={lesson.tone}
                placeholder="Claro e acolhedor"
              /></label
            >
          </div>
        </details>
        <button
          type="button"
          class="jump"
          onclick={() => {
            document.querySelector<HTMLElement>("#prompt .paper")?.focus();
            document
              .getElementById("prompt")
              ?.scrollIntoView({ block: "start" });
          }}>Ver prompt <ArrowDown size={17} /></button
        >
      </form>
      <Preview {lesson} {validate} />
    </div>
    <footer>
      <span
        ><LockKeyhole size={14} />{stored && changed
          ? "Rascunho salvo só nesta aba."
          : stored
            ? "O rascunho fica só nesta aba."
            : "Rascunho temporário, sem salvamento."}</span
      >
      <a
        href="https://github.com/idcesares/Prof-GPT"
        target="_blank"
        rel="noreferrer">Código no GitHub <ArrowUpRight size={15} /></a
      >
    </footer>
  </main>

  <dialog bind:this={dialog} class="info" aria-labelledby="dialog-title">
    <div class="formhead">
      <h2 id="dialog-title">
        {panel === "examples"
          ? "Exemplos de aula"
          : panel === "help"
            ? "Como usar"
            : "Limpar sua aula?"}
      </h2>
      <button class="icon" aria-label="Fechar" onclick={() => dialog.close()}
        ><X size={20} /></button
      >
    </div>
    {#if panel === "examples"}
      <p>
        {changed
          ? "Escolha um exemplo para substituir o rascunho atual."
          : "Escolha uma aula e adapte à sua turma."}
      </p>
      {#each examples as example}
        <button
          class="example"
          onclick={() => loadLesson({ ...emptyLesson(), ...example })}
        >
          <span
            >{example.topic}<small
              >{example.group} · {example.subject} · {example.minutes ?? 50} min</small
            ></span
          ><ArrowRight size={18} />
        </button>
      {/each}
    {:else if panel === "help"}
      <p>
        Um prompt é o pedido que você escreve para uma IA. Aqui você monta esse
        texto e decide onde usá-lo.
      </p>
      <ol>
        <li>
          Comece com a sua ideia ou abra um exemplo. Mude o objetivo e observe o
          que muda no pedido.
        </li>
        <li>
          Se quiser, acrescente recursos e referências curriculares. Evite nomes
          e dados pessoais de estudantes.
        </li>
        <li>
          Leia o prompt como se fosse um colega que não conhece a turma. Dá para
          saber o que ela deve aprender e como você vai verificar isso?
        </li>
        <li>
          Copie e cole na IA de sua escolha. O Prof. GPT não envia o texto.
          Confira o tempo, os materiais e as referências do plano antes da aula.
        </li>
      </ol>
    {:else}
      <p>Isso apaga o rascunho desta aba e restaura os ajustes iniciais.</p>
      <div class="confirm">
        <button onclick={() => dialog.close()}>Cancelar</button>
        <button class="reset" onclick={() => loadLesson(emptyLesson())}
          >Limpar aula</button
        >
      </div>
    {/if}
  </dialog>
</div>
