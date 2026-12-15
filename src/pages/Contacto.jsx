export default function Contacto() {
  return (
    <section id="contacto" className="seccion-tienda">
      <h2>♡ Contáctanos ♡</h2>

      <p className="texto-seccion">
        ¿Tienes dudas sobre alguna figura? Escríbenos 
      </p>

      <form
        className="formulario-contacto"
        action="https://formspree.io/f/xrpqdapq"
        method="POST"
      >
        <input
          type="text"
          name="nombre"
          placeholder="Tu nombre"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Tu correo electrónico"
          required
        />

        <input
          type="text"
          name="asunto"
          placeholder="Asunto del mensaje"
        />

        <textarea
          name="mensaje"
          placeholder="Escribe tu mensaje..."
          rows="5"
          required
        />

        <button type="submit" className="boton-rosa">
          Enviar mensaje ♡
        </button>
      </form>
    </section>
  );
}