import { projetos } from '../data/projetos.js'

export default function Projetos() {
  return (
    <section className="section projetos" id="projetos">
      <div className="container">
        <div className="section-intro">
          <span className="chip"><i className="fas fa-briefcase"></i> Portfólio</span>
          <h2>Meus <em>Projetos</em></h2>
          <p className="section-desc">Experiências e projetos que marcaram minha trajetória</p>
        </div>
        <div className="projetos-grid">
          {projetos.map(p => (
            <div key={p.id} className="projeto-card visible">
              <div className="projeto-imagem"><span>{p.emoji}</span></div>
              <div className="projeto-conteudo">
                <h3 className="projeto-titulo">{p.titulo}</h3>
                <p className="projeto-descricao">{p.descricao}</p>
                <div className="projeto-tags">
                  {p.tags.map(t => <span key={t} className="projeto-tag">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
