const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
  nome: String,
  email: { type: String, unique: true },
  senhaHash: String,
  foto: String, // Campo para armazenar a URL da foto
  // Adicionando o papel do usuário
  role: { 
    type: String, 
    enum: ['CLIENTE', 'ADMIN_UNIDADE'], 
    default: 'CLIENTE' 
  }
});

module.exports = mongoose.model('Usuario', usuarioSchema);