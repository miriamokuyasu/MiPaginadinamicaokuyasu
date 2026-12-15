
import { useEffect, useState } from "react";
import "./tablas.css";

function Productos() {
  const API = "https://paginadinamicaokuyasu.onrender.com/productos";

  const [productos, setProductos] = useState([]);
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [fechaIngreso, setFechaIngreso] = useState("");
  const [idEditar, setIdEditar] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const [idBuscar, setIdBuscar] = useState("");
  const [busquedaId, setBusquedaId] = useState("");

  // CONSULTAR PRODUCTOS
  const obtenerProductos = async () => {
    try {
      const respuesta = await fetch(API);

      if (!respuesta.ok) {
        throw new Error("No fue posible consultar los productos");
      }

      const datos = await respuesta.json();
      setProductos(datos);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    obtenerProductos();
  }, []);

  // LIMPIAR FORMULARIO
  const limpiarFormulario = () => {
    setNombre("");
    setPrecio("");
    setFechaIngreso("");
    setIdEditar(null);
    setMensaje("");
  };

  // REGISTRAR O ACTUALIZAR
  const guardarProducto = async (e) => {
    e.preventDefault();

    const datos = {
      nombre,
      precio: Number(precio),
      fecha_ingreso: fechaIngreso
    };

    try {
      const url = idEditar ? `${API}/${idEditar}` : API;
      const metodo = idEditar ? "PUT" : "POST";

      const respuesta = await fetch(url, {
        method: metodo,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(resultado.message || "No se pudo guardar el producto");
      }

      setMensaje(resultado.mensaje || "Operación realizada correctamente");
      setError("");
      limpiarFormulario();
      await obtenerProductos();
    } catch (err) {
      setError(err.message);
    }
  };

  // EDITAR
  const editarProducto = (producto) => {
    setIdEditar(producto.id_producto);
    setNombre(producto.nombre);
    setPrecio(producto.precio);

    setFechaIngreso(
      producto.fecha_ingreso
        ? String(producto.fecha_ingreso).slice(0, 10)
        : ""
    );

    setMensaje("");
    setError("");
  };

  // ELIMINAR
  const eliminarProducto = async (id) => {
    const confirmar = window.confirm(
      "¿Estás segura de eliminar este producto?"
    );

    if (!confirmar) return;

    try {
      const respuesta = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(resultado.message || "No se pudo eliminar");
      }

      setMensaje(resultado.mensaje || "Producto eliminado correctamente");
      setError("");
      await obtenerProductos();
    } catch (err) {
      setError(err.message);
    }
  };

  // BUSCAR POR ID
  const buscarProducto = () => {
    setBusquedaId(idBuscar.trim());
  };

  // MOSTRAR TODOS
  const mostrarTodos = () => {
    setIdBuscar("");
    setBusquedaId("");
  };

  const productosFiltrados = productos.filter((producto) =>
    busquedaId === "" ||
    String(producto.id_producto) === busquedaId
  );

  return (
    <section className="admin-sakura">

      <div className="admin-sakura-contenido">

        <h2 className="admin-sakura-titulo">
          ♡ CRUD DE PRODUCTOS ♡
        </h2>

        <p className="admin-sakura-descripcion">
          Administración de productos de Sakura Figures
        </p>

        {/* FORMULARIO */}
        <div className="formulario-sakura">

          <h3 className="subtitulo-sakura">
            {idEditar ? "Actualizar producto" : "Registrar producto"}
          </h3>

          <form onSubmit={guardarProducto}>

            <div className="campos-sakura">

              <div className="campo-sakura">
                <label>Nombre del producto</label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej. Figura de Sakura"
                  required
                />
              </div>

              <div className="campo-sakura">
                <label>Precio</label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={precio}
                  onChange={(e) => setPrecio(e.target.value)}
                  placeholder="Ej. 450"
                  required
                />
              </div>

              <div className="campo-sakura">
                <label>Fecha de ingreso</label>
                <input
                  type="date"
                  value={fechaIngreso}
                  onChange={(e) => setFechaIngreso(e.target.value)}
                  required
                />
              </div>

            </div>

            <div className="botones-formulario">

              <button type="submit" className="btn-guardar">
                {idEditar ? "Actualizar producto" : "Guardar producto"}
              </button>

              <button
                type="button"
                onClick={limpiarFormulario}
                className="btn-limpiar"
              >
                Limpiar
              </button>

            </div>
          </form>
        </div>

        {/* MENSAJES */}
        {mensaje && (
          <div className="mensaje-sakura">
            {mensaje}
          </div>
        )}

        {error && (
          <div className="error-sakura">
            {error}
          </div>
        )}

        {/* TABLA */}
        <div className="tabla-contenedor">

          <h3 className="tabla-titulo">
            ♡ Lista de productos ♡
          </h3>

          {/* BUSCADOR */}
          <div className="tabla-buscador">

            <input
              type="number"
              min="1"
              value={idBuscar}
              onChange={(e) => setIdBuscar(e.target.value)}
              placeholder="Ingresa el ID del producto"
            />

            <button
              type="button"
              onClick={buscarProducto}
              className="btn-sakura btn-buscar"
            >
              Buscar por ID
            </button>

            <button
              type="button"
              onClick={mostrarTodos}
              className="btn-sakura btn-todos"
            >
              Mostrar todos
            </button>

          </div>

          <table className="tabla-sakura">

            <thead>
              <tr>
                <th>ID</th>
                <th>Producto</th>
                <th>Precio</th>
                <th>Fecha de ingreso</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>

              {productosFiltrados.map((producto) => (
                <tr key={producto.id_producto}>

                  <td>{producto.id_producto}</td>

                  <td>{producto.nombre}</td>

                  <td>${producto.precio}</td>

                  <td>
                    {String(producto.fecha_ingreso).slice(0, 10)}
                  </td>

                  <td>
                    <div className="tabla-acciones">

                      <button
                        onClick={() => editarProducto(producto)}
                        className="btn-sakura btn-editar"
                      >
                        Editar
                      </button>

                      <button
                        onClick={() => eliminarProducto(producto.id_producto)}
                        className="btn-sakura btn-eliminar"
                      >
                        Eliminar
                      </button>

                    </div>
                  </td>

                </tr>
              ))}

              {productosFiltrados.length === 0 && (
                <tr>
                  <td colSpan="5" className="tabla-vacia">
                    {busquedaId
                      ? "No se encontró ningún producto con ese ID."
                      : "No hay productos registrados."}
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
}

export default Productos;
