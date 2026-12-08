import { useState } from 'react'
import { ArrowRight, Check, IceCreamBowl, RotateCcw, Sparkles } from 'lucide-react'
import DemoHeader from '../components/DemoHeader'
import { usePageTitle } from '../hooks/usePageTitle'

const flavors = [
  { id: 'morango', name: 'Morango', note: 'Fruta de verdade', className: 'flavor-strawberry' },
  { id: 'pistache', name: 'Pistache', note: 'Cremoso e tostado', className: 'flavor-pistachio' },
  { id: 'chocolate', name: 'Chocolate', note: 'Intenso, 70% cacau', className: 'flavor-chocolate' },
  { id: 'baunilha', name: 'Baunilha', note: 'Fava natural', className: 'flavor-vanilla' },
  { id: 'limao', name: 'Limão', note: 'Leve e refrescante', className: 'flavor-lemon' },
  { id: 'doce-leite', name: 'Doce de leite', note: 'Clássico argentino', className: 'flavor-caramel' },
]

export default function SorveteriaPage() {
  usePageTitle('PICO Sorveteria — Projeto conceitual')
  const [selected, setSelected] = useState<string[]>(['morango', 'pistache'])
  const [message, setMessage] = useState('')

  const toggleFlavor = (id: string) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((item) => item !== id))
      setMessage('')
      return
    }
    if (selected.length >= 3) {
      setMessage('Seu copo já tem 3 sabores. Remova um para escolher outro.')
      return
    }
    setSelected([...selected, id])
    setMessage('')
  }

  const selectedFlavors = flavors.filter((flavor) => selected.includes(flavor.id))
  const price = selected.length === 0 ? 0 : 12 + Math.max(0, selected.length - 1) * 2

  return (
    <div className="icecream-page" id="top">
      <DemoHeader
        brand={<><IceCreamBowl size={27} aria-hidden="true" /> PICO<span>!</span></>}
        navItems={[
          { label: 'Sabores', href: '#sabores' },
          { label: 'Monte seu copo', href: '#monte' },
          { label: 'Nossa história', href: '#sobre' },
        ]}
        actionLabel="Montar meu copo"
        actionHref="#monte"
        className="icecream-header"
      />

      <main>
        <section className="icecream-hero section-shell" aria-labelledby="icecream-title">
          <div className="icecream-hero-copy">
            <p className="icecream-kicker"><Sparkles size={16} aria-hidden="true" /> SORVETE ARTESANAL · FELICIDADE GELADA</p>
            <h1 id="icecream-title">Um dia comum<br />merece um <em>pico.</em></h1>
            <p>Receitas pequenas, ingredientes de verdade e sabores que fazem qualquer terça-feira parecer férias.</p>
            <div className="icecream-actions">
              <a className="primary-button" href="#sabores">Conhecer sabores <ArrowRight size={19} aria-hidden="true" /></a>
              <a className="text-link" href="#monte">Montar meu copo</a>
            </div>
            <div className="icecream-fresh-note"><span>feito aqui</span><span>todos os dias</span></div>
          </div>
          <div className="icecream-hero-art">
            <span className="hero-sun" aria-hidden="true" />
            <div className="hero-icecream-frame">
              <img src="images/sorveteria-hero.webp" alt="Cubas de sorvete artesanal em tons de amarelo, rosa e verde" />
            </div>
            <span className="hero-sticker">feito com<br /><strong>fruta de<br />verdade</strong></span>
            <span className="hero-spark hero-spark-one" aria-hidden="true">✳</span>
            <span className="hero-spark hero-spark-two" aria-hidden="true">✳</span>
          </div>
        </section>

        <div className="icecream-marquee" aria-label="Diferenciais da sorveteria">
          <div><span>RECEITAS AUTORAIS</span><b>✳</b><span>FRUTA DE VERDADE</span><b>✳</b><span>FEITO EM PEQUENOS LOTES</span><b>✳</b><span>ALEGRIA EM CADA COLHER</span></div>
        </div>

        <section className="icecream-flavors section-shell" id="sabores" aria-labelledby="flavors-title">
          <div className="icecream-section-heading">
            <div>
              <p>ESCOLHA SEU FAVORITO</p>
              <h2 id="flavors-title">Tem um sabor<br />com a sua cara.</h2>
            </div>
            <p>Do clássico ao inesperado, todos preparados em pequenos lotes para preservar textura e sabor.</p>
          </div>
          <div className="flavor-showcase">
            <article className="showcase-card showcase-image">
              <img src="images/sorveteria-copo.webp" alt="Copo de sorvete artesanal com colher" loading="lazy" />
              <span>CREMOSIDADE<br />SEM ATALHOS</span>
            </article>
            <article className="showcase-card showcase-flavor">
              <span className="flavor-number">01</span>
              <div><p>O mais pedido</p><h3>Pistache<br />tostado</h3><span>Amanteigado, marcante e com pedacinhos de pistache.</span></div>
              <i className="scoop scoop-pistachio" aria-hidden="true" />
            </article>
            <article className="showcase-card showcase-flavor showcase-coral">
              <span className="flavor-number">02</span>
              <div><p>Direto da feira</p><h3>Morango<br />da estação</h3><span>Pedaços de fruta, acidez na medida e nada de essência.</span></div>
              <i className="scoop scoop-strawberry" aria-hidden="true" />
            </article>
          </div>
        </section>

        <section className="icecream-builder" id="monte" aria-labelledby="builder-title">
          <div className="icecream-builder-inner section-shell">
            <div className="builder-copy">
              <p>SEU COPO, SUAS REGRAS</p>
              <h2 id="builder-title">Qual vai ser<br />a sua combinação?</h2>
              <span>Escolha até três sabores. Esta é uma demonstração interativa, sem pedido ou pagamento real.</span>
              <div className="builder-cup" aria-live="polite">
                <div className="cup-scoops" aria-hidden="true">
                  {selectedFlavors.map((flavor) => <i className={flavor.className} key={flavor.id} />)}
                  {selected.length === 0 && <span>Escolha<br />um sabor</span>}
                </div>
                <div className="cup-body"><IceCreamBowl aria-hidden="true" /><strong>PICO!</strong></div>
              </div>
            </div>
            <div className="builder-panel">
              <fieldset>
                <legend>Escolha seus sabores <span>{selected.length}/3</span></legend>
                <div className="builder-flavors">
                  {flavors.map((flavor) => {
                    const active = selected.includes(flavor.id)
                    return (
                      <button
                        type="button"
                        key={flavor.id}
                        aria-pressed={active}
                        className={active ? 'is-active' : ''}
                        onClick={() => toggleFlavor(flavor.id)}
                      >
                        <i className={flavor.className} aria-hidden="true" />
                        <span><strong>{flavor.name}</strong><small>{flavor.note}</small></span>
                        <b>{active ? <Check size={18} aria-hidden="true" /> : '+'}</b>
                      </button>
                    )
                  })}
                </div>
              </fieldset>
              <p className="builder-message" role="status">{message || (selected.length === 0 ? 'Escolha pelo menos um sabor para começar.' : 'Boa escolha! Você ainda pode alterar a combinação.')}</p>
              <div className="builder-summary">
                <div><span>Seu copo conceitual</span><strong>{selectedFlavors.length ? selectedFlavors.map((flavor) => flavor.name).join(' + ') : 'Nenhum sabor'}</strong></div>
                <strong>R$ {price},00</strong>
              </div>
              <button type="button" className="builder-reset" onClick={() => { setSelected([]); setMessage('') }} disabled={selected.length === 0}>
                <RotateCcw size={17} aria-hidden="true" /> Limpar combinação
              </button>
              <p className="builder-disclaimer">Preço ilustrativo: primeiro sabor R$ 12; sabores adicionais R$ 2 cada.</p>
            </div>
          </div>
        </section>

        <section className="icecream-about section-shell" id="sobre" aria-labelledby="about-title">
          <div className="about-image">
            <img src="images/sorveteria-vitrine.webp" alt="Vitrine colorida de sorveteria artesanal" loading="lazy" />
            <span>DESDE O<br />PRIMEIRO<br /><strong>SORRISO</strong></span>
          </div>
          <div className="about-copy">
            <p className="icecream-kicker">PEQUENA NO TAMANHO, GIGANTE NO SABOR</p>
            <h2 id="about-title">Uma sorveteria de bairro, com gosto de descoberta.</h2>
            <p>A PICO é uma marca imaginária criada para mostrar como uma experiência digital pode ter tanta personalidade quanto uma loja de verdade.</p>
            <p>Da paleta alegre ao montador de copo, cada escolha foi pensada para deixar a navegação simples, divertida e fácil de usar no celular.</p>
            <a className="text-link" href="#monte">Voltar ao montador <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </section>
      </main>

      <footer className="icecream-footer section-shell">
        <a className="site-brand" href="#top"><IceCreamBowl size={23} aria-hidden="true" /> PICO<span>!</span></a>
        <p>Projeto conceitual. Marca, sabores, preços e combinações são fictícios.</p>
      </footer>
    </div>
  )
}
