import pool from '../config/db.js';

export const getCategorias = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM categorias');
        res.json(rows);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export const getCategoriaId = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query('SELECT * FROM categorias WHERE id_categoria = ?', [id]);
        if (rows.lenght === 0) return res.status(404).json({ message: 'Categoria no encontrada' });
        res.json(rows[0]);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export const createCategoria = async (req, res) => {
    try {
        const {nombre} = req.body;    
        const [rows] = await pool.query('INSERT INTO categorias (nombre) VALUES (?)',
        [nombre]);
        res.status(201).json({ id: rows.insertId, nombre});
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export const updateCategoria = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre } = req.body;
        const [rows] = await pool.query('UPDATE categorias SET nombre = ? WHERE id_categoria = ?',
        [nombre, id]);
        if (rows.affectedRows === 0) return res.status(404).json({ message: 'categoria no encontrada' });
        res.json({ message: 'Categoria actualizada' });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export const deleteCategoria = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query('DELETE FROM categorias WHERE id_categoria = ?', [id]);
        if (rows.affectedRows === 0) return res.status(404).json({ message: 'Categoria no encontrada' });
        res.json({ message: 'Categoria eliminada' });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};