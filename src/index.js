const player1 = {
    NOME: "Mario",
    VELOCIDADE: 4,
    MANOBRABILIDADE: 3,
    PODER: 3,
    PONTOS: 0
}

const player2 = {
    NOME: "Luigi",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 4,
    PONTOS: 0
}

function jogarDado() {
    return (Math.floor(Math.random() * 6) + 1);
}

function sortearModo() {
    let modo = Math.random();
    let resultado;

    switch (true) {
        case modo < 0.33:
            resultado = "RETA";
            break;
        case modo < 0.66:
            resultado = "CURVA";
            break;
        default:
            resultado = "CONFRONTO"
    }

    return resultado
}

function imprimeMessagem(personagemNome, dadoLado, resultadoDado, atributo) {
    console.log(`${personagemNome} 🎲 rolou um dado de ${dadoLado} ${resultadoDado} + ${atributo} = ${resultadoDado + atributo}`)
}

async function logicaDoGame(personagem1, personagem2) {
    for (let round = 1; round <= 5; round++) {
        console.log(`🏁 Rodada ${round}`);

        let bloco = sortearModo();
        console.log(`bloco: ${bloco}`);

        let resultadoDado1 = jogarDado();
        let resultadoDado2 = jogarDado();

        let totalPontos1 = 0;
        let totalPontos2 = 0;

        if (bloco === "RETA") {
            totalPontos1 = resultadoDado1 + personagem1.VELOCIDADE
            totalPontos2 = resultadoDado2 + personagem2.VELOCIDADE

            imprimeMessagem(
                personagem1.NOME,
                "velocidade",
                resultadoDado1,
                personagem1.VELOCIDADE
            )

            imprimeMessagem(
                personagem2.NOME,
                "velocidade",
                resultadoDado2,
                personagem2.VELOCIDADE
            )
        }

        if (bloco === "CURVA") {
            totalPontos1 = resultadoDado1 + personagem1.MANOBRABILIDADE
            totalPontos2 = resultadoDado2 + personagem2.MANOBRABILIDADE

            imprimeMessagem(
                personagem1.NOME,
                "manobrabilidade",
                resultadoDado1,
                personagem1.MANOBRABILIDADE
            )

            imprimeMessagem(
                personagem2.NOME,
                "manobrabilidade",
                resultadoDado2,
                personagem2.MANOBRABILIDADE
            )
        }

        if (bloco === "CONFRONTO") {
            totalPontos1 = resultadoDado1 + personagem1.PODER
            totalPontos2 = resultadoDado2 + personagem2.PODER

            console.log(`${personagem1.NOME} confrontou com ${personagem2.NOME}! 🥊`);

            imprimeMessagem(
                personagem1.NOME,
                "poder",
                resultadoDado1,
                personagem1.PODER
            )

            imprimeMessagem(
                personagem2.NOME,
                "poder",
                resultadoDado2,
                personagem2.PODER
            )

            if (totalPontos1 > totalPontos2 && personagem1.PONTOS > 0) {

                console.log(`${personagem1.NOME} venceu o confronto! ${personagem2.NOME} perdeu 1 ponto 🐢`);
                personagem2.PONTOS--;
            } else if (totalPontos2 > totalPontos1 && personagem2.PONTOS > 0) {
                console.log(`${personagem2.NOME} venceu o confronto! ${personagem1.NOME} perdeu 1 ponto 🐢`);
                personagem1.PONTOS--;
            }
            console.log(totalPontos1 === totalPontos2 ? "Confronto empatado! Nenhum ponto foi perdido" : "");
        }

        if (totalPontos1 > totalPontos2) {
            console.log(`${personagem1.NOME} marcou um ponto`);
            personagem1.PONTOS++
        } else if (totalPontos2 > totalPontos1) {
            console.log(`${personagem2.NOME} marcou um ponto`);
            personagem2.PONTOS++
        }

        console.log("------------------------------------------------------------------------");

    }
}

async function messagemVencedor(personagem1, personagem2) {
    console.log("Resultado final:");
    console.log(`${personagem1.NOME}: ${personagem1.PONTOS} ponto(s)`);
    console.log(`${personagem2.NOME}: ${personagem2.PONTOS} ponto(s)`);

    if (personagem1.PONTOS > personagem2.PONTOS)
        console.log(`\n${personagem1.NOME} venceu a corrida! Parabéns! 🏆`);
    else if (personagem2.PONTOS > personagem1.PONTOS)
        console.log(`\n${personagem2.NOME} venceu a corrida! Parabéns! 🏆`);
    else console.log("A corrida terminou em empate");
}

(async function main() {
    console.log(`🏁 Corrida entre ${player1.NOME} e ${player2.NOME} está começando...`);
    await logicaDoGame(player1, player2);
    await messagemVencedor(player1, player2);
})();

