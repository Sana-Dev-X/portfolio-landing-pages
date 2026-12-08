import { ArrowDown, ArrowRight, Code, Layers, Smartphone } from 'lucide-react'
import { Link } from 'react-router'
import { usePageTitle } from '../hooks/usePageTitle'

const projects = [
  {
    path: '/barbearia',
    name: 'FIO Barbearia',
    type: 'Serviços e agendamento simulado',
    description: 'Editorial, direto e com um planejador de horários totalmente interativo.',
    image: 'images/barbearia-hero.webp',
    alt: 'Barbeiros atendendo em um salão moderno',
    className: 'project-barber',
  },
  {
    path: '/restaurante',
    name: 'Mesa 12',
    type: 'Restaurante de bairro',
    description: 'Menu com categorias, fotografia gastronômica e download funcional do cardápio.',
    image: 'images/restaurante-hero.webp',
    alt: 'Restaurante acolhedor com paredes verdes e mesas de madeira',
    className: 'project-restaurant',
  },
  {
    path: '/sorveteria',
    name: 'PICO Sorveteria',
    type: 'Produto e montagem de pedido',
    description: 'Colorida sem perder legibilidade, com montagem de copo e cálculo em tempo real.',
    image: 'images/sorveteria-hero.webp',
    alt: 'Vitrine com diferentes sabores coloridos de sorvete',
    className: 'project-icecream',
  },
]

export default function PortfolioHome() {
  usePageTitle('Estudos de Front-end — 3 Landing Pages')

  return (
    <div className="portfolio-page" id="top">
      <header className="portfolio-header">
        <a className="portfolio-brand" href="#top" aria-label="Início do portfólio">
          <span>front</span>/estudos
        </a>
        <nav className="portfolio-nav" aria-label="Navegação do portfólio">
          <a href="#projetos">Projetos</a>
          <a href="#processo">Processo</a>
        </nav>
        <span className="portfolio-count">03 demos</span>
      </header>

      <main>
        <section className="portfolio-hero" aria-labelledby="portfolio-title">
          <div className="portfolio-hero-copy">
            <p className="portfolio-kicker">HTML · CSS · JAVASCRIPT · REACT</p>
            <h1 id="portfolio-title">Três negócios.<br />Três experiências <em>digitais.</em></h1>
            <p className="portfolio-intro">
              Uma coleção de landing pages conceituais criada para demonstrar estrutura,
              responsividade, design visual e interações reais no navegador.
            </p>
            <a className="portfolio-cta" href="#projetos">
              Explorar projetos <ArrowDown size={19} aria-hidden="true" />
            </a>
          </div>
          <div className="portfolio-visual" aria-label="Prévia dos três projetos">
            {projects.map((project, index) => (
              <Link className={`mini-project mini-project-${index + 1}`} to={project.path} key={project.path}>
                <img src={project.image} alt="" loading="eager" />
                <span>{project.name}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="portfolio-projects" id="projetos" aria-labelledby="projects-title">
          <div className="section-heading">
            <p>PROJETOS CONCEITUAIS</p>
            <h2 id="projects-title">Escolha uma página para explorar.</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className={`project-card ${project.className}`} key={project.path}>
                <Link to={project.path} aria-label={`Abrir demonstração: ${project.name}`}>
                  <div className="project-image-wrap">
                    <img src={project.image} alt={project.alt} loading="lazy" />
                    <span className="project-open"><ArrowRight size={20} aria-hidden="true" /></span>
                  </div>
                  <div className="project-copy">
                    <p>{project.type}</p>
                    <h3>{project.name}</h3>
                    <span>{project.description}</span>
                    <ul aria-label="Tecnologias e características">
                      <li>React</li>
                      <li>Responsivo</li>
                      <li>Interativo</li>
                    </ul>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio-process" id="processo" aria-labelledby="process-title">
          <div className="process-heading">
            <p>O QUE ESTES ESTUDOS DEMONSTRAM</p>
            <h2 id="process-title">Não é só a aparência.<br />É a experiência completa.</h2>
          </div>
          <div className="process-grid">
            <article>
              <Smartphone aria-hidden="true" />
              <h3>Mobile de verdade</h3>
              <p>Layouts adaptados, alvos de toque confortáveis e navegação acessível em telas pequenas.</p>
            </article>
            <article>
              <Code aria-hidden="true" />
              <h3>Interações funcionais</h3>
              <p>Seletores, menus, estados e downloads implementados sem botões decorativos ou falsos envios.</p>
            </article>
            <article>
              <Layers aria-hidden="true" />
              <h3>Identidades distintas</h3>
              <p>Tipografia, ritmo, cor e composição pensados para cada tipo de negócio, sem repetir o mesmo template.</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <p>Projetos conceituais para portfólio. Marcas, preços e informações comerciais são fictícios.</p>
        <a href="#top">Voltar ao topo <ArrowRight size={16} aria-hidden="true" /></a>
      </footer>
    </div>
  )
}
