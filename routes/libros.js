
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR TODOS LOS LIBROS
router.get("/", (req, res) => {
    conexion.query("SELECT * FROM libros", (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al consultar libros",
                error: error.message
            });
        }

        res.json(resultados);
    });
});

// REGISTRAR UN LIBRO
router.post("/", (req, res) => {
    const { titulo, autor, editorial, isbn, precio, existencias } = req.body;

    const sql = `
        INSERT INTO libros
        (titulo, autor, editorial, isbn, precio, existencias)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    conexion.query(sql, [titulo, autor, editorial, isbn, precio, existencias], (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al registrar el libro",
                error: error.message
            });
        }

        res.status(201).json({
            mensaje: "Libro registrado correctamente",
            id: resultado.insertId
        });
    });
});

// ACTUALIZAR UN LIBRO
router.put("/:id", (req, res) => {
    const { titulo, autor, editorial, isbn, precio, existencias } = req.body;
    const { id } = req.params;

    const sql = `
        UPDATE libros
        SET titulo = ?, autor = ?, editorial = ?,
        isbn = ?, precio = ?, existencias = ?
        WHERE id = ?
    `;

    conexion.query(sql, [titulo, autor, editorial, isbn, precio, existencias, id], (error) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al actualizar el libro",
                error: error.message
            });
        }

        res.json({ mensaje: "Libro actualizado correctamente" });
    });
});

// ELIMINAR UN LIBRO
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    conexion.query("DELETE FROM libros WHERE id = ?", [id], (error) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al eliminar el libro",
                error: error.message
            });
        }

        res.json({ mensaje: "Libro eliminado correctamente" });
    });
});

module.exports = router;
