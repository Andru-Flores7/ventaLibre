import React from 'react';
import NavDropdown from 'react-bootstrap/NavDropdown';
import "../assets/css/components/Navbar.css";

const Navbar = () => {
  return (
    <nav className="secondary-navbar">
      <div className="nav-links">
        <a href="/" className="nav-link">INICIO</a>
        
        <NavDropdown 
          title={<span>CATEGORÍAS </span>} 
          id="nav-dropdown-categories"
          className="nav-link-dropdown"
        >
          <NavDropdown.Item href="#action/3.1">Maquillaje</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.2">Accesorios</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.3">Cuidado Personal</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.4">Perfumes</NavDropdown.Item>
          <NavDropdown.Divider />
          <NavDropdown.Item href="#action/3.5">Ofertas</NavDropdown.Item>
        </NavDropdown>
      </div>
      
      <div className="search-container">
        <div className="search-wrapper">
          <i className="bi bi-search search-icon"></i>
          <input 
            type="text" 
            placeholder="Buscar productos ..." 
            className="search-input"
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
