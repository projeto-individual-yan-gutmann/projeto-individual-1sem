var database = require("../database/config");

function buscarPerfil(idUsuario) {
    var instrucaoSql = `
        SELECT nome, posicao FROM usuario WHERE idUsuario = '${idUsuario}';
    `;
    return database.executar(instrucaoSql);
}

function buscarResumo(idUsuario) {
    var instrucaoSql = `
        SELECT
            COUNT(*) AS qtdAvaliacoes,
            ROUND(AVG((saque + recepcao + levantamento + ataque + bloqueio + defesa) / 6), 1) AS mediaGeral,
            ROUND(AVG(saque), 1) AS saque,
            ROUND(AVG(recepcao), 1) AS recepcao,
            ROUND(AVG(levantamento), 1) AS levantamento,
            ROUND(AVG(ataque), 1) AS ataque,
            ROUND(AVG(bloqueio), 1) AS bloqueio,
            ROUND(AVG(defesa), 1) AS defesa
        FROM avaliacao
        WHERE fkUsuario = '${idUsuario}';
    `;

    return database.executar(instrucaoSql);
}

function buscarEvolucao(idUsuario) {
    var instrucaoSql = `
        SELECT
            YEAR(dtAvaliacao) AS ano,
            MONTH(dtAvaliacao) AS mes,
            ROUND(AVG((saque + recepcao + levantamento + ataque + bloqueio + defesa) / 6), 1) AS media
        FROM avaliacao
        WHERE fkUsuario = '${idUsuario}'
        GROUP BY YEAR(dtAvaliacao), MONTH(dtAvaliacao)
        ORDER BY ano, mes;
    `;
    return database.executar(instrucaoSql);
}

module.exports = {
    buscarPerfil,
    buscarResumo,
    buscarEvolucao
};