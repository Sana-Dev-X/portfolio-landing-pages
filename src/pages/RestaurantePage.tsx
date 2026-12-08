import { useState } from 'react'
import { ArrowRight, Clock, Download, Leaf, MapPin, UtensilsCrossed } from 'lucide-react'
import DemoHeader from '../components/DemoHeader'
import { usePageTitle } from '../hooks/usePageTitle'

type MenuCategory = 'almoco' | 'jantar' | 'sobremesas'

const menu: Record<MenuCategory, { label: string; items: { name: string; description: string; price: string }[] }> = {
  almoco: {
    label: 'Almoço',
    items: [
      { name: 'Carbonara da casa', description: 'Massa fresca, ovos caipiras, pancetta e queijo curado.', price: 'R$ 48' },
      { name: 'Ravioli da estação', description: 'Recheio de abóbora, manteiga de sálvia e amêndoas.', price: 'R$ 46' },
      { name: 'Frango de panela', description: 'Coxa e sobrecoxa confitadas, purê rústico e legumes.', price: 'R$ 42' },
      { name: 'Salada da horta', description: 'Folhas, tomate assado, ricota temperada e pão tostado.', price: 'R$ 34' },
    ],
  },
  jantar: {
    label: 'Jantar',
    items: [
      { name: 'Pão e manteiga da casa', description: 'Fermentação natural, manteiga batida e flor de sal.', price: 'R$ 18' },
      { name: 'Bolonhesa de domingo', description: 'Carne cozida lentamente, tomate e massa fresca.', price: 'R$ 52' },
      { name: 'Peixe do dia', description: 'Filé grelhado, arroz de limão e legumes salteados.', price: 'R$ 56' },
      { name: 'Legumes na brasa', description: 'Seleção da estação, homus de grão-de-bico e ervas.', price: 'R$ 38' },
    ],
  },
  sobremesas: {
    label: 'Sobremesas',
    items: [
      { name: 'Pudim de leite', description: 'Textura sedosa e calda de caramelo queimado.', price: 'R$ 18' },
      { name: 'Torta de chocolate', description: 'Chocolate 70%, azeite e uma pitada de sal.', price: 'R$ 22' },
      { name: 'Frutas e creme', description: 'Frutas da estação, creme de baunilha e crocante.', price: 'R$ 20' },
      { name: 'Café da tarde', description: 'Espresso duplo e dois biscoitos amanteigados.', price: 'R$ 12' },
    ],
  },
}

const categories = Object.keys(menu) as MenuCategory[]

export default function RestaurantePage() {
  usePageTitle('Mesa 12 — Restaurante conceitual')
  const [category, setCategory] = useState<MenuCategory>('almoco')

  const downloadMenu = () => {
    const content = [
      'MESA 12 — CARDÁPIO CONCEITUAL',
      'Comida de verdade, mesa para poucos.',
      '',
      ...categories.flatMap((key) => [
        menu[key].label.toUpperCase(),
        ...menu[key].items.map((item) => `${item.name} — ${item.price}\n${item.description}`),
        '',
      ]),
      'Projeto conceitual. Pratos e preços fictícios.',
    ].join('\n')
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'mesa-12-cardapio.txt'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="restaurant-page" id="top">
      <DemoHeader
        brand={<><UtensilsCrossed size={23} aria-hidden="true" /> mesa <strong>12</strong></>}
        navItems={[
          { label: 'Menu', href: '#menu' },
          { label: 'Nossa história', href: '#historia' },
          { label: 'Visite', href: '#visite' },
        ]}
        actionLabel="Ver o menu"
        actionHref="#menu"
        className="restaurant-header"
      />

      <main>
        <section className="restaurant-hero section-shell" aria-labelledby="restaurant-title">
          <div className="restaurant-hero-copy">
            <p className="restaurant-kicker">COZINHA DE BAIRRO · FEITA NO DIA</p>
            <h1 id="restaurant-title">Comida de verdade.<br /><em>Mesa para poucos.</em></h1>
            <p>
              Ingredientes da estação, massa feita na casa e aquela sensação
              rara de ser recebido pelo nome. Simples, fresco e sem pressa.
            </p>
            <div className="restaurant-actions">
              <a className="primary-button" href="#menu">Explorar o menu <ArrowRight size={18} aria-hidden="true" /></a>
              <a className="text-link" href="#historia">Nossa história</a>
            </div>
          </div>
          <figure className="restaurant-hero-media">
            <img src="images/restaurante-hero.webp" alt="Salão acolhedor de restaurante com paredes verdes e mesas de madeira" />
            <figcaption><strong>12</strong><span>mesas.<br />Uma cozinha aberta.</span></figcaption>
          </figure>
        </section>

        <div className="restaurant-principles" aria-label="Princípios da cozinha">
          <span><Leaf size={18} aria-hidden="true" /> Produtores da região</span>
          <span>Menu que muda com a estação</span>
          <span>Opções vegetarianas todos os dias</span>
        </div>

        <section className="restaurant-menu" id="menu" aria-labelledby="menu-title">
          <div className="restaurant-menu-inner section-shell">
            <div className="restaurant-menu-heading">
              <div>
                <p>DA COZINHA PARA A MESA</p>
                <h2 id="menu-title">O menu de hoje.</h2>
              </div>
              <button type="button" onClick={downloadMenu}>
                <Download size={18} aria-hidden="true" /> Baixar menu (.txt)
              </button>
            </div>
            <div
              className="menu-tabs"
              role="tablist"
              aria-label="Categorias do cardápio"
              onKeyDown={(event) => {
                if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
                event.preventDefault()
                const current = categories.indexOf(category)
                const direction = event.key === 'ArrowRight' ? 1 : -1
                setCategory(categories[(current + direction + categories.length) % categories.length])
              }}
            >
              {categories.map((key) => (
                <button
                  type="button"
                  role="tab"
                  id={`tab-${key}`}
                  aria-selected={category === key}
                  aria-controls="menu-panel"
                  key={key}
                  className={category === key ? 'is-active' : ''}
                  onClick={() => setCategory(key)}
                >
                  {menu[key].label}
                </button>
              ))}
            </div>
            <div className="menu-list" id="menu-panel" role="tabpanel" aria-labelledby={`tab-${category}`}>
              {menu[category].items.map((item) => (
                <article className="menu-item" key={item.name}>
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                  </div>
                  <strong>{item.price}</strong>
                </article>
              ))}
            </div>
            <p className="menu-note">Informe nossa equipe sobre alergias ou restrições alimentares. Cardápio e preços ilustrativos.</p>
          </div>
        </section>

        <section className="restaurant-story section-shell" id="historia" aria-labelledby="story-title">
          <div className="restaurant-story-copy">
            <p className="restaurant-kicker">UMA CASA, NÃO UMA REDE</p>
            <h2 id="story-title">Cozinhar é uma forma de cuidar.</h2>
            <p>
              A Mesa 12 nasceu da vontade de ter um lugar pequeno onde a comida
              pudesse mudar com a feira e as conversas não precisassem competir com o televisor.
            </p>
            <p>
              Trabalhamos com poucas mesas, fornadas diárias e uma cozinha visível
              para quem entra. É comida familiar, apresentada com atenção aos detalhes.
            </p>
          </div>
          <div className="restaurant-gallery">
            <img className="story-image-main" src="images/restaurante-carbonara.webp" alt="Prato de espaguete à carbonara com queijo" loading="lazy" />
            <img className="story-image-detail" src="images/restaurante-ravioli.webp" alt="Ravioli com molho vermelho, burrata e manjericão" loading="lazy" />
          </div>
        </section>

        <section className="restaurant-visit section-shell" id="visite" aria-labelledby="visit-title">
          <div>
            <p className="restaurant-kicker">SUA MESA ESTÁ AQUI</p>
            <h2 id="visit-title">Chegue com fome.<br />Fique à vontade.</h2>
          </div>
          <div className="visit-details">
            <p><MapPin aria-hidden="true" /><span><strong>Endereço ilustrativo</strong><br />Vila Madalena, São Paulo — SP</span></p>
            <p><Clock aria-hidden="true" /><span><strong>Quarta a domingo</strong><br />Almoço 12h–15h · Jantar 18h30–22h</span></p>
          </div>
        </section>
      </main>

      <footer className="restaurant-footer section-shell">
        <a className="site-brand" href="#top"><UtensilsCrossed size={20} aria-hidden="true" /> mesa <strong>12</strong></a>
        <p>Projeto conceitual. Marca, pratos, preços e endereço são fictícios.</p>
      </footer>
    </div>
  )
}
