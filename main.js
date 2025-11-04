// --- 1. Troca de Abas (Mantendo a funcionalidade base) ---
const botoes = document.querySelectorAll(".botao");
const textos = document.querySelectorAll(".aba-conteudo");

for (let i = 0; i < botoes.length; i++) {
    botoes[i].onclick = function () {

        for (let j = 0; j < botoes.length; j++) {
            botoes[j].classList.remove("ativo");
            textos[j].classList.remove("ativo");
        }

        botoes[i].classList.add("ativo");
        textos[i].classList.add("ativo");
    }
}

// --- 2. Variáveis e Função de Cálculo de Idade do Lançamento ---
const contadores = document.querySelectorAll(".ficha-tecnica .review-nota + p"); // Alvo modificado para refletir o novo HTML, ou use uma classe específica.
// Assumindo que você adicionaria uma div com a classe "info-lancamento" em cada aba:
const infoLancamento = document.querySelectorAll(".info-lancamento");

// Datas de Lançamento (baseadas no contexto de mídia)
const datasLancamento = [
    new Date("2007-03-27T00:00:00"), // O Nome do Vento
    new Date("2021-10-22T00:00:00"), // Duna
    new Date("2022-02-25T00:00:00"), // Elden Ring
    new Date("2020-10-23T00:00:00")  // The Queen's Gambit
];


// Loop para aplicar o cálculo em todas as abas
for (let i = 0; i < infoLancamento.length; i++) {
    infoLancamento[i].textContent = calculaTempoDesdeLancamento(datasLancamento[i]);
}


/**
 * Calcula há quanto tempo um item foi lançado em dias, meses e anos.
 * @param {Date} dataLancamento - A data de lançamento do item.
 * @returns {string} Uma string formatada com o tempo decorrido.
 */
function calculaTempoDesdeLancamento(dataLancamento) {
    const tempoAtual = new Date();
    const tempoDecorridoMs = tempoAtual - dataLancamento;
    
    // Constantes de tempo aproximadas (assumindo 365.25 dias/ano e 30.44 dias/mês)
    const msPorDia = 1000 * 60 * 60 * 24;
    const msPorMes = msPorDia * 30.44;
    const msPorAno = msPorDia * 365.25;

    let anos = Math.floor(tempoDecorridoMs / msPorAno);
    let meses = Math.floor((tempoDecorridoMs % msPorAno) / msPorMes);
    let dias = Math.floor((tempoDecorridoMs % msPorMes) / msPorDia);

    let resultado = "Lançado há: ";
    if (anos > 0) {
        resultado += `${anos} ano${anos > 1 ? 's' : ''}, `;
    }
    if (meses > 0) {
        resultado += `${meses} mese${meses > 1 ? 's' : ''} e `;
    }
    resultado += `${dias} dia${dias > 1 ? 's' : ''}.`;
    
    return resultado;
}