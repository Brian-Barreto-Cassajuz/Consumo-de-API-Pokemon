//  ALUNO: BRIAN BARRETO CASSAJUZ - ADS 5 SEMESTRE - FACULDADE ANHANGUERA DE OSASCO
//  PROF: MARCEL - CURSO: DESENVOLVIMENTO EM JAVASCRIPT
    
//  ÚLTIMA ATUALIZAÇÃO FEITA EM: 18/05/2026

function criarCards (poke) {

    //Div principal onde serão criados os cards
    let divPrincipal = document.getElementById('cardQuadrinhos');

    //Carregar dados nos elementos através dos array
    poke.results.forEach(async function(pokemon, index){
        

    //Criar elementos no HTML
    let divCaixaProduto = document.createElement('div');
    let h2CaixaTitulo = document.createElement('h2');
    let figureCaixaImagem = document.createElement('figure');
    let imagem = document.createElement('img');
    let divCaixaTexto = document.createElement('div');

    //Definir atributos dos elementos do HTML
    divCaixaProduto.setAttribute('class', 'caixa_pokemon');
    h2CaixaTitulo.setAttribute('class', 'pokemon_titulo');
    figureCaixaImagem.setAttribute('class', 'pokemon_imagem');
    divCaixaTexto.setAttribute('class', 'pokemon_numero');

    //Atribuir contúdos aos elementos
    h2CaixaTitulo.innerText = pokemon.name

    //Utilização do index + 1 para ordenar os cards de forma correta
    divCaixaTexto.innerText = 'Número: ' + (index + 1)

    //Associar elementos dentro de elementos (Pai e Filho)
    divPrincipal.appendChild(divCaixaProduto);
    divCaixaProduto.appendChild(h2CaixaTitulo);
    divCaixaProduto.appendChild(figureCaixaImagem);
    figureCaixaImagem.appendChild(imagem);
    divCaixaProduto.appendChild(divCaixaTexto);

    //Bloco de atibuição da imagem
    try {
        //Segunda API
        let respostaSecundaria = await fetch(pokemon.url)
        let dadosSecundarios = await respostaSecundaria.json()

        //URL da imagem
        let urlImagemPoke = dadosSecundarios.sprites.front_default

        //Atribuindo conteúdo a imagem
        imagem.setAttribute('src', urlImagemPoke)
    }   catch(erro) {
        console.log("Erro ao buscar detalhes do Pokemon", pokemon.name, erro)
        imagem.setAttribute('src', 'https://via.placeholder.com/150')
    }
    });

}

//Função para consumir os dados de uma API
async function carregarQuadrinhos() {
    let url = 'https://pokeapi.co/api/v2/pokemon/?limit=151'

    let resposta = await fetch(url)

    let dados = await resposta.json()

    criarCards(dados)
}

window.addEventListener('load', function(){
    carregarQuadrinhos()
})