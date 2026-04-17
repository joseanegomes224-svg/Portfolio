import { trajetoria } from '../data/projetos.js'

export default function Trajetoria() {
  return (
    <section className="section trajetoria" id="trajetoria">
      <div className="container">
        <div className="section-intro light">
          <span className="chip chip-light"><i className="fas fa-road"></i> Caminho</span>
          <h2>Minha <em>Trajetória</em></h2>
        </div>
        <div className="journey-cards">
          {trajetoria.map(t => (
            <div key={t.id} className="journey-card visible">
              <div className="journey-num">{t.numero}</div>
              <div className="journey-body">
                <span className="journey-tag">{t.tag}</span>
                <h3>{t.titulo}</h3>
                <p>{t.descricao}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
