
import sakuraharunons from "../components/imagenes/sakuraharunons.jpg";
import kujojotaro from "../components/imagenes/kujojotaro.jpg";
import sakuraharunotl from "../components/imagenes/sakuraharunotl.jpg";
import mista1 from "../components/imagenes/mista1.jpg";

const productos = [
  {
    id: 1,
    nombre: "Figura Sakura Haruno",
    precio: 950,
    imagen: sakuraharunons,
    fecha: "2026-11-26",
  },
  {
    id: 2,
    nombre: "Figura Jotaro kujo",
    precio: 1520,
    imagen: kujojotaro,
    fecha: "2026-11-26",
  },
  {
    id: 3,
    nombre: "Figura Sakura Haruno",
    precio: 980,
    imagen: sakuraharunotl,
    fecha: "2026-11-26",
  },
  {
    id: 4,
    nombre: "Figura Mista",
    precio: 1150,
    imagen: mista1,
    fecha: "2026-11-26",
  },
];

export { productos };

export default function Servicioyproductos({ agregarCarrito }) {
  return (
    <section id="productos" className="seccion-tienda">
      <h2>♡ Nuestros productos ♡</h2>

      <p className="texto-seccion">
        Encuentra figuras de tus personajes favoritos.
      </p>

      <div className="productos-grid">
        {productos.map((producto) => (
          <article className="producto-card" key={producto.id}>
            <img
              src={producto.imagen}
              alt={producto.nombre}
            />

            <div className="producto-info">
              <h3>{producto.nombre}</h3>

              <p className="precio">
                ${producto.precio} MXN
              </p>

              <button
                className="boton-rosa"
                onClick={() => agregarCarrito(producto)}
              >
                Agregar al carrito ♡
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
