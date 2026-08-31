const express = require('express');
const router = express.Router();
const Paciente = require('../models/Paciente');

router.get('/', async (req, res) => {
  const pacientes = await Paciente.findAll();
  res.json(pacientes);
});

router.post('/', async (req, res) => {
  const paciente = await Paciente.create(req.body);
  res.json(paciente);
});

module.exports = router;
