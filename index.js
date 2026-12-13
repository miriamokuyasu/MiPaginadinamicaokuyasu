
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const conexion = require("./config/db");

// Importar rutas
const productosRoutes = require("./routes/productos");
const pedidosRoutes = require("./routes/pedidos");

const app = express();

// Configuración
app.use(cors());
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.send("Backend de mi tienda Sakura Figures funcionando correctamente");
});

// Rutas de la API
app.use("/productos", productosRoutes);
app.use("/pedidos", pedidosRoutes);

// Puerto del servidor
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
