# Prof. GPT

**Da ideia à aula.** Um guia estático para professores que querem aprender a escrever prompts. A partir de uma pergunta sobre poças no pátio, o guia mostra como especificar a tarefa, o objetivo de aprendizagem, as condições da turma e o formato da resposta.

![Prof. GPT com o exemplo de graduação sobre como avaliar uma resposta de IA e a prévia do prompt ao lado](docs/prof-gpt.jpg)

## Um exercício rápido

Abra **Como escrever um bom prompt?** e leia o exemplo comentado. Selecione **Experimentar com esta aula** e imagine que hoje a turma não pode sair para o pátio. Altere os recursos, reveja o objetivo e compare o texto da prévia. Que mudança no pedido ajudaria a planejar a atividade em sala?

## Como usar

1. Comece com um dos cinco **Exemplos** ou indique o tema, a turma, a duração e o que os estudantes devem conseguir fazer ao final.
2. Em **Conteúdo e contexto**, acrescente o que muda a aula na prática, como acesso ao pátio, materiais compartilhados ou uma referência curricular conferida por você.
3. Em **Ajustes da resposta**, peça o formato que será útil em sala e marque só os complementos de que precisar. O texto da prévia acompanha as edições.
4. Copie o prompt ou baixe o arquivo TXT. Cole o texto na IA de sua escolha e revise o plano gerado antes de usá-lo.

O Prof. GPT combina as suas escolhas com trechos de texto predefinidos no navegador. Ele não usa IA para avaliar o prompt nem para gerar o plano. O link para o ChatGPT abre uma nova aba sem incluir o prompt. O aplicativo não precisa de conta, chave de API ou servidor de modelos.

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

- [Guia comentado](src/lib/Guide.svelte)
- [Modelo de prompt e exemplos](src/lib/lesson.js)
- [Prévia e exportação](src/lib/Preview.svelte)
- [Editor de aula](src/routes/+page.svelte)
- [Testes](test/lesson.test.js)

O [adaptador estático](vite.config.js) gera o site em `build/`. Sirva essa pasta na raiz de uma hospedagem estática. O exemplo comentado é legível mesmo com JavaScript desativado. A prévia, os rascunhos e a exportação usam JavaScript local.

Identidade visual baseada em [The Membrane Palette](https://github.com/idcesares/The-Membrane-Palette). Projeto sob [licença MIT](LICENSE).
