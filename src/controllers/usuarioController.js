var usuarioModel = require("../models/usuarioModel");

function autenticar(req, res) {
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;

    if (email == undefined || email == "") {
        res.status(400).send("Digite seu e-mail!");
    } else if (senha == undefined || senha == "") {
        res.status(400).send("Digite sua senha!");
    } else {

        usuarioModel.autenticar(email, senha)
            .then(
                function (resultadoAutenticar) {
                    console.log(`\nResultados encontrados: ${resultadoAutenticar.length}`);

                    if (resultadoAutenticar.length == 1) {
                        res.json({
                            id: resultadoAutenticar[0].idUsuario,
                            nome: resultadoAutenticar[0].nome,
                            email: resultadoAutenticar[0].email,
                            posicao: resultadoAutenticar[0].posicao
                        });
                    } else {
                        res.status(403).send("E-mail e/ou senha inválido(s)");
                    }
                }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log(erro.sqlMessage);
                    res.status(500).json(erro.sqlMessage);
                }
            );
    }
}

function cadastrar(req, res) {
    var nome = req.body.nomeServer;
    var email = req.body.emailServer;
    var posicao = req.body.posicaoServer;
    var senha = req.body.senhaServer;

    if (nome == undefined || nome == "") {
        res.status(400).send("Digite seu nome!");
    } else if (email == undefined || email == "") {
        res.status(400).send("Digite seu e-mail!");
    } else if (posicao == undefined || posicao == "") {
        res.status(400).send("Escolha uma posição!");
    } else if (senha == undefined || senha == "") {
        res.status(400).send("Digite sua senha!");
    } else {

        usuarioModel.cadastrar(nome, email, senha, posicao)
            .then(
                function (resultado) {
                    res.json(resultado);
                }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log(erro.sqlMessage);
                        res.status(500).json(erro.sqlMessage);
                    
                }
            );
    }
}

module.exports = {
    autenticar,
    cadastrar
}
