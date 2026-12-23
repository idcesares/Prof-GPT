# Prof. GPT

**Da ideia à aula.** Um professor pode partir de uma pergunta, como “Para onde vai a água da chuva?”, e preparar um prompt para planejar a aula com a IA de sua escolha.

![Prof. GPT com o exemplo de graduação sobre como avaliar uma resposta de IA e a prévia do prompt ao lado](docs/prof-gpt.jpg)

## Como usar

1. Comece com um dos cinco **Exemplos** ou indique o tema, a turma, a duração e o que os estudantes devem conseguir fazer ao final.
2. Em **Conteúdo e contexto**, acrescente o que muda a aula na prática, como acesso ao pátio, materiais compartilhados ou uma referência curricular conferida por você.
3. Escolha os complementos em **Ajustes da resposta**. O texto da prévia acompanha as edições.
4. Copie o prompt ou baixe o arquivo TXT. Cole o texto na IA de sua escolha e revise o plano gerado antes de usá-lo.

O Prof. GPT monta o texto no navegador. O link para o ChatGPT abre uma nova aba sem incluir o prompt. O aplicativo não precisa de conta, chave de API ou servidor de modelos.

### Privacidade e revisão docente

O rascunho e o tema ficam na sessão da aba quando o navegador permite. **Limpar aula** remove o rascunho salvo. Para guardar o prompt fora da sessão, baixe o TXT. Evite identificar estudantes e confira o que será compartilhado ao colar o texto em outro serviço.

As orientações variam entre Educação Infantil, Ensino Fundamental, Ensino Médio, EJA e Ensino Superior. O aplicativo não consulta uma base curricular. Confira códigos, fontes, adequação à turma e tempo das atividades.

## Desenvolvimento

Use Node.js 24 e npm. A interface usa Svelte 5, SvelteKit 3 e Vite 8. As fontes são servidas pelo próprio aplicativo.

```sh
npm ci
npm run dev
```

Para validar e abrir a versão de produção localmente, execute os comandos abaixo.

```sh
npm test
npm run check
npm run build
npm run preview
```

- [Regras pedagógicas e exemplos](src/lib/lesson.js)
- [Prévia e exportação](src/lib/Preview.svelte)
- [Editor de aula](src/routes/+page.svelte)
- [Testes](test/lesson.test.js)

A rota inicial é pré-renderizada. A configuração do adaptador automático fica em [vite.config.js](vite.config.js).

Identidade visual baseada em [The Membrane Palette](https://github.com/idcesares/The-Membrane-Palette). Projeto sob [licença MIT](LICENSE).
