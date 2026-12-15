
export default function Avisosdepriv() {
  return (
    <section id="privacidad" className="seccion-tienda">
      <h2>Aviso de privacidad</h2>

      <p>
        En Sakura Figures respetamos la privacidad de nuestros
        visitantes. Los datos proporcionados mediante el formulario
        de contacto serán utilizados únicamente para responder
        solicitudes y brindar información sobre nuestros productos.
      </p>

      <p>
        No compartimos información personal con terceros sin
        autorización, salvo cuando sea necesario conforme a la ley.
      </p>

      {/* MAPA DE GOOGLE MAPS */}
      <div className="mapa-privacidad">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d331.9851562771199!2d-99.95253152953788!3d19.713335808187065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d2f58b1a111f61%3A0xdf02f2315154ffc9!2sLetras%20san%20Felipe%20del%20progreso!5e0!3m2!1ses-419!2smx!4v1796744521021!5m2!1ses-419!2smx"
          title="Ubicación Sakura Figures"
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        ></iframe>
      </div>
    </section>
  );
}
