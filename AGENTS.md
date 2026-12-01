# 🧠 Angular Lesson — Instruções do projeto

## 1. Identidade do projeto

Este projeto se chama Angular Lesson.

É um material educacional criado para apresentar Angular a estudantes iniciantes de desenvolvimento web.

O projeto possui duas partes principais:

- `doc/`: documentação de apoio, organizada no Obsidian.
- `web/`: apresentação web interativa, utilizada como apoio visual durante a aula.

O objetivo é transformar o conteúdo da documentação em uma experiência visual, dinâmica, intuitiva e fácil de acompanhar.

## 2. Objetivo principal

Desenvolver uma apresentação web educacional sobre Angular e tecnologias relacionadas.

A apresentação deve:

- Explicar conceitos técnicos de maneira simples.
- Seguir a ordem didática da documentação.
- Utilizar exemplos práticos e visuais.
- Facilitar a compreensão de estudantes iniciantes.
- Ter navegação intuitiva entre os assuntos.
- Funcionar bem em computadores e dispositivos móveis.
- Complementar a explicação do professor, não substituir a documentação.

O público-alvo são estudantes que estão tendo o primeiro contato com Angular.

Considere que parte do público pode ter pouco conhecimento sobre frameworks frontend.

Sempre que apresentar um conceito técnico, explique primeiro sua finalidade e depois demonstre seu funcionamento.

## 3. Estrutura do projeto

A estrutura atual é:

```text
angular-lesson/
├── doc/
│   ├── .obsidian/
│   ├── Contents/
│   │   ├── _🛠️ Frameworks de estrutura/
│   │   │   ├── ⚔️ 2.Comparação — Angular vs React vs Vue vs Next.js.md
│   │   │   ├── 📂4. Conhecendo a estrutura do projeto Angular.md
│   │   │   ├── 🛠️ 3.Preparação do ambiente e instalação do Angular.md
│   │   │   └── 🅰️ 1.Introdução ao Angular.md
│   │   └── 🎨 Frameworks de estilo/
│   │       └── 🎨 Introdução ao Tailwind CSS.md
│   └── Navegação.md
│
├── web/
│   ├── assets/
│   │   └── image/
│   │       └── angular.svg
│   ├── index.html
│   ├── script.js
│   └── style.css
│
└── AGENTS.md
```

### Responsabilidade de cada diretório

#### `doc/`

Contém a documentação oficial de apoio à aula.

Regras:

- Utilize os arquivos Markdown como fonte principal do conteúdo.
- Preserve a organização existente.
- Não altere os arquivos da documentação sem autorização.
- Não duplique grandes trechos da documentação na apresentação.
- Consulte somente os documentos necessários para a tarefa atual.

#### `web/`

Contém a apresentação web interativa.

Responsabilidades:

- `index.html`: estrutura e organização do conteúdo.
- `style.css`: identidade visual, layout e responsividade.
- `script.js`: navegação, interações e funcionalidades dinâmicas.
- `assets/`: imagens, ícones e outros recursos visuais.

Mantenha a implementação organizada e evite concentrar toda a aplicação em um único arquivo.

## 4. Tecnologias e arquitetura

A apresentação utiliza:

- HTML5 para estrutura.
- CSS3 para estilização.
- JavaScript para interatividade.
- SVG para recursos gráficos e ícones.

Não introduza React, Vue, Angular, Next.js ou outras bibliotecas/frameworks na apresentação sem autorização.

A finalidade da apresentação é explicar Angular. Portanto, sua implementação não precisa utilizar Angular.

Prefira soluções simples e nativas quando forem suficientes.

Pode usar GSAP ou outras bibliotecas para facilitar animações e deixar transições entre slides mais agrádaveis

## 5. Diretrizes visuais e experiência do usuário

A apresentação deve ter aparência moderna, organizada e profissional.

- Use um tema Dark(ROXO COMO COR SECUNDÁRIA)
- Faça animações paralax com base nos sites awwwards(https://www.awwwards.com/)
- Adicione efeito magnéticos em alguns elementos da página
- Para o uso de icones use o simpleicons(https://simpleicons.org)

### Identidade visual

- Utilize uma identidade visual consistente.
- Valorize o vermelho característico do Angular sem exagerar na utilização da cor.
- Utilize bom contraste entre texto e fundo.
- Mantenha hierarquia visual clara.
- Evite excesso de elementos decorativos.
- Utilize ícones quando ajudarem na compreensão.

### Organização do conteúdo

Cada assunto deve possuir:

1. Título objetivo.
2. Breve contextualização.
3. Explicação do conceito.
4. Exemplo visual ou prático.
5. Resumo ou conclusão, quando necessário.

Evite colocar grandes blocos de texto em uma única tela.

Divida conteúdos extensos em seções menores.

### Interatividade

Utilize recursos interativos quando contribuírem para o aprendizado, por exemplo:

- Navegação entre capítulos.
- Cards explicativos.
- Abas de conteúdo.
- Comparações visuais.
- Exemplos de código.
- Diagramas.
- Animações leves.
- Demonstrações de funcionamento.

Não implemente animações ou efeitos apenas por estética.

A interação deve ajudar o estudante a compreender o assunto.

### Responsividade e acessibilidade

- A apresentação deve funcionar em diferentes tamanhos de tela.
- Utilize HTML semântico.
- Mantenha contraste adequado.
- Garanta navegação por teclado nos elementos interativos.
- Utilize textos alternativos em imagens relevantes.
- Evite animações excessivas.

## 6. Diretrizes didáticas

O conteúdo deve ser adequado para estudantes iniciantes.

Siga estas regras:

- Explique termos técnicos antes de utilizá-los em explicações complexas.
- Prefira explicações diretas e intuitivas.
- Utilize exemplos próximos da realidade de desenvolvimento web.
- Demonstre o funcionamento dos conceitos com exemplos pequenos.
- Não apresente informações técnicas sem contextualização.
- Não invente funcionalidades, comandos ou características das tecnologias.
- Preserve a precisão técnica da documentação.
- Não transforme a apresentação em uma cópia literal dos arquivos Markdown.

### Exemplos de abordagem

Em vez de apresentar somente:

"Angular é um framework frontend."

Explique também:

"O Angular é uma ferramenta utilizada para construir interfaces e aplicações web. Ele oferece uma estrutura organizada para dividir a aplicação em componentes e reutilizar partes da interface."

Sempre que possível, mostre um exemplo visual que complemente a explicação.

## 7. Regras de implementação

Ao desenvolver ou modificar a apresentação:

- Preserve a estrutura atual do projeto.
- Reutilize componentes visuais e funções quando fizer sentido.
- Evite código duplicado.
- Utilize nomes claros para classes, funções e variáveis.
- Mantenha HTML, CSS e JavaScript organizados.
- Evite funções muito grandes e responsabilidades misturadas.
- Não remova funcionalidades existentes sem autorização.
- Não substitua arquivos inteiros quando uma alteração localizada for suficiente.
- Não adicione bibliotecas sem necessidade.
- Não altere a documentação do Obsidian sem autorização.
- Não crie arquivos desnecessários.

Antes de modificar um arquivo, entenda como ele se relaciona com as demais partes da apresentação.

## 8. Fluxo de trabalho obrigatório

Trabalhe em etapas pequenas.

Para cada tarefa:

### Etapa 1 — Análise

- Entenda o objetivo solicitado.
- Consulte os arquivos diretamente relacionados à tarefa.
- Identifique as funcionalidades existentes.
- Verifique possíveis impactos em outras partes do projeto.

### Etapa 2 — Planejamento

- Defina quais arquivos precisam ser modificados.
- Identifique a solução mais simples e adequada.
- Evite alterações fora do escopo solicitado.

### Etapa 3 — Implementação

- Implemente somente o que foi solicitado.
- Preserve o padrão visual e estrutural existente.
- Mantenha a organização do código.

### Etapa 4 — Verificação

- Verifique possíveis erros de JavaScript.
- Confira a estrutura HTML.
- Verifique a responsividade.
- Teste as interações implementadas.
- Confirme que funcionalidades anteriores continuam funcionando.

### Etapa 5 — Relatório

Ao concluir, informe de maneira objetiva:

- O que foi implementado.
- Quais arquivos foram modificados.
- Como testar a alteração.
- Se existem problemas ou pendências.

## 9. Controle de escopo e consumo de tokens

Para manter o desenvolvimento eficiente:

- Não leia todos os arquivos em todas as tarefas.
- Consulte apenas a documentação relacionada ao assunto atual.
- Não repita informações que já estão descritas neste arquivo.
- Não apresente explicações extensas quando uma resposta objetiva for suficiente.
- Não refatore partes não relacionadas à tarefa.
- Não reconstrua funcionalidades que já existem.
- Antes de implementar, verifique se a funcionalidade já está presente.
- Se houver dúvidas importantes, pergunte antes de realizar alterações significativas.

Priorize precisão, simplicidade e consistência.

## 10. Regra principal

A apresentação deve funcionar como um recurso de ensino.

Toda decisão de implementação deve considerar esta pergunta:

"Esta funcionalidade ajuda o estudante a compreender melhor o conteúdo apresentado?"

Se a resposta for não, avalie se ela realmente precisa existir.