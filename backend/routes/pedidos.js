
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR TODOS LOS PEDIDOS
router.get("/", (req, res) => {
  const sql = `
    SELECT pedidos.*, productos.nombre AS producto
    FROM pedidos
    INNER JOIN productos
    ON pedidos.id_producto = productos.id_producto
  `;

  conexion.query(sql, (error, resultados) => {
    if (error) {
      return res.status(500).json(error);
    }
    res.json(resultados);
  });
});

// REGISTRAR UN PEDIDO
router.post("/", (req, res) => {
  const { nombre_cliente, id_producto, fecha_pedido } = req.body;

  const sql = "INSERT INTO pedidos (nombre_cliente, id_producto, fecha_pedido) VALUES (?, ?, ?)";

  conexion.query(sql, [nombre_cliente, id_producto, fecha_pedido], (error, resultado) => {
    if (error) {
      return res.status(500).json(error);
    }

    res.json({
      mensaje: "Pedido registrado correctamente",
      id: resultado.insertId
    });
  });
});

// ACTUALIZAR UN PEDIDO
router.put("/:id", (req, res) => {
  const { nombre_cliente, id_producto, fecha_pedido } = req.body;
  const { id } = req.params;

  const sql = "UPDATE pedidos SET nombre_cliente = ?, id_producto = ?, fecha_pedido = ? WHERE id_pedido = ?";

  conexion.query(sql, [nombre_cliente, id_producto, fecha_pedido, id], (error) => {
    if (error) {
      return res.status(500).json(error);
    }

    res.json({
      mensaje: "Pedido actualizado correctamente"
    });
  });
});

// ELIMINAR UN PEDIDO
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  conexion.query("DELETE FROM pedidos WHERE id_pedido = ?", [id], (error) => {
    if (error) {
      return res.status(500).json(error);
    }

    res.json({
      mensaje: "Pedido eliminado correctamente"
    });
  });
});

module.exports = router;
