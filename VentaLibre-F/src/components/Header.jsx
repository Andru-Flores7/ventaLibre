import React from 'react'
import "../assets/css/components/Header.css"

const Header = () => {
  return (
   <header className="main-header">
  {/* Banner Informativo */}
  <div className="top-banner" role="status">
    <p>COMPRA MÍNIMA $20.000 - Envíos a todo el País</p>
  </div>

  <div className="header-content">
    {/* Información de Contacto */}
    <address className="contact-bar">
      <ul className="contact-list">
        <li>
          <a href="tel:+5492644895223">
            <i class="bi bi-whatsapp"></i> +5492644895223
          </a>
        </li>
        <li>
          <a href="mailto:admin@ventalibre.ar">
            <i class="bi bi-envelope"></i> admin@ventalibre.ar
          </a>
        </li>
      </ul>
    </address>

    {/* Navegación de Usuario */}
    <nav className="user-nav" aria-label="Navegación de usuario">
      <ul>
        <li>
          <a href="/login">
            <i class="bi bi-person"></i> Ingresar
          </a>
        </li>
        <li>
          <button>
            <i class="bi bi-box-arrow-right"></i> Salir
          </button>
        </li>
      </ul>
    </nav>
  </div>
</header>

  )
}

export default Header
