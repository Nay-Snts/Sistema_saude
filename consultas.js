const express = require('express');
const router = express.Router();
const Consulta = require('../models/Consulta');
const Paciente = require('../models/Paciente');
const Medico = require('../models/Medico');

router.get('/', async (req, res) => {
  const consultas = await Consulta.findAll({
    include: [Paciente, Medico]
  });

  res.json(consultas);
});

router.post('/', async (req, res) => {
  const consulta = await Consulta.create(req.body);
  res.json(consulta);
});

module.exports = router;
