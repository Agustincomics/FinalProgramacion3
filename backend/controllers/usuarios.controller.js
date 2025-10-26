import pool from '../config/db.js';

export const getUsuarios = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM usuarios');
        res.json(rows);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export const getUsuarioId = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query('SELECT * FROM usuarios WHERE id_usuario = ?', [id]);
        if (rows.lenght === 0) return res.status(404).json({ message: 'Usuario no encontrado' });
        res.json(rows[0]);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export const createUsuario = async (req, res) => {
    try {
        const {username, password, rol, estado_usuario, email} = req.body;    
        const [rows] = await pool.query('INSERT INTO usuarios (username, password, rol, estado_usuario, email) VALUES (?, ?, ?, ?, ?)',
        [username, password, rol, estado_usuario, email]);
        res.status(201).json({ id: rows.insertId, username, password, rol, estado_usuario, email});
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export const updateUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const { username, password, rol, estado_usuario, email } = req.body;
        const [rows] = await pool.query('UPDATE usuarios SET username = ?,password = ?, rol = ?, estado_usuario = ?, email = ? WHERE id_usuario = ?',
        [username, password, rol, estado_usuario, email, id]);
        if (rows.affectedRows === 0) return res.status(404).json({ message: 'Usuario no encontrado' });
        res.json({ message: 'Usuario actualizado' });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export const deleteUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query('DELETE FROM usuarios WHERE id_usuario = ?', [id]);
        if (rows.affectedRows === 0) return res.status(404).json({ message: 'Usuario no encontrado' });
        res.json({ message: 'Usuario eliminado' });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};