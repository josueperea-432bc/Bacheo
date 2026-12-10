import './App.css';
import ReporteForm from './components/ReporteForm';
import ConsultaReporte from './components/ConsultaReporte';

function App() {
  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-content">
          <div className="brand">
            <div>
              <p className="government-name">Sistema de Gestión y Reporte de Baches</p>
              <p className="government-area">Portal ciudadano</p>
            </div>
          </div>
        </div>
      </header>

      <nav className="navigation"><div className="nav-content">
        <a href="#inicio">Inicio</a>
        <a href="#formulario-reporte">Reportar un bache</a>
        <a href="#consultar">Consultar reporte</a>
        <a href="#informacion">Información</a>
      </div></nav>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-content">
            <p className="eyebrow">SERVICIO CIUDADANO</p>
            <h1>Sistema de Gestión y <span>Reporte de Baches</span></h1>
            <p className="hero-description">Reporta afectaciones en las vialidades de Xalapa y consulta el seguimiento de tu solicitud mediante un folio único.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#formulario-reporte">Reportar un bache</a>
            </div>
            <p className="no-account">No necesitas crear una cuenta para realizar un reporte.</p>
          </div>
          <div className="hero-card hero-consulta"><ConsultaReporte /></div>
        </section>

        <section className="steps" id="informacion">
          <div className="section-heading"><p className="eyebrow">PROCESO DE ATENCIÓN</p><h2>¿Cómo realizar un reporte?</h2><p>El trámite es sencillo y puede realizarse desde una computadora, tableta o teléfono móvil.</p></div>
          <div className="steps-grid">
            <article className="step-card"><div className="step-number">1</div><h3>Ubica el bache</h3><p>Permite el acceso a tu ubicación o captura manualmente la calle, entre calles y colonia.</p></article>
            <article className="step-card"><div className="step-number">2</div><h3>Registra la evidencia</h3><p>Adjunta una fotografía, describe el daño y selecciona su nivel de afectación.</p></article>
            <article className="step-card"><div className="step-number">3</div><h3>Obtén tu folio</h3><p>Al enviar el reporte recibirás un folio único para identificar tu solicitud.</p></article>
            <article className="step-card"><div className="step-number">4</div><h3>Consulta el avance</h3><p>Revisa posteriormente si tu reporte se encuentra Reportado, En Proceso o Atendido.</p></article>
          </div>
        </section>

        <ReporteForm />
      </main>

      <footer className="footer"><div><strong>Sistema de Gestión y Reporte de Baches</strong><p>Portal ciudadano para el registro y seguimiento de afectaciones viales</p></div><div className="footer-right"><p>Atención ciudadana</p><p>Xalapa, Veracruz</p></div></footer>
    </div>
  );
}

export default App;
