const express = require('express');
const router = express.Router();
const Medico = require('../models/Medico');

router.get('/', async (req, res) => {
  const medicos = await Medico.findAll();
  res.json(medicos);
});

router.post('/', async (req, res) => {
  const medico = await Medico.create(req.body);
  res.json(medico);
});

module.exports = router;
