function sortear() {
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);
    let quantidade = parseInt(document.getElementById('quantidade').value);

    if (de > ate) {
        alert('o primeiro número deve ser menor que o segundo!');
        return;
    }

    if (quantidade > (ate - de + 1)) {
        alert('a quantidade de números é maior que a quantidade disponível para sorteio!');
        return;
    }

    let quantidadeDeNumeros = [];
    let numero;

    for (let i = 0; i < quantidade; i++){
        numero = obterNumeroAleatorio(de, ate);
        
        while(quantidadeDeNumeros.includes(numero)) { 
            numero = obterNumeroAleatorio(de, ate);
        }
    
        quantidadeDeNumeros.push(numero);
    }
    
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${quantidadeDeNumeros} </label>`
    habilitarBotao();
}



function obterNumeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}



function habilitarBotao() {
    let botao = document.getElementById('btn-reiniciar');

    if (botao.classList.contains('container__botao-desabilitado')){
        botao.classList.remove('container__botao-desabilitado');
        botao.classList.add('container__botao');
    } else {
        botao.classList.remove('container__botao');
        botao.classList.add('container__botao-desabilitado');
    }
}

function reiniciar() {
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';
    document.getElementById('quantidade').value = '';
    document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>';

    habilitarBotao();
}