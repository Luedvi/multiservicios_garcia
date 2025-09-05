import React from 'react';
import './App.css'; // Archivo CSS para estilos generales

function App() {
  return (
    <div className="App">
      <header className="header">
        <nav className="navbar">
          <div className="logo">Multiservicios García</div>
          <ul className="nav-links">
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#servicios">Servicios</a></li>
            <li><a href="#promociones">Promociones</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
        </nav>
      </header>
      <main>
      </main>
      <footer className="footer">
        <p>&copy; 2025 Multiservicios García. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default App;
