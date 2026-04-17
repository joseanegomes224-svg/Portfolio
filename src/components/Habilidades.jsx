import { habilidades } from '../data/projetos.js'

export default function Habilidades() {
  return (
    <section className="section habilidades" id="habilidades">
      <div className="container">
        <div className="section-intro">
          <span className="chip"><i className="fas fa-star"></i> Competências</span>
          <h2>Minhas <em>Habilidades</em></h2>
        </div>
        <div className="skills-grid">
          {habilidades.map(h => (
            <div key={h.id} className="skill-card visible">
              <i className={h.icon}></i>
              <h4>{h.nome}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
