
import inicioimg from "../components/imagenes/inicioimg.jpg";



export default function Inicio() {
  return (
    <section id="inicio" className="inicio-tienda">
      <div className="inicio-contenido">
        <span className="etiqueta">
          Bienvenida a Sakura Figures
        </span>

        <h2>
          Encuentra tu personaje
          <span> favorito</span>
        </h2>

        <p>
          Descubre figuras de anime, personajes adorables y coleccionables
          que harán de tu espacio un pequeño mundo lleno de magia.
        </p>

        <a href="#productos" className="boton-rosa">
          Explorar productos
        </a>
      </div>

      <div className="inicio-imagen">
        <img
          src={inicioimg}
          alt="Colección de figuras de Sakura Figures"
        />
      </div>
    </section>
  );
}
