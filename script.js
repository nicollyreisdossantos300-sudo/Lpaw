// Elementos do DOM
const form = document.getElementById('form-conversor');
const selectCategoria = document.getElementById('categoria');
const inputValor = document.getElementById('valor-entrada');
const selectOrigem = document.getElementById('unidade-origem');
const selectDestino = document.getElementById('unidade-destino');
const spanErro = document.getElementById('mensagem-erro');
const textoResultado = document.getElementById('texto-resultado');
const btnLimpar = document.getElementById('btn-limpar');

// Configuração das unidades disponíveis
const unidadesPorCategoria = {
    temperatura: [
        { valor: 'C', nome: 'Celsius (°C)' },
        { valor: 'F', nome: 'Fahrenheit (°F)' },
        { valor: 'K', nome: 'Kelvin (K)' }
    ],
    comprimento: [
        { valor: 'm', nome: 'Metros (m)' },
        { valor: 'km', nome: 'Quilómetros (km)' },
        { valor: 'cm', nome: 'Centímetros (cm)' }
    ]
};

// Preenche os selects de origem e destino conforme a categoria
function atualizarUnidades() {
    const categoriaAtual = selectCategoria.value;
    const opcoes = unidadesPorCategoria[categoriaAtual];

    selectOrigem.innerHTML = '';
    selectDestino.innerHTML = '';

    opcoes.forEach((unidade, index) => {
        const optOrigem = new Option(unidade.nome, unidade.valor);
        const optDestino = new Option(unidade.nome, unidade.valor);
       
        selectOrigem.add(optOrigem);
        selectDestino.add(optDestino);

        // Seleciona a segunda opção por padrão no destino para evitar unidades iguais
        if (index === 1) {
            selectDestino.value = unidade.valor;
        }
    });

    limparFeedback();
}

// Limpa mensagens de erro e restaura o texto inicial
function limparFeedback() {
    spanErro.textContent = '';
    textoResultado.textContent = 'Insira um valor e clique em converter.';
}

// Valida os dados de entrada
function validarEntrada(valor, categoria, origem) {
    if (inputValor.value.trim() === '' || isNaN(valor)) {
        return 'Por favor, insira um número válido.';
    }

    if (categoria === 'comprimento' && valor < 0) {
        return 'Medidas de comprimento não podem ser negativas.';
    }

    if (categoria === 'temperatura') {
        if (origem === 'C' && valor < -273.15) return 'Temperatura abaixo do zero absoluto (-273,15 °C).';
        if (origem === 'F' && valor < -459.67) return 'Temperatura abaixo do zero absoluto (-459,67 °F).';
        if (origem === 'K' && valor < 0) return 'Kelvin não pode ser negativo.';
    }

    return '';
}

// Lógica de conversão matemática
function converterTemperatura(valor, origem, destino) {
    if (origem === destino) return valor;

    let celsius;
    if (origem === 'C') celsius = valor;
    else if (origem === 'F') celsius = (valor - 32) * (5 / 9);
    else if (origem === 'K') celsius = valor - 273.15;

    if (destino === 'C') return celsius;
    if (destino === 'F') return (celsius * 9 / 5) + 32;
    if (destino === 'K') return celsius + 273.15;
}

function converterComprimento(valor, origem, destino) {
    if (origem === destino) return valor;

    const fatoresParaMetros = {
        m: 1,
        km: 1000,
        cm: 0.01
    };

    const emMetros = valor * fatoresParaMetros[origem];
    return emMetros / fatoresParaMetros[destino];
}

// Evento de submissão do formulário
form.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const valor = parseFloat(inputValor.value);
    const categoria = selectCategoria.value;
    const origem = selectOrigem.value;
    const destino = selectDestino.value;

    const erro = validarEntrada(valor, categoria, origem);
    if (erro) {
        spanErro.textContent = erro;
        textoResultado.textContent = '---';
        return;
    }

    spanErro.textContent = '';
    let resultado;

    if (categoria === 'temperatura') {
        resultado = converterTemperatura(valor, origem, destino);
    } else {
        resultado = converterComprimento(valor, origem, destino);
    }

    // Formata para até 4 casas decimais, removendo zeros desnecessários
    const resultadoFormatado = Number(resultado.toFixed(4));
    textoResultado.textContent = `${valor} ${origem} = ${resultadoFormatado} ${destino}`;
});

// Eventos auxiliares
selectCategoria.addEventListener('change', atualizarUnidades);
inputValor.addEventListener('input', () => {
    if (spanErro.textContent !== '') spanErro.textContent = '';
});

btnLimpar.addEventListener('click', () => {
    inputValor.value = '';
    limparFeedback();
    inputValor.focus();
});

// Inicialização
atualizarUnidades();
