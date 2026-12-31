
import './style.css'

document.querySelector('#app').innerHTML = `
  <header class="navbar">
    <a href="#" class="logo">Donas<span>Labs.</span>

    <nav>
      <a href="#inicio">Inicio</a>
      <a href="#servicios">Servicios</a>
      <a href="#nosotros">Nosotros</a>
      <a href="#contacto">Contacto</a>
    </nav>

    <a href="#contacto" class="nav-button">Hablemos</a>
  </header>

  <main>
    <section class="hero" id="inicio">
      <div class="hero-content">
        <span class="eyebrow">ESTUDIO DIGITAL · INNOVACIÓN</span>

        <h1>
          Transformamos ideas en
          <span>experiencias digitales.</span>
        </h1>

        <p>
          Diseñamos y desarrollamos soluciones digitales
          para empresas que quieren crecer, destacar y
          llegar más lejos.
        </p>

        <div class="hero-actions">
          <a href="#servicios" class="primary-button">
            Explorar servicios →
          </a>
          <a href="#nosotros" class="secondary-button">
            Conócenos
          </a>
        </div>
      </div>

      <div class="hero-visual">
        <div class="glow"></div>
        <div class="visual-card">
          <span class="card-label">NUEVA GENERACIÓN DIGITAL</span>
          <div class="visual-symbol">N.</div>
          <div class="visual-footer">
            <span>CREATIVIDAD</span>
            <span>TECNOLOGÍA</span>
            <span>RESULTADOS</span>
          </div>
        </div>
      </div>
    </section>

    <section class="services" id="servicios">
      <div class="section-heading">
        <span class="eyebrow">LO QUE HACEMOS</span>
        <h2>Soluciones para crecer.</h2>
        <p>Convertimos necesidades empresariales en herramientas digitales.</p>
      </div>

      <div class="service-grid">
        <article class="service-card">
          <span class="service-number">01</span>
          <h3>Diseño web</h3>
          <p>Páginas modernas, atractivas y adaptadas a cualquier dispositivo.</p>
        </article>

        <article class="service-card">
          <span class="service-number">02</span>
          <h3>Desarrollo de software</h3>
          <p>Sistemas digitales diseñados para optimizar los procesos de tu negocio.</p>
        </article>

        <article class="service-card">
          <span class="service-number">03</span>
          <h3>Automatización</h3>
          <p>Reducimos tareas repetitivas para que puedas concentrarte en crecer.</p>
        </article>
      </div>
    </section>

    <section class="about" id="nosotros">
      <span class="eyebrow">NUESTRA FILOSOFÍA</span>
      <h2>La tecnología debe impulsar tus ideas, no complicarlas.</h2>
      <p> En DonasLabs combinamos creatividad, estrategia y desarrollo tecnológico para construir soluciones que generan valor.</p>
    </section>

    <section class="contact" id="contacto">
      <span class="eyebrow">EMPECEMOS ALGO NUEVO</span>
      <h2>Tu siguiente proyecto comienza aquí.</h2>
      <form id="contact-form">

  <div class="form-group">
    <label for="nombre">Nombre</label>
    <input
      type="text"
      id="nombre"
      name="nombre"
      placeholder="Tu nombre"
      required
    >
  </div>
<div class="form-group">
  <label for="correo">Correo electrónico</label>
  <input
    type="email"
    id="correo"
    name="correo"
    placeholder="correo@ejemplo.com"
    required
  >
</div>
<div class="form-group">
  <label for="mensaje">Cuéntanos sobre tu proyecto</label>
  <textarea
    id="mensaje"
    name="mensaje"
    placeholder="Describe tu idea..."
    rows="5"
    required
    ></textarea>
</div>

<button type="submit" class="primary-button">
  Enviar mensaje →
</button>

<p id="form-response"></p>
<p id="form-error"></p>
</form>

 <a
href="https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER}?text=Hola,%20me%20interesa%20conocer%20los%20servicios%20de%20DonasLabs."
  target="_blank"
  rel="noopener noreferrer"
  class="primary-button"
>
>
  Contactar por WhatsApp →
</a>

  <footer>
    <a href="#" class="logo">Donas<span>Labs.</span></a>
    <p>© 2026 DonasLabs. Todos los derechos reservados.</p>
  </footer>
`
const contactForm = document.querySelector("#contact-form");
const submitButton = contactForm.querySelector('button[type="submit"]');
const response = document.querySelector("#form-response");
const error = document.querySelector("#form-error");


contactForm.addEventListener("submit", async function(event) {
  event.preventDefault();

  error.textContent = "";
  response.textContent = "";

  const nombre = document.querySelector("#nombre").value.trim();
  const correo = document.querySelector("#correo").value.trim();
  const mensaje = document.querySelector("#mensaje").value.trim();

  if (nombre.length < 3) {
    error.textContent = "El nombre debe tener al menos 3 caracteres.";
    return;
  }

  if (!correo.includes("@") || !correo.includes(".")) {
    error.textContent = "Por favor, introduce un correo electrónico válido.";
    return;
  }

  if (mensaje.length < 10) {
    error.textContent = "El mensaje debe tener al menos 10 caracteres.";
    return;
  }

 const formData = new FormData(contactForm);

submitButton.disabled = true;
submitButton.textContent = "Enviando mensaje...";

try {
  const result = await fetch(
    import.meta.env.VITE_FORMSPREE_ENDPOINT,
    {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json"
      }
    }
  );

  if (result.ok) {
    response.textContent = "¡Gracias por contactarnos! Hemos recibido tu solicitud.";
    contactForm.reset();
  } else {
    error.textContent = "No se pudo enviar el mensaje. Inténtalo nuevamente.";
  }
} catch {
  error.textContent = "Error de conexión. Inténtalo más tarde.";
} finally {
  submitButton.disabled = false;
  submitButton.textContent = "Enviar mensaje →";
}
});