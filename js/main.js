// Array de Projetos
const projetos = [
    {
        id: 1,
        titulo: 'Organização de Projeto Comunitário',
        descricao: 'Participação na coordenação de ações voltadas à comunidade, com foco em logística, comunicação e engajamento de pessoas.',
        tags: ['Liderança', 'Organização', 'Impacto social'],
        emoji: '🤝',
    },
    {
        id: 2,
        titulo: 'Trabalho Acadêmico em Equipe',
        descricao: 'Colaboração em pesquisas e apresentações de curso, exercitando escuta ativa, divisão de tarefas e entrega dentro de prazos.',
        tags: ['Pesquisa', 'Colaboração', 'Apresentação'],
        emoji: '📚',
    },
    {
        id: 3,
        titulo: 'Participação em Capacitação Profissional',
        descricao: 'Envolvimento em cursos e formações para desenvolvimento de novas competências e acompanhamento das tendências do mercado.',
        tags: ['Aprendizado', 'Desenvolvimento', 'Crescimento'],
        emoji: '🌱',
    },
];

function renderizarProjetos() {
    const container = document.getElementById('projetosContainer');
    if (!container) return;
    container.innerHTML = '';
    projetos.forEach(p => {
        const card = document.createElement('div');
        card.className = 'projeto-card';
        card.setAttribute('data-anim', '');
        card.innerHTML = `
            <div class="projeto-imagem"><span>${p.emoji}</span></div>
            <div class="projeto-conteudo">
                <h3 class="projeto-titulo">${p.titulo}</h3>
                <p class="projeto-descricao">${p.descricao}</p>
                <div class="projeto-tags">
                    ${p.tags.map(t => `<span class="projeto-tag">${t}</span>`).join('')}
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function inicializarMenuMobile() {
    const btn = document.getElementById('menuBtn');
    const overlay = document.getElementById('mobileOverlay');
    if (!btn || !overlay) return;

    const toggle = () => {
        overlay.classList.toggle('active');
        const icon = btn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
    };

    btn.addEventListener('click', toggle);
    overlay.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            overlay.classList.remove('active');
            const icon = btn.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });
}

function inicializarRevealAnimacoes() {
    const els = document.querySelectorAll('[data-anim]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                observer.unobserve(e.target);
            }
        });
    }, { threshold: 0.12 });
    els.forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
    renderizarProjetos();
    inicializarMenuMobile();
    setTimeout(inicializarRevealAnimacoes, 200);
});
