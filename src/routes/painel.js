var express = require("express");
var router = express.Router();

var painelController = require("../controllers/painelController");

router.get("/:idUsuario", function (req, res) {
    painelController.buscarPainel(req, res);
});

module.exports = router;
