<script lang="ts">
  import { tick } from "svelte";
  import {
    Copy,
    Check,
    Download,
    Expand,
    X,
    ArrowUpRight,
    TextAlignStart,
  } from "@lucide/svelte";
  import { sections, plainText, ready, type Lesson } from "./lesson.js";

  let { lesson, validate }: { lesson: Lesson; validate: () => void } = $props();
  let blocks = $derived(sections(lesson));
  let text = $derived(plainText(blocks));
  let modal: HTMLDialogElement;
  let copied = $state("");
  let manual = $state("");
  let fallback = $state<HTMLTextAreaElement>();
  let timeout: ReturnType<typeof setTimeout>;

  function verify() {
    if (ready(lesson)) return true;
    modal.close();
    validate();
    return false;
  }

  async function copy() {
    if (!verify()) return;
    const current = text;
    try {
      await navigator.clipboard.writeText(current);
      copied = current;
      clearTimeout(timeout);
      timeout = setTimeout(() => (copied = ""), 2500);
    } catch {
      manual = current;
      if (!modal.open) modal.showModal();
      await tick();
      fallback?.focus();
      fallback?.select();
    }
  }

  function download() {
    if (!verify()) return;
    const url = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "prof-gpt-prompt.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
</script>

{#snippet preview(expanded: boolean)}
  <div class="preview-head">
    <TextAlignStart size={22} />
    <h2>Seu prompt</h2>
    <span class="live">Ao vivo</span>
    {#if expanded}
      <button
        class="icon"
        aria-label="Fechar prévia"
        onclick={() => modal.close()}><X /></button
      >
    {:else}
      <button
        class="icon"
        aria-label="Ampliar prévia"
        title="Ampliar prévia"
        onclick={() => modal.showModal()}><Expand size={19} /></button
      >
    {/if}
  </div>
  {#if expanded && manual}
    <label class="manual"
      >A cópia automática falhou. Copie o texto selecionado ou baixe o arquivo.
      <textarea readonly bind:this={fallback} value={manual} rows="12"
      ></textarea>
    </label>
  {:else}
    <!-- svelte-ignore a11y_no_noninteractive_tabindex (Scrollable text must be keyboard accessible.) -->
    <div class="paper" tabindex="0" role="region" aria-label="Texto do prompt">
      {#each blocks as block}
        <h3>{block.title}</h3>
        {#each block.lines as line}
          <p>
            {#each line.split(/(\[[^\]\n]+\])/g) as part}{#if part.startsWith("[") && part.endsWith("]")}<mark
                  >{part}</mark
                >{:else}{part}{/if}{/each}
          </p>
        {/each}
      {/each}
    </div>
  {/if}
  <div class="tools">
    <div class="row">
      <button class="copy" onclick={copy} aria-live="polite">
        {#if copied === text}<Check size={18} /> Copiado!{:else}<Copy
            size={18}
          /> Copiar prompt{/if}
      </button>
      <button
        class="download"
        aria-label="Baixar prompt em TXT"
        title="Baixar prompt em TXT"
        onclick={download}><Download size={20} /></button
      >
    </div>
    <a href="https://chatgpt.com/" target="_blank" rel="noreferrer"
      >Abrir ChatGPT <ArrowUpRight size={16} /></a
    >
  </div>
{/snippet}

<section class="preview" id="prompt" aria-label="Prévia do prompt">
  {@render preview(false)}
</section>
<dialog
  bind:this={modal}
  class="preview"
  aria-label="Prévia ampliada"
  onclose={() => (manual = "")}
>
  {@render preview(true)}
</dialog>

<style>
  .preview {
    --mint: #a1d9c9;
    --edge: #ffffff29;
    background: #103f3c;
    color: #fffaf1;
    border: 0;
    padding: 0 29px;
    border-radius: 20px;
    min-width: 0;
    flex-direction: column;
    --focus: #ffba83;
  }
  section.preview {
    display: flex;
    position: sticky;
    top: 18px;
    height: clamp(490px, 76vh, 577px);
  }
  dialog.preview {
    width: min(790px, 94vw);
    height: 90dvh;
    max-height: 94dvh;
  }
  dialog[open] {
    display: flex;
  }
  .preview-head,
  .row,
  a,
  .live {
    display: flex;
    align-items: center;
    gap: 11px;
  }
  .preview-head {
    border-bottom: 1px solid var(--edge);
    padding: 21px 0 17px;
  }
  .preview-head :global(svg) {
    color: var(--mint);
  }
  .live {
    font-size: 13px;
    color: var(--mint);
    gap: 7px;
    margin-left: auto;
  }
  .live:before {
    content: "";
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #9de2c1;
  }
  .paper {
    flex: 1;
    mask-image: linear-gradient(black calc(100% - 18px), transparent);
    overflow: auto;
    scrollbar-width: thin;
    scrollbar-color: #69958c transparent;
    padding: 22px 13px 18px 1px;
    outline-offset: -2px;
    overflow-wrap: anywhere;
  }
  h3 {
    font: 400 12px/1.5 var(--mono);
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--mint);
    margin: 0 0 7px;
  }
  h3:not(:first-child) {
    margin-top: 22px;
  }
  p {
    margin: 5px 0;
    white-space: pre-wrap;
    line-height: 1.57;
    font-size: 16px;
    color: #f5f6eb;
  }
  mark {
    background: none;
    color: #ffca96;
  }
  .tools {
    border-top: 1px solid var(--edge);
    padding: 20px 0 14px;
  }
  .row button {
    height: 48px;
    border-radius: 11px;
  }
  .copy {
    flex: 1;
    background: #faf3e6;
    color: #153f39;
    font-size: 16px;
    font-weight: 650;
  }
  button.copy:hover:not(:disabled) {
    background: #ffdbaf;
  }
  .download {
    border: 1px solid #ffffff55;
    width: 50px;
  }
  a {
    justify-content: center;
    color: #c6dfd9;
    text-decoration: none;
    font-size: 14px;
    font-weight: 550;
    gap: 4px;
    margin: 12px auto 0;
    padding: 4px;
    width: fit-content;
  }
  a:hover {
    text-decoration: underline;
  }
  .manual {
    flex: 1;
    overflow: auto;
    padding: 16px 0;
  }
  @media (max-width: 370px) {
    .preview-head > :global(svg) {
      display: none;
    }
    .live {
      white-space: nowrap;
    }
  }
  @media (max-width: 850px) {
    section.preview {
      position: static;
      height: clamp(485px, 80dvh, 650px);
    }
  }
  @media (max-width: 540px) {
    .preview {
      padding: 0 19px;
    }
    .preview-head {
      gap: 8px;
    }
    .live {
      font-size: 12px;
    }
  }
</style>
