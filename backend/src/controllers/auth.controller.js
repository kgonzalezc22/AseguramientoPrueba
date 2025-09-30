const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

exports.login = async (req, res) => {
  console.log('📥 Endpoint /login fue llamado');  

  const { correo, contraseña } = req.body;
  console.log('➡️ Datos recibidos:', correo, contraseña);

  try {
    const [rows] = await pool.query('SELECT * FROM usuarios WHERE correo = ?', [correo]);
    console.log('📊 Resultado de la DB:', rows);

    if (rows.length === 0) {
      console.log('❌ Usuario no encontrado');
      return res.status(404).json({ msg: 'Usuario no encontrado' });
    }

    const usuario = rows[0];
    console.log('✅ Usuario encontrado:', usuario);

    const isMatch = await bcrypt.compare(contraseña, usuario.contraseña);
    console.log('🔐 Contraseña coincide?', isMatch);

    if (!isMatch) {
      console.log('❌ Contraseña incorrecta');
      return res.status(401).json({ msg: 'Contraseña incorrecta' });
    }

    const token = jwt.sign(
      { id: usuario.id_usuario, rol: usuario.rol },
      'mi_clave_jwt_super_segura',
      { expiresIn: '8h' }
    );

    res.json({
      token,
      usuario: {
        id: usuario.id_usuario,
        nombre: usuario.nombre,
        rol: usuario.rol
      }
    });

    console.log('✅ Respuesta enviada al cliente');
  } catch (error) {
    console.error('❌ Error en login:', error);
    res.status(500).json({ msg: 'Error en el servidor' });
  }
};
