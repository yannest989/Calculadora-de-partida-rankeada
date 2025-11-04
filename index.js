
function quantidadeDePartidas(vitorias, derrotas) {
    // Calcular o saldo
    let saldoDaRankeada = vitorias - derrotas;
    let nivelDaRankeada;

    // Definir o nível com base nas vitórias
    if (vitorias < 11) {
        nivelDaRankeada = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivelDaRankeada = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivelDaRankeada = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivelDaRankeada = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivelDaRankeada = "Platina";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivelDaRankeada = "Lendário";
    } else if (vitorias >= 101) {
        nivelDaRankeada = "Imortal";
    }

    // Mostrar o resultado
     console.log(`O herói tem um saldo de ${saldoDaRankeada} e está no nível ${nivelDaRankeada}.`);
}

    // chamar a função
     quantidadeDePartidas(101, 0);
