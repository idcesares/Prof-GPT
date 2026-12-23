<script lang="ts">
  import { BookOpen, ChevronDown } from "@lucide/svelte";
  import { rainLesson } from "./lesson.js";
  let { onpractice, changed }: { onpractice: () => void; changed: boolean } =
    $props();
  let guide: HTMLDetailsElement;
</script>

<details class="guide" bind:this={guide}>
  <summary
    ><BookOpen size={18} />Como escrever um bom prompt?<ChevronDown
      size={18}
    /></summary
  >
  <div class="lesson">
    <div>
      <h2>“Faça uma aula sobre água.”</h2>
      <p>Um prompt é o pedido que você escreve para uma IA.</p>
      <p>
        O pedido acima pode levar a uma aula sobre oceanos ou sobre a água que
        bebemos. Se a curiosidade da turma nasceu de uma poça no pátio, o que
        vale contar à IA?
      </p>
    </div>
    <div>
      <h2>Como detalhar o pedido</h2>
      <ol>
        <li>
          <strong>Defina a tarefa.</strong> O tempo e a turma ajudam a
          dimensionar a atividade.
          <q
            >Planeje uma aula de 50 minutos para o 5º ano sobre o destino da
            água da chuva.</q
          >
        </li>
        <li>
          <strong>Mostre o que quer observar.</strong> Como a turma vai
          demonstrar o que aprendeu?
          <q
            >Quero que os estudantes comparem a infiltração na terra e no
            cimento e expliquem onde se formam poças.</q
          >
        </li>
        <li>
          <strong>Descreva as condições.</strong> Os materiais disponíveis mudam
          o que é viável.
          <q>Podemos usar o pátio, copos, água e cadernos. Não há internet.</q>
        </li>
        <li>
          <strong>Escolha a forma da resposta.</strong> Peça algo que possa
          consultar durante a aula.
          <q>{rainLesson.format}</q>
        </li>
      </ol>
    </div>
  </div>
  <div class="practice">
    <p>
      <strong>Experimente.</strong> Troque o pátio pela sala de aula em “Recursos
      e restrições”. O que precisa mudar no objetivo?
    </p>
    <button
      onclick={() => {
        guide.open = false;
        onpractice();
      }}
      >{changed
        ? "Substituir rascunho pelo exemplo"
        : "Experimentar com esta aula"}</button
    >
  </div>
</details>

<style>
  .guide {
    margin: 0 0 20px;
    border: 1px solid var(--line);
    background: color-mix(in srgb, var(--teal) 5%, var(--bg));
    border-radius: 14px;
  }
  summary {
    padding: 10px 20px;
    min-height: 48px;
    color: color-mix(in srgb, var(--teal) 75%, var(--ink));
    gap: 9px;
  }
  .lesson {
    display: grid;
    grid-template-columns: 1fr 1.55fr;
    gap: 40px;
    padding: 22px 28px 0;
  }
  h2 {
    margin-bottom: 12px;
    font-size: 23px;
  }
  p,
  li {
    line-height: 1.55;
  }
  ol {
    margin: 0;
    padding-left: 22px;
  }
  li {
    margin-bottom: 16px;
  }
  li::marker {
    color: color-mix(in srgb, var(--teal) 75%, var(--ink));
    font-weight: 650;
  }
  q {
    display: block;
    margin-top: 4px;
    color: color-mix(in srgb, var(--teal) 75%, var(--ink));
    font-weight: 520;
  }
  p + p {
    margin-top: 12px;
  }
  .practice button {
    background: var(--teal);
    color: var(--surface);
    padding: 10px 16px;
    flex-shrink: 0;
  }
  .practice button:hover:not(:disabled) {
    background: var(--ink);
  }
  .practice {
    display: flex;
    align-items: center;
    gap: 16px;
    margin: 8px 28px 0;
    padding: 16px 0 22px;
    border-top: 1px solid var(--line);
  }
  @media (max-width: 760px) {
    .lesson {
      display: block;
      padding: 12px 17px 0;
    }
    h2 {
      font-size: 21px;
    }
    .lesson p {
      margin-bottom: 22px;
    }
    .practice {
      margin-inline: 17px;
      flex-direction: column;
      align-items: start;
    }
    summary {
      padding-inline: 12px;
      font-size: 15px;
    }
  }
</style>
