var painelModel = require("../models/painelModel");

function buscarPainel(req, res) {
    var idUsuario = req.params.idUsuario;

    painelModel.buscarPerfil(idUsuario)
        .then(function (perfil) {
            if (perfil.length == 0) {
                res.status(404).send("Usuário não encontrado!");
                return;
            }

            return painelModel.buscarResumo(idUsuario)
                .then(function (resumo) {
                            return painelModel.buscarEvolucao(idUsuario)
                                .then(function (linhas) {

                                    var evolucao = [];
                                    for (var i = 0; i < linhas.length; i++) {
                                        evolucao.push({ ano: linhas[i].ano, mes: linhas[i].mes, media: Number(linhas[i].media) });
                                    }
                                    

                                    res.json({
                                        nome: perfil[0].nome,
                                        posicao: perfil[0].posicao,
                                        qtdAvaliacoes: resumo[0].qtdAvaliacoes,
                                        mediaGeral: Number(resumo[0].mediaGeral),
                                        radar: {
                                            saque: Number(resumo[0].saque),
                                            recepcao: Number(resumo[0].recepcao),
                                            levantamento: Number(resumo[0].levantamento),
                                            ataque: Number(resumo[0].ataque),
                                            bloqueio: Number(resumo[0].bloqueio),
                                            defesa: Number(resumo[0].defesa)
                                        },
                                        evolucao: evolucao
                                    });
                                });
                        });
                })


        .catch(function (erro) {
            console.log(erro);
            console.log(erro.sqlMessage);
            res.status(500).json(erro.sqlMessage);
        });
}

module.exports = {
    buscarPainel
}