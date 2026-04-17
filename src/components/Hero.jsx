export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-container">
        <div className="hero-text-col">
          <span className="hero-badge">Portfólio Profissional</span>
          <h1>Joseane<br />de Carvalho<br /><span className="accent">Gomes</span></h1>
          <p>Profissional dedicada, com foco em resultados e aprendizado contínuo. Acredito no poder da colaboração, da ética e do compromisso para construir entregas de qualidade.</p>
          <div className="hero-btns">
            <a href="#contato" className="btn-primary">Fale comigo</a>
            <a href="#sobre" className="btn-ghost">Sobre mim <i className="fas fa-chevron-down"></i></a>
          </div>
        </div>
        <div className="hero-photo-col">
          <div className="blob-shape"></div>
          <img src="/perfil.png" alt="Joseane de Carvalho Gomes" className="hero-img" />
        </div>
      </div>
    </section>
  )
}
