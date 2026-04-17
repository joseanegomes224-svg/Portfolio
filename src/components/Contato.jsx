const contatos = [
  { href: 'mailto:Joseanegomes224@gmail.com', icon: 'fas fa-envelope', label: 'E-mail', value: 'Joseanegomes224@gmail.com' },
  { href: 'https://github.com/joseanegomes224-svg', icon: 'fab fa-github', label: 'GitHub', value: 'joseanegomes224-svg' },
]

export default function Contato() {
  return (
    <section className="section contato" id="contato">
      <div className="container">
        <div className="section-intro">
          <span className="chip"><i className="fas fa-paper-plane"></i> Vamos conversar</span>
          <h2>Entre em <em>Contato</em></h2>
          <p className="section-desc">Aberta a novas oportunidades e conexões profissionais</p>
        </div>
        <div className="contact-boxes">
          {contatos.map(c => (
            <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" className="contact-box visible">
              <div className="cbox-icon"><i className={c.icon}></i></div>
              <span className="cbox-label">{c.label}</span>
              <span className="cbox-value">{c.value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
