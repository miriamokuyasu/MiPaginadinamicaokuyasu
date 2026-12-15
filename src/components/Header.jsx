import { useState } from "react";
import "./Header.css";
import logo from "./imagenes/logo.jpg";

const opciones = [
  ["inicio", "Inicio"],
  ["nosotros", "Nosotros"],
  ["mision", "Misión y visión"],
  ["productos", "Productos"],
  ["galeria", "Galería"],
  ["clientes", "Clientes"],
  ["testimonios", "Testimonios"],
  ["contacto", "Contacto"],
  ["redes", "Redes sociales"],
  ["privacidad", "Privacidad"],
];

export default function Header({
  carrito = 0,
  seccionActiva,
  cambiarSeccion,
}) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [administracionAbierta, setAdministracionAbierta] = useState(false);

  function seleccionar(opcion) {
    cambiarSeccion(opcion);
    setMenuAbierto(false);
    setAdministracionAbierta(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <header className="header-tienda">
      <div className="header-superior">
        <div className="logo-tienda">
  <img
    src={logo}
    alt="Logo Sakura Figures"
    className="imagen-logo"
  />

  <div>
    <h1>Sakura Figures</h1>
    <p>Tu universo anime en miniatura</p>
  </div>
</div>

        <button
          className="menu-toggle"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label="Abrir o cerrar menú"
          aria-expanded={menuAbierto}
        >
          {menuAbierto ? "✕" : "☰"}
        </button>
      </div>

      <nav className={`menu-tienda ${menuAbierto ? "menu-abierto" : ""}`}>
        {opciones.map(([id, nombre]) => (
          <button
            key={id}
            className={seccionActiva === id ? "link-activo" : ""}
            onClick={() => seleccionar(id)}
          >
            {nombre === "🛒 Carrito" ? (
              <>
                🛒 Carrito{" "}
                <span className="contador-carrito">{carrito}</span>
              </>
            ) : (
              nombre
            )}
          </button>
        ))}

        {/* Menú de Administración */}
        <div className="administracion-menu">
          <button
            className={`boton-administracion ${
              administracionAbierta ? "link-activo" : ""
            }`}
            onClick={() => setAdministracionAbierta(!administracionAbierta)}
            aria-expanded={administracionAbierta}
          >
            Administración {administracionAbierta ? "▴" : "▾"}
          </button>

          {administracionAbierta && (
            <div className="submenu-administracion">
              <button
                className={
                  seccionActiva === "admin-productos" ? "link-activo" : ""
                }
                onClick={() => seleccionar("admin-productos")}
              >
                📦 Productos
              </button>

              <button
                className={
                  seccionActiva === "admin-pedidos" ? "link-activo" : ""
                }
                onClick={() => seleccionar("admin-pedidos")}
              >
                🛒 Pedidos
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}