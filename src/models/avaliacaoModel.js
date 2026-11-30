var database = require("../database/config");

function gerarLink(idUsuario, codigo) {
    var instrucaoSql = `
        INSERT INTO linkAvaliacao (codigo, fkUsuario) VALUES ('${codigo}', ${idUsuario});
    `;
    return database.executar(instrucaoSql);
}

function buscarJogador(codigo) {
    var instrucaoSql = `
        SELECT u.nome, u.posicao
        FROM linkAvaliacao l
        JOIN usuario u ON u.idUsuario = l.fkUsuario
        WHERE l.codigo = '${codigo}' AND l.usado = 0;
    `;
    return database.executar(instrucaoSql);
}

function usarLink(codigo) {
    var instrucaoSql = `
        UPDATE linkAvaliacao SET usado = 1 WHERE codigo = '${codigo}' AND usado = 0;
    `;
    return database.executar(instrucaoSql);
}

function enviar(codigo, saque, recepcao, levantamento, ataque, bloqueio, defesa) {
    var instrucaoSql = `
        INSERT INTO avaliacao (fkUsuario, saque, recepcao, levantamento, ataque, bloqueio, defesa)
        SELECT fkUsuario, ${saque}, ${recepcao}, ${levantamento}, ${ataque}, ${bloqueio}, ${defesa}
        FROM linkAvaliacao
        WHERE codigo = '${codigo}';
    `;
    return database.executar(instrucaoSql);
}

module.exports = {
    gerarLink,
    buscarJogador,
    usarLink,
    enviar
};
