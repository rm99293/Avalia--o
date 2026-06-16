const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");

router.get("/", (req, res) => {
    res.render("pages/index", {listaErros: null, resultado: null, valores1: { nome: "" }, valores2: { cpf: "" }, compra: { compra: "" }});
});

router.post(
    "/classificar",

    body("nome").isLength({ min: 3 }).withMessage("Deve conter no mínimo 3 caracteres!"),

    body("cpf").isLength({ min: 11, max: 11 }).isNumeric().withMessage("Deve conter 11 dígitos numéricos!"),

    body("compra").isFloat({ min: 0.01 }).withMessage("Deve ser numérico e maior que 0!"),

    (req, res) => {

        const erros = validationResult(req);

        if (!erros.isEmpty()) {
            return res.render("pages/index", { listaErros: erros, resultado: null, valores1: { nome: req.body.nome }, valores2: { cpf: req.body.cpf }, compra: { compra: req.body.compra }
            });
        }

        const nome = req.body.nome;
        const cpf = req.body.cpf;
        const valorC = parseFloat(req.body.compra);

        let prcnt = 0;

        if (valorC <= 100) {
            prcnt = 2;
        } else if (valorC <= 500) {
            prcnt = 7;
        } else if (valorC <= 1500) {
            prcnt = 12;
        } else {
            prcnt = 18;
        }

        const desc = (valorC * prcnt) / 100;

        const final = valorC - desc;

        const objJson = {
            valores1: nome,
            valores2: cpf,
            compra: valorC,
            prcnt: prcnt,
            desc: desc,
            final: final
        };

        res.render("pages/index", { listaErros: null, resultado: objJson, valores1: { nome: nome }, valores2: { cpf: cpf }, compra: { compra: valorC }});
    }
);

module.exports = router;