
import kawaii from "../components/imagenes/kawaii.jpg";
import figuras from "../components/imagenes/figuras.jpg";
import personajes from "../components/imagenes/personajes.jpg";

export default function Galeria() {
  const imagenes = [
    {
      nombre: "Colección kawaii",
      imagen: kawaii,
    },
    {
      nombre: "Figuras de colección",
      imagen: figuras,
    },
    {
      nombre: "Personajes",
      imagen: personajes,
    },
  ];

  const videos = [
    {
      nombre: "Video POP 1",
      enlace: "https://www.youtube.com/embed/hza5nNaNps4",
    },
    {
      nombre: "Video POP 2",
      enlace: "https://www.youtube.com/embed/-wMfzFRtQlk",
    },
  ];

  return (
    <section id="galeria" className="seccion-tienda">
      <h2>♡ Galería ♡</h2>

      {/* GALERÍA DE IMÁGENES */}
      <div className="galeria-grid">
        {imagenes.map((item, index) => (
          <div className="galeria-item" key={index}>
            <img src={item.imagen} alt={item.nombre} />
            <h3>{item.nombre}</h3>
          </div>
        ))}
      </div>

      {/* GALERÍA DE VIDEOS */}
      <h2 className="titulo-videos">♡ Videos ♡</h2>

      <div className="videos-grid">
        {videos.map((item, index) => (
          <div className="video-item" key={index}>
            <iframe
              src={item.enlace}
              title={item.nombre}
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
            ></iframe>

            <h3>{item.nombre}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
