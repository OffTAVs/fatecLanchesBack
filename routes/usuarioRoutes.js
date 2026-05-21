const express = require('express');
const router = express.Router();
const controller = require('../controllers/usuarioController');
const auth = require('../middleware/authMiddleware');
const Usuario = require('../models/Usuario');

router.post('/registrar', controller.registrar);
router.post('/login', controller.login);

// Rota para pegar dados do usuário logado
router.get('/me', auth, async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.usuarioId)
      .select('-senhaHash -__v');

    if (!usuario) return res.status(404).json({ erro: 'Usuário não encontrado' });

    res.json(usuario);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao buscar usuário' });
  }
});

module.exports = router;