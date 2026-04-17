const cards = [
  { emoji: '💼', titulo: 'Meu Perfil', texto: 'Sou Joseane de Carvalho Gomes, profissional comprometida em buscar excelência no que faço. Encaro cada projeto como oportunidade de crescimento.' },
  { emoji: '🎯', titulo: 'Meus Objetivos', texto: 'Construir uma trajetória sólida, contribuindo em equipes que valorizam ética, respeito e desenvolvimento mútuo.' },
  { emoji: '⭐', titulo: 'Meus Valores', texto: 'Integridade, disciplina, empatia e aprendizado contínuo orientam minhas decisões e minha maneira de trabalhar.' },
]

export default function Sobre() {
  return (
    <section className="section sobre" id="sobre">
      <div className="container">
        <div className="section-intro">
          <span className="chip"><i className="fas fa-user"></i> Quem sou eu</span>
          <h2>Sobre <em>Mim</em></h2>
        </div>
        <div className="about-cards">
          {cards.map(c => (
            <div key={c.titulo} className="about-card visible">
              <div className="card-top"><span className="card-emoji">{c.emoji}</span></div>
              <h3>{c.titulo}</h3>
              <p>{c.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
