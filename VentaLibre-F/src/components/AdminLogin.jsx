import React from "react";
import "../assets/css/components/AdminLogin.css";

const AdminLogin = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic for login goes here
    console.log("Form submitted");
  };

  return (
    <div className="login-wrapper">
      <main className="login-card">
        <h1>Acceso Administrador</h1>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Correo Electrónico</label>
            <input
              type="email"
              id="email"
              required
              placeholder="admin@gmail.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              required
              placeholder="************"
            />
          </div>

          <button type="submit" className="login-button">
            Iniciar Sesión
          </button>
        </form>
      </main>
    </div>
  );
};

export default AdminLogin;
