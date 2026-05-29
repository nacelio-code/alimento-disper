// Aguarda o carregamento do documento
document.addEventListener("DOMContentLoaded", () => {
    
    const btnCalcular = document.getElementById("btn-calcular");
    const selectAlimento = document.getElementById("alimento");
    const inputQuantidade = document.getElementById("quantidade");
    const divResultado = document.getElementById("resultado");
    const textoResultado = document.getElementById("texto-resultado");

    btnCalcular.addEventListener("click", () => {
        // Pega a pegada hídrica por quilo (valor do select)
        const pegadaPorKg = parseFloat(selectAlimento.value);
        // Pega a quantidade digitada pelo usuário
        const quantidade = parseFloat(inputQuantidade.value);

        // Validação simples
        if (isNaN(quantidade) || quantidade <= 0) {
            alert("Por favor, insira uma quantidade válida maior que zero.");
            return;
        }

        // Calcula o total de água gasta
        const totalAgua = Math.round(pegadaPorKg * quantidade);

        // Formata os números para o padrão brasileiro
        const qtdFormatada = quantidade.toLocaleString('pt-BR');
        const aguaFormatada = totalAgua.toLocaleString('pt-BR');
        
        // Pega o nome do alimento selecionado
        const nomeAlimento = selectAlimento.options[selectAlimento.selectedIndex].text.split(" de ")[1];

        // Atualiza e exibe o resultado na tela
        textoResultado.innerHTML = `Desperdiçar <strong>${qtdFormatada}kg</strong> de <strong>${nomeAlimento}</strong> equivale a jogar fora cerca de <strong>${aguaFormatada} litros</strong> de água potável utilizada em toda a sua cadeia de produção!`;
        
        // Remove a classe 'hidden' para o resultado aparecer com efeito
        divResultado.classList.remove("hidden");
    });
});