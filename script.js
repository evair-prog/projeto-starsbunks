
let imagem = document.querySelector(".imagem-copo")
let fundo = document.querySelector(".circulo")

function trocarimagem (endereco){

imagem.src = endereco

}


function trocaFundo(cor) {
    fundo.style.background = cor
}