export default function Testimonios() {
  const testimonios = [
    {
      nombre: "Sofía",
      comentario: "Me encantaron los diseños, todo se ve súper lindo.",
    },
    {
      nombre: "Valeria",
      comentario: "Encontré una figura que llevaba mucho tiempo buscando.",
    },
    {
      nombre: "Alex",
      comentario: "La tienda tiene una estética increíble y muy bonita.",
    },
  ];

  return (
    <section id="testimonios" className="seccion-tienda">
      <h2>♡ Testimonios ♡</h2>

      <div className="testimonios-grid">
        {testimonios.map((cliente, index) => (
          <article className="testimonio-card" key={index}>
            <div className="estrellas">★★★★★</div>
            <p>"{cliente.comentario}"</p>
            <h3>{cliente.nombre}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}