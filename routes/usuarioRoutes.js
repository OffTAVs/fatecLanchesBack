const express = require('express');
const router = express.Router();
const controller = require('../controllers/usuarioController');

const jwt = require('jsonwebtoken'); // FALTAVA
const Usuario = require('../models/Usuario'); // FALTAVA

router.post('/registrar', controller.registrar);
router.post('/login', controller.login);

// Rota para pegar dados do usuário logado
router.get('/me', async (req, res) => {   // ← Tem que ser apenas '/me'
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ erro: 'Token não fornecido' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const usuario = await Usuario.findById(decoded.id)
      .select('-senhaHash -__v');

    if (!usuario) return res.status(404).json({ erro: 'Usuário não encontrado' });

    res.json(usuario);
  } catch (err) {
    console.error(err);
    res.status(401).json({ erro: 'Token inválido ou expirado' });
  }
});


module.exports = router;