var express = require("express");
var router = express.Router();

var avaliacaoController = require("../controllers/avaliacaoController");

router.post("/gerar-link", function (req, res) {
    avaliacaoController.gerarLink(req, res);
});

router.get("/jogador/:codigoLink", function (req, res) {
    avaliacaoController.buscarJogador(req, res);
});

router.post("/enviar/:codigoLink", function (req, res) {
    avaliacaoController.enviar(req, res);
});

module.exports = router;
