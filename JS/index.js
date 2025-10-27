// interatividade da página - linguagem de programação, define comportamentos, cria INTERAÇÃO com usuário, executa códigos

// document representa o documento html
// querySelectorAll - função que ao passarmos um valor, selecionará elementos na página html

// console.log(
//     document.querySelectorAll("#inicio") //mostra no console do 'inspecionar' da pagina web
// )


// var elementosDuvida = document.querySelectorAll('.duvida') //para selecionar todos os elementos da pagino que forem correspondentes ao seletor que eu indicar

// elementosDuvida.forEach(function(duvida){ //função que será executada UMA VEZ para CADA ELEMENTO
//     duvida.classList.add('fundo-verde')
// }) 

// function nome(argumento){
//     //conteúdo da funação
// }

var elementosDuvida = document.querySelectorAll('.duvida') //para selecionar todos os elementos da pagino que forem correspondentes ao seletor que eu indicar

elementosDuvida.forEach(function(duvida){ //função que será executada UMA VEZ para CADA ELEMENTO
    duvida.addEventListener('click', function (){ //add para cada elemento de duvida um evento de click
        duvida.classList.toggle('ativa') //toggle coloca a classe se ela nao existir; tira se existir 
    })
})