# Desafio Avançado: Gestor de Módulos & Diagnóstico de Layout com Tabs

Este desafio integra todos os conceitos do módulo **DOM para Iniciantes** — do **0301 (O que é o DOM)** ao **0309 (Navegação por Tabs)** — numa aplicação interativa com estado dinâmico, cálculo geométrico e manipulação estrutural da árvore de elementos.

---

## 1. Referência Visual e Estrutura (HTML & CSS)

Em vez de copiar um HTML pronto, construa a sua própria página do zero inspirando-se em interfaces de **painéis com abas (tabs) e cards** do Dribbble:

* **Busca principal (Tabs UI & Cards):** [Dribbble — Tabs UI Design](https://dribbble.com/search/tabs-ui)
* **Busca complementar (Dashboard & Painel de Diagnóstico):** [Dribbble — Dashboard Tabs Card](https://dribbble.com/search/dashboard-tabs-card)

### O que a sua estrutura HTML/CSS precisa conter:

1. **Cabeçalho (`<header id="topo-app">`):**
   * Deve possuir atributos personalizados (`data-versao` e `data-ambiente`), um título principal (`<h1>`) e um subtítulo.
2. **Menu de Navegação por Abas (`<nav>`):**
   * Pelo menos **4 botões de aba** (`.tab-btn`) com `data-indice` (`0` a `3`), `data-categoria` e `aria-selected`.
   * Uma classe visual para indicar a aba ativa (ex.: `.selecionada`).
3. **Barra de Ações (`.barra-acoes`):**
   * Botões dedicados para disparar cada funcionalidade de manipulação e inspeção do DOM:
     * Auditar Links (`#btn-auditar-links`)
     * Medir & Verificar Topo (`#btn-medir-painel`)
     * Clonar Cartão Ativo (`#btn-clonar-destaque`)
     * Mover 1.º Cartão para o Fim (`#btn-mover-primeiro`)
     * Remover Clones (`#btn-limpar-clones`)
4. **Contentor de Painéis (`#contentor-paineis`):**
   * **4 painéis de conteúdo** (`.painel-tab`), cada um vinculado a uma aba (`data-painel="0"` a `"3"`), onde apenas o painel com a classe `.visivel` fica exibido.
   * Dentro de cada painel, crie pelo menos **2 cartões** (`.cartao`) contendo:
     * Atributo `data-prioridade` (`"alta"`, `"media"` ou `"baixa"`).
     * Um título (`<h3>`), uma descrição (`<p>`) e um link externo (`<a href="...">`).
   * Crie estilos CSS para os estados `.destacado` (cartão selecionado pelo utilizador) e `.alerta-topo` (painel próximo ao topo da janela).
5. **Painel Lateral de Diagnóstico (`#painel-diagnostico`):**
   * Uma área de saída (`#saida-diagnostico`) onde o JavaScript exibirá dinamicamente relatórios, medições de tela e logs de interação.

---

## 2. Requisitos Técnicos em JavaScript (0301 ao 0309)

Implemente a lógica no seu ficheiro `.js` cumprindo todas as etapas abaixo:

### Etapa 1 — O que é o DOM & Seleção de Elementos (`0301`, `0303`)
* Selecione o cabeçalho (`#topo-app`), os botões de aba, os painéis, os cartões, os botões da barra de ações e o `#saida-diagnostico`.
* Exiba na consola a diferença prática entre coleções retornadas por `querySelectorAll` (`NodeList`) e propriedades de navegação como `children` (`HTMLCollection`).
* Leia os atributos do `#topo-app` utilizando tanto `dataset` quanto `getAttribute`.

### Etapa 2 — `forEach` e Arrow Functions (`0304`)
* Utilize `forEach` com **arrow functions** (sem loops `for` tradicionais) para:
  1. Configurar os eventos de clique e teclado nos botões de aba.
  2. Percorrer todos os cartões da página e adicionar um indicador visual (badge ou classe) apenas nos que tiverem `data-prioridade="alta"`.
* Ao clicar em **Auditar Links** (`#btn-auditar-links`), percorra com `forEach` apenas os links (`<a>`) pertencentes ao **painel ativo no momento**, adicione o atributo `data-auditado="ok"` em cada um e imprima a lista de URLs no `#saida-diagnostico`.

### Etapa 3 — Classes e Atributos (`0305`)
* Sincronize sempre a classe `.selecionada` dos botões e `.visivel` dos painéis com o atributo `aria-selected` (`"true"` ou `"false"`).
* Ao clicar em qualquer cartão (`.cartao`), alterne a classe `.destacado`.
* **Regra de limite:** No máximo **2 cartões** podem ficar destacados simultaneamente em toda a página. Caso o utilizador clique num 3.º cartão enquanto 2 já estão destacados, remova automaticamente o destaque do cartão destacado há mais tempo antes de destacar o novo.

### Etapa 4 — Dimensões e Distâncias (`0306`)
* Ao clicar em **Medir & Verificar Topo** (`#btn-medir-painel`), utilize `getBoundingClientRect()` no painel ativo e no primeiro cartão dentro dele.
* Calcule também a distância absoluta em relação ao topo do documento (`rect.top + window.scrollY`).
* Se o topo do painel ativo estiver a menos de `80px` da viewport (`rect.top < 80`), adicione a classe `.alerta-topo` ao painel; caso contrário, remova-a.
* Exiba largura, altura, coordenadas (`top`, `left`) e distância absoluta no `#saida-diagnostico`.

### Etapa 5 — Eventos e Delegação (`0307`)
* Utilize **delegação de eventos** no `#contentor-paineis` para capturar cliques nos cartões e nos links internos sem precisar registrar ouvintes individuais em cada cartão.
* Se o clique ocorrer num link (`<a>`), registre no `#saida-diagnostico` o texto do link e o título (`<h3>`) do cartão pai correspondente, **sem bloquear** a abertura do link.
* Adicione navegação por teclado (`ArrowRight` e `ArrowLeft`) quando o foco estiver nos botões de aba para alternar entre as abas.

### Etapa 6 — Traversing e Manipulação do DOM (`0308`)
* **Clonar Cartão Ativo (`#btn-clonar-destaque`):**
  * Localize o cartão destacado no painel ativo (ou, se nenhum estiver destacado, selecione o primeiro cartão do painel ativo).
  * Duplique o elemento com `cloneNode(true)`, adicione a classe `.clone-item` e o atributo `data-clone="true"`, altere o texto do `<h3>` para incluir `[CLONE]` e insira-o logo após o cartão original.
* **Mover 1.º Cartão para o Fim (`#btn-mover-primeiro`):**
  * Utilize propriedades de traversing (`children` ou `querySelector`) no painel ativo para mover o primeiro `.cartao` para a última posição dentro do mesmo painel, sem duplicá-lo.
* **Remover Clones (`#btn-limpar-clones`):**
  * Selecione todos os elementos marcados com `[data-clone="true"]` e remova-os da árvore do DOM.

### Etapa 7 — Navegação por Tabs (`0309`)
* Centralize toda a lógica de troca de abas numa única função `selecionarAba(indice)` que:
  1. Normalize o índice com *wrap-around* (ao avançar depois da última aba, volta para a `0`; ao recuar antes da `0`, vai para a última).
  2. Atualize classes e atributos de acessibilidade de todos os botões e painéis.
  3. Atualize o `#saida-diagnostico` informando o nome da categoria ativa e a quantidade atual de cartões dentro dela.

---

## 3. Critérios de Conclusão

- [ ] Layout próprio construído a partir das referências do Dribbble, responsivo e com estados visuais claros.
- [ ] Troca de abas funcionando tanto via clique quanto via setas do teclado (`ArrowLeft` / `ArrowRight`).
- [ ] Regra de no máximo 2 cartões destacados funcionando mesmo após clonar ou mover cartões.
- [ ] Clonagem, reordenação e limpeza de clones manipulando o DOM corretamente sem quebrar a delegação de eventos.
- [ ] Diagnóstico exibindo métricas reais de dimensões e aplicando `.alerta-topo` conforme a rolagem da página.