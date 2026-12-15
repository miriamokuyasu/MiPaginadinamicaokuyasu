
import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Inicio from "./pages/Inicio";
import Sobrenosotros from "./pages/Sobrenosotros";
import Misionvision from "./pages/Misionvision";
import Servicioyproductos from "./pages/Servicioyproductos";
import Galeria from "./pages/Galeria";
import Clientes from "./pages/Clientes";
import Testimonios from "./pages/Testimonios";
import Contacto from "./pages/Contacto";
import Redessociales from "./pages/Redessociales";
import Avisosdepriv from "./pages/Avisosdepriv";
import Productos from "./pages/Productos";
import Pedidos from "./pages/Pedidos";

import "./App.css";

export default function App() {
  const [carrito, setCarrito] = useState([]);
  const [seccionActiva, setSeccionActiva] = useState("inicio");

  function agregarCarrito(producto) {
    setCarrito((actual) => [...actual, producto]);
    alert(`${producto.nombre} se agregó al carrito ♡`);
  }

  function cambiarSeccion(seccion) {
    setSeccionActiva(seccion);
  }

  function mostrarCarrito() {
    return (
      <section className="carrito-seccion">
        <h2>♡ Tu carrito ♡</h2>

        {carrito.length === 0 ? (
          <p>Tu carrito está vacío </p>
        ) : (
          <>
            {carrito.map((producto, index) => (
              <div className="carrito-item" key={index}>
                <span>{producto.nombre}</span>
                <span>${producto.precio} MXN</span>
              </div>
            ))}

            <h3>
              Total: $
              {carrito.reduce(
                (total, producto) => total + producto.precio,
                0
              )}{" "}
              MXN
            </h3>

            <button
              className="boton-rosa"
              onClick={() => setCarrito([])}
            >
              Vaciar carrito
            </button>
          </>
        )}
      </section>
    );
  }

  function mostrarSeccion() {
    switch (seccionActiva) {
      case "inicio":
        return <Inicio />;

      case "nosotros":
        return <Sobrenosotros />;

      case "mision":
        return <Misionvision />;

      case "productos":
        return <Servicioyproductos agregarCarrito={agregarCarrito} />;

      case "galeria":
        return <Galeria />;

      case "clientes":
        return <Clientes />;

      case "testimonios":
        return <Testimonios />;

      case "contacto":
        return <Contacto />;

      case "redes":
        return <Redessociales />;

      case "privacidad":
        return <Avisosdepriv />;

      case "admin-productos":
        return <Productos />;

      case "admin-pedidos":
        return <Pedidos />;

      default:
        return <Inicio />;
    }
  }

  return (
    <>
      <Header
        carrito={carrito.length}
        seccionActiva={seccionActiva}
        cambiarSeccion={cambiarSeccion}
      />

      <main className="contenido-principal">
        {mostrarSeccion()}
      </main>

      <Footer />
    </>
  );
}
