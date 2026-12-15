
import { useEffect, useState } from "react";
import "./tablas.css";

function Pedidos() {
  const API = "https://paginadinamicaokuyasu.onrender.com/pedidos";
  const API_PRODUCTOS = "https://paginadinamicaokuyasu.onrender.com/productos";

  const [pedidos, setPedidos] = useState([]);
  const [productos, setProductos] = useState([]);
  const [nombreCliente, setNombreCliente] = useState("");
  const [idProducto, setIdProducto] = useState("");
  const [fechaPedido, setFechaPedido] = useState("");
  const [idEditar, setIdEditar] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const [idBuscar, setIdBuscar] = useState("");
  const [busquedaId, setBusquedaId] = useState("");

  // CONSULTAR PEDIDOS
  const obtenerPedidos = async () => {
    try {
      const respuesta = await fetch(API);

      if (!respuesta.ok) {
        throw new Error("No fue posible consultar los pedidos");
      }

      const datos = await respuesta.json();
      setPedidos(datos);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  // CONSULTAR PRODUCTOS
  const obtenerProductos = async () => {
    try {
      const respuesta = await fetch(API_PRODUCTOS);

      if (!respuesta.ok) {
        throw new Error("No fue posible consultar los productos");
      }

      const datos = await respuesta.json();
      setProductos(datos);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    obtenerPedidos();
    obtenerProductos();
  }, []);

  // LIMPIAR FORMULARIO
  const limpiarFormulario = () => {
    setNombreCliente("");
    setIdProducto("");
    setFechaPedido("");
    setIdEditar(null);
    setMensaje("");
  };

  // REGISTRAR O ACTUALIZAR PEDIDO
  const guardarPedido = async (e) => {
    e.preventDefault();

    const datos = {
      nombre_cliente: nombreCliente,
      id_producto: Number(idProducto),
      fecha_pedido: fechaPedido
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
        throw new Error(
          resultado.message || "No se pudo guardar el pedido"
        );
      }

      setMensaje(
        resultado.mensaje || "Operación realizada correctamente"
      );

      setError("");
      limpiarFormulario();
      await obtenerPedidos();

    } catch (err) {
      setError(err.message);
    }
  };

  // EDITAR PEDIDO
  const editarPedido = (pedido) => {
    setIdEditar(pedido.id_pedido);
    setNombreCliente(pedido.nombre_cliente);
    setIdProducto(String(pedido.id_producto));

    setFechaPedido(
      pedido.fecha_pedido
        ? String(pedido.fecha_pedido).slice(0, 10)
        : ""
    );

    setMensaje("");
    setError("");
  };

  // ELIMINAR PEDIDO
  const eliminarPedido = async (id) => {
    const confirmar = window.confirm(
      "¿Estás segura de eliminar este pedido?"
    );

    if (!confirmar) return;

    try {
      const respuesta = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.message || "No se pudo eliminar"
        );
      }

      setMensaje(
        resultado.mensaje || "Pedido eliminado correctamente"
      );

      setError("");
      await obtenerPedidos();

    } catch (err) {
      setError(err.message);
    }
  };

  // BUSCAR POR ID
  const buscarPedido = () => {
    setBusquedaId(idBuscar.trim());
  };

  // MOSTRAR TODOS
  const mostrarTodos = () => {
    setIdBuscar("");
    setBusquedaId("");
  };

  const pedidosFiltrados = pedidos.filter((pedido) =>
    busquedaId === "" ||
    String(pedido.id_pedido) === busquedaId
  );

  return (
    <section id="pedidos" className="admin-sakura">

      <div className="admin-sakura-contenido">

        <h2 className="admin-sakura-titulo">
          ♡ CRUD DE PEDIDOS ♡
        </h2>

        <p className="admin-sakura-descripcion">
          Administración de pedidos de Sakura Figures
        </p>

        {/* FORMULARIO */}
        <div className="formulario-sakura">

          <h3 className="subtitulo-sakura">
            {idEditar ? "Actualizar pedido" : "Registrar pedido"}
          </h3>

          <form onSubmit={guardarPedido}>

            <div className="campos-sakura">

              <div className="campo-sakura">
                <label>Nombre del cliente</label>

                <input
                  type="text"
                  value={nombreCliente}
                  onChange={(e) => setNombreCliente(e.target.value)}
                  placeholder="Ej. María López"
                  required
                />
              </div>

              <div className="campo-sakura">
                <label>Producto</label>

                <select
                  value={idProducto}
                  onChange={(e) => setIdProducto(e.target.value)}
                  required
                >
                  <option value="">Selecciona un producto</option>

                  {productos.map((producto) => (
                    <option
                      key={producto.id_producto}
                      value={producto.id_producto}
                    >
                      {producto.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <div className="campo-sakura">
                <label>Fecha del pedido</label>

                <input
                  type="date"
                  value={fechaPedido}
                  onChange={(e) => setFechaPedido(e.target.value)}
                  required
                />
              </div>

            </div>

            <div className="botones-formulario">

              <button
                type="submit"
                className="btn-guardar"
                disabled={productos.length === 0}
              >
                {idEditar ? "Actualizar pedido" : "Guardar pedido"}
              </button>

              <button
                type="button"
                onClick={limpiarFormulario}
                className="btn-limpiar"
              >
                Limpiar
              </button>

            </div>

            {productos.length === 0 && (
              <p className="aviso-productos">
                Primero debes registrar productos para poder crear pedidos.
              </p>
            )}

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

        {/* TABLA DE PEDIDOS */}
        <div className="tabla-contenedor">

          <h3 className="tabla-titulo">
            ♡ Lista de pedidos ♡
          </h3>

          {/* BUSCADOR */}
          <div className="tabla-buscador">

            <input
              type="number"
              min="1"
              value={idBuscar}
              onChange={(e) => setIdBuscar(e.target.value)}
              placeholder="Ingresa el ID del pedido"
            />

            <button
              type="button"
              onClick={buscarPedido}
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
                <th>Cliente</th>
                <th>Producto</th>
                <th>Fecha del pedido</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>

              {pedidosFiltrados.map((pedido) => (
                <tr key={pedido.id_pedido}>

                  <td>{pedido.id_pedido}</td>

                  <td>{pedido.nombre_cliente}</td>

                  <td>
                    {pedido.producto || `Producto ${pedido.id_producto}`}
                  </td>

                  <td>
                    {String(pedido.fecha_pedido).slice(0, 10)}
                  </td>

                  <td>
                    <div className="tabla-acciones">

                      <button
                        onClick={() => editarPedido(pedido)}
                        className="btn-sakura btn-editar"
                      >
                        Editar
                      </button>

                      <button
                        onClick={() => eliminarPedido(pedido.id_pedido)}
                        className="btn-sakura btn-eliminar"
                      >
                        Eliminar
                      </button>

                    </div>
                  </td>

                </tr>
              ))}

              {pedidosFiltrados.length === 0 && (
                <tr>
                  <td colSpan="5" className="tabla-vacia">
                    {busquedaId
                      ? "No se encontró ningún pedido con ese ID."
                      : "No hay pedidos registrados."}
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

export default Pedidos;
