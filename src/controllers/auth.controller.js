const db = require('../../backend/db');

// Registro
exports.register = (req, res) => {

    const { nombre, email, password } = req.body;

    if (!nombre || !email || !password) {
        return res.status(400).json({
            error: 'Todos los campos son obligatorios.'
        });
    }

    const verificarUsuario = `
        SELECT * FROM usuarios
        WHERE email = ?
    `;

    db.query(verificarUsuario, [email], (err, results) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (results.length > 0) {
            return res.status(409).json({
                error: 'El correo ya está registrado.'
            });
        }

        const insertarUsuario = `
            INSERT INTO usuarios(nombre, email, password)
            VALUES (?, ?, ?)
        `;

        db.query(
            insertarUsuario,
            [nombre, email, password],
            (err, result) => {

                if (err) {
                    return res.status(500).json({
                        error: err.message
                    });
                }

                res.status(201).json({
                    message: 'Usuario registrado correctamente.',
                    id: result.insertId
                });
            }
        );
    });
};

// Login
exports.login = (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            error: 'Correo y contraseña requeridos.'
        });
    }

    const sql = `
        SELECT *
        FROM usuarios
        WHERE email = ?
    `;

    db.query(sql, [email], (err, results) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (results.length === 0) {
            return res.status(401).json({
                error: 'Usuario no encontrado.'
            });
        }

        const user = results[0];

        if (user.password !== password) {
            return res.status(401).json({
                error: 'Contraseña incorrecta.'
            });
        }

        res.status(200).json({
            message: 'Login exitoso.',
            user: {
                id: user.id_usuario,
                nombre: user.nombre,
                email: user.email
            }
        });

    });

};