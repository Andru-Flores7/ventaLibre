import React from 'react'
import "../assets/css/components/Footer.css"

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        {/* Información Legal y Créditos */}
        <section className="footer-info">
          <p>&copy; 2026 VentaLibre - Todos los derechos reservados</p>
          <p>Desarrollado por Andres y Jose10130</p>
        </section>

        {/* Navegación a Redes Sociales */}
        <nav className="footer-social" aria-label="Redes sociales">
          <ul className="social-list">
            <li>
              <a href="https://wa.me/5492644895223" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <i className="bi bi-whatsapp" aria-hidden="true"></i>
              </a>
            </li>
            <li>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <i className="bi bi-facebook" aria-hidden="true"></i>
              </a>
            </li>
            <li>
              <a href="https://t.me" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
                <i className="bi bi-telegram" aria-hidden="true"></i>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
