
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR TODOS LOS PRODUCTOS
router.get("/", (req, res) => {
  conexion.query("SELECT * FROM productos", (error, resultados) => {
    if (error) {
      return res.status(500).json(error);
    }
    res.json(resultados);
  });
});

// REGISTRAR UN PRODUCTO
router.post("/", (req, res) => {
  const { nombre, precio, fecha_ingreso } = req.body;

  const sql = "INSERT INTO productos (nombre, precio, fecha_ingreso) VALUES (?, ?, ?)";

  conexion.query(sql, [nombre, precio, fecha_ingreso], (error, resultado) => {
    if (error) {
      return res.status(500).json(error);
    }

    res.json({
      mensaje: "Producto registrado correctamente",
      id: resultado.insertId
    });
  });
});

// ACTUALIZAR UN PRODUCTO
router.put("/:id", (req, res) => {
  const { nombre, precio, fecha_ingreso } = req.body;
  const { id } = req.params;

  const sql = "UPDATE productos SET nombre = ?, precio = ?, fecha_ingreso = ? WHERE id_producto = ?";

  conexion.query(sql, [nombre, precio, fecha_ingreso, id], (error) => {
    if (error) {
      return res.status(500).json(error);
    }

    res.json({
      mensaje: "Producto actualizado correctamente"
    });
  });
});

// ELIMINAR UN PRODUCTO
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  conexion.query("DELETE FROM productos WHERE id_producto = ?", [id], (error) => {
    if (error) {
      return res.status(500).json(error);
    }

    res.json({
      mensaje: "Producto eliminado correctamente"
    });
  });
});

module.exports = router;
