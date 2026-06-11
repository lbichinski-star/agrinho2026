/**
 * Lógica do Motor de Diagnóstico AgroSustentável
 */
function calcularDiretrizes() {
    // Captura dos Inputs do Utilizador
    const area = document.getElementById('areaProp').value;
    const bioma = document.getElementById('bioma').value;
    const atividade = document.getElementById('atividade').value;
    const desafio = document.getElementById('desafio').value;

    // Validação básica de segurança
    if (!area || !bioma || !atividade || !desafio) {
        alert("Por favor, preencha todos os campos do formulário para obter o diagnóstico.");
        return;
    }

    // Elementos de Output da Dom
    const resultadoDiv = document.getElementById('resultadoCalc');
    const txtReserva = document.getElementById('reservaLegal');
    const txtRecomendacao = document.getElementById('recomendacaoTecnica');
    const txtPratica = document.getElementById('praticaFuturo');

    // 1. Determinação da Meta de Conservação (Com base nas diretivas de Biomas)
    let percentualReserva = "20% (Regra Geral de Conservação)";
    if (bioma === "amazonia") {
        percentualReserva = "80% de Reserva Legal Obrigatória (Área de Proteção Máxima)";
    } else if (bioma === "cerrado") {
        percentualReserva = "35% de conservação da vegetação nativa local";
    } else if (bioma === "mata_atlantica") {
        percentualReserva = "20% (Prioridade para Restauro Hídrico e Corredores Biológicos)";
    }

    // 2. Processamento da Recomendação Prioritária (Cruzamento Atividade x Desafio)
    let recomendacaoFinal = "";
    if (desafio === "insumos") {
        if (atividade === "graos") {
            recomendacaoFinal = "Implementar mapeamento via satélite/drone e aplicação localizada de adubos em taxa variável (Agricultura de Precisão).";
        } else {
            recomendacaoFinal = "Substituição gradual de insumos químicos por biofertilizantes e controle biológico integrado.";
        }
    } else if (desafio === "solo") {
        if (atividade === "graos" || atividade === "policultura") {
            recomendacaoFinal = "Adoção imediata do Plantio Direto sobre a palhada e plano sistemático de Rotação de Culturas.";
        } else {
            recomendacaoFinal = "Divisão de pastagens em piquetes rotacionados (Manejo Voisin) para evitar a compactação do solo.";
        }
    } else if (desafio === "agua") {
        recomendacaoFinal = "Instalação de sensores IoT de monitorização da humidade do solo e migração para rega gota-a-gota automatizada.";
    }

    // 3. Sugestão Estratégica de Futuro
    let sugestaoFuturo = "Desenvolvimento de projetos para entrada no mercado de Créditos de Carbono.";
    if (atividade === "pecuaria") {
        sugestaoFuturo = "Conversão do modelo tradicional para o Sistema de Integração Lavoura-Pecuária-Floresta (ILPF) com foco em linhas de sombra.";
    } else if (atividade === "policultura" || atividade === "graos") {
        sugestaoFuturo = "Consorciação com plantas fixadoras de azoto e investimento em certificações de rastreabilidade verde.";
    }

    // Impressão dos dados na Interface do Utilizador
    txtReserva.innerText = percentualReserva;
    txtRecomendacao.innerText = recomendacaoFinal;
    txtPratica.innerText = sugestaoFuturo;

    // Torna a caixa de resultados visível e move o scroll até ela
    resultadoDiv.classList.remove('hidden');
    resultadoDiv.scrollIntoView({ behavior: 'smooth' });
}