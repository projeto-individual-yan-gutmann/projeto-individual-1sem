var avaliacaoModel = require("../models/avaliacaoModel");

function gerarLink(req, res) {
    var idUsuario = Number(req.body.idUsuarioServer);

    if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
        res.status(400).send("Usuário inválido!");
        return;
    }

    // CRIACAO DO CODIGO
    var codigo = (Math.random().toString(16).slice(2) + Math.random().toString(16).slice(2)).slice(0, 16);

    avaliacaoModel.gerarLink(idUsuario, codigo)
        .then(function () {
            res.json({ codigo: codigo });
        })
        .catch(function (erro) {
            console.log(erro);
            console.log("\nHouve um erro ao gerar o link! Erro: ", erro.sqlMessage);
            if (erro.code == "ER_NO_REFERENCED_ROW_2") {
                res.status(400).send("Usuário não encontrado! Faça login de novo.");
            } else {
                res.status(500).json(erro.sqlMessage);
            }
        });
}

function buscarJogador(req, res) {
    var codigoLink = req.params.codigoLink;

    avaliacaoModel.buscarJogador(codigoLink)
        .then(function (resultado) {
            if (resultado.length == 1) {
                res.json({
                    nome: resultado[0].nome,
                    posicao: resultado[0].posicao
                });
            } else {
                res.status(404).send("Link de avaliação inválido ou já usado!");
            }
        })
        .catch(function (erro) {
            console.log(erro);
            console.log("\nHouve um erro ao buscar o jogador! Erro: ", erro.sqlMessage);
            res.status(500).json(erro.sqlMessage);
        });
}

function enviar(req, res) {
    var codigoLink = req.params.codigoLink;

    var saque = req.body.saqueServer;
    var recepcao = req.body.recepcaoServer;
    var levantamento = req.body.levantamentoServer;
    var ataque = req.body.ataqueServer;
    var bloqueio = req.body.bloqueioServer;
    var defesa = req.body.defesaServer;

    // VALIDACAO DE NOTA
    var notas = [saque, recepcao, levantamento, ataque, bloqueio, defesa];
    var notasValidas = true;
    for (var i = 0; i < notas.length; i++) {
        if (notas[i] === undefined || notas[i] === "" || notas[i] === null) {
            notasValidas = false;
        } else if (isNaN(Number(notas[i])) || Number(notas[i]) < 0 || Number(notas[i]) > 10 || Number(notas[i]) % 1 != 0) {
            notasValidas = false;
        }
    }

    if (!notasValidas) {
        res.status(400).send("Notas inválidas! Use números inteiros de 0 a 10.");
        return;
    }

    // USOU O LINK
    avaliacaoModel.usarLink(codigoLink)
        .then(function (resultadoUso) {
            if (resultadoUso.affectedRows != 1) {
                res.status(404).send("Este link é inválido ou já foi usado!");
                return;
            }

            // GRAVAR A AVALIACAO PARA O DONO
            return avaliacaoModel.enviar(codigoLink, Number(saque), Number(recepcao), Number(levantamento), Number(ataque), Number(bloqueio), Number(defesa))
                .then(function (resultado) {
                    res.json(resultado);
                });
        })
        .catch(function (erro) {
            console.log(erro);
            console.log(erro.sqlMessage);
            res.status(500).json(erro.sqlMessage);
        });
}

module.exports = {
    gerarLink,
    buscarJogador,
    enviar
};