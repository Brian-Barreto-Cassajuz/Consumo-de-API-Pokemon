# 🗺️ Projeto Pokédex - 1ª Geração
---

## 🎯 Sobre o Projeto
Este é um projeto web responsivo focado no consumo de dados de uma API externa (REST API). O objetivo principal é renderizar dinamicamente os **151 Pokémon originais da primeira geração (Kanto)**, coletando informações textuais e imagens diretamente da **PokeAPI**.

O projeto conta com um design moderno em *Dark Mode*, efeitos visuais polidos via CSS e manipulação assíncrona do DOM através do JavaScript.

---

## 🛠️ Tecnologias Utilizadas
* **HTML5:** Estruturação semântica da página.
* **CSS3:** Estilização baseada em variáveis nativas (*CSS Variables*), layouts flexíveis (*Flexbox* e *Grid*) e responsividade para dispositivos móveis.
* **JavaScript (ES6+):** Lógica de consumo assíncrono de API (`fetch`, `async/await`), iteração de dados e criação de elementos dinâmicos no DOM.
* **PokeAPI:** API pública e gratuita utilizada como fonte de dados dos Pokémon.

---

## 📁 Estrutura de Arquivos e Explicação Técnica

O projeto é dividido em três arquivos principais organizados da seguinte forma:

### 1. `index.html`
Responsável pelo esqueleto estrutural da aplicação. 
* **Seções:** Possui uma barra de informações fixa, menu de navegação persistente com efeito *blur* (desfoque de fundo), cabeçalho chamativo (*Hero section*), contêiner principal para a Pokédex, seção informativa sobre a jornada e um rodapé com créditos.
* **Vínculos:** Conecta as folhas de estilo locais e o script carregador utilizando o atributo `defer` para garantir que o DOM seja completamente interpretado antes da execução do JavaScript.

### 2. `js/carregarQuadrinhos.js`
Concentra toda a inteligência e dinamismo da aplicação através de requisições assíncronas assíncronas em duas etapas:
* `carregarQuadrinhos()`: Faz a requisição inicial para a PokeAPI limitando o resultado aos 151 primeiros registros. O JSON retornado traz os nomes e as URLs individuais de cada Pokémon.
* `criarCards(poke)`: Percorre a lista de resultados usando um `forEach`. Para cada item, uma nova requisição assíncrona (`fetch(pokemon.url)`) é disparada para extrair o link direto da imagem oficial (`front_default`).
* **Manipulação do DOM:** Cria elementos HTML na memória (`createElement`), define suas classes de estilo e injeta os textos estruturados de forma ordenada (`index + 1`). Possui um bloco `try/catch` para tratamento de erros, exibindo uma imagem *placeholder* caso alguma imagem da API falhe em carregar.

### 3. `css/style.css`
Gerencia a identidade visual do projeto adotando uma estética moderna e limpa.
* **Variáveis Globais (`:root`):** Centraliza o esquema de cores (tons de cinza escuro, vermelho vibrante e detalhes em amarelo), facilitando futuras alterações e manutenção do código.
* **Efeitos Visuais:** Utiliza `backdrop-filter` para criar um efeito de vidro fosco no menu e transições suaves (`transition`, `transform: scale()`) ao passar o mouse sobre os cards dos Pokémon.
* **Responsividade (`@media`):** Adapta o layout para telas menores ocultando colunas e reorganizando os blocos de texto e contatos verticalmente em dispositivos móveis (largura máxima de 768px).

---

## 🚀 Como Executar o Projeto
1.  Baixe ou clone os arquivos do projeto mantendo a estrutura de pastas:
    ```text
    ├── index.html
    ├── js/
    │   └── carregarQuadrinhos.js
    ├── img/
    |   └── fundo_pokebolas.jpeg
    |   └── fundo_pokemon.jpg
    └── css/
        └── style.css
    ```
2.  Abra o arquivo `index.html` diretamente em qualquer navegador de sua preferência (como Google Chrome, Brave, Firefox ou Edge).
3.  Certifique-se de estar conectado à internet para que o JavaScript consiga buscar as informações e imagens na **PokeAPI**.
