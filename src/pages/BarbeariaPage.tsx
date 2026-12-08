import { useState } from 'react'
import { ArrowRight, Check, Clock, MapPin, RotateCcw, Scissors } from 'lucide-react'
import DemoHeader from '../components/DemoHeader'
import { usePageTitle } from '../hooks/usePageTitle'

const services = [
  { id: 'corte', name: 'Corte', duration: '45 min', price: 65, description: 'Consultoria rápida, corte personalizado e finalização.' },
  { id: 'barba', name: 'Barba', duration: '30 min', price: 45, description: 'Toalha quente, desenho de barba e hidratação da pele.' },
  { id: 'combo', name: 'Corte + Barba', duration: '1h 15min', price: 95, description: 'O ritual completo, sem pressa e com acabamento dos dois serviços.' },
]

const times = ['17:30', '18:30', '19:30', '20:30']

export default function BarbeariaPage() {
  usePageTitle('FIO Barbearia — Projeto conceitual')
  const [selectedService, setSelectedService] = useState('combo')
  const [selectedTime, setSelectedTime] = useState('18:30')
  const [confirmed, setConfirmed] = useState(false)

  const service = services.find((item) => item.id === selectedService) ?? services[2]

  return (
    <div className="barber-page" id="top">
      <DemoHeader
        brand={<><Scissors size={25} aria-hidden="true" /> FIO<span className="brand-dot">.</span></>}
        navItems={[
          { label: 'Serviços', href: '#servicos' },
          { label: 'A experiência', href: '#experiencia' },
          { label: 'Contato', href: '#contato' },
        ]}
        actionLabel="Planejar horário"
        actionHref="#planejar"
        className="barber-header"
      />

      <main>
        <section className="barber-hero section-shell" aria-labelledby="barber-title">
          <div className="barber-hero-copy">
            <p className="barber-kicker">BARBEARIA INDEPENDENTE · SÃO PAULO</p>
            <h1 id="barber-title">Seu corte.<br /><span>Sua assinatura.</span></h1>
            <p>
              Técnica precisa, conversa sem pressa e um visual que funciona
              muito além da cadeira. Na FIO, cada detalhe tem intenção.
            </p>
            <div className="barber-actions">
              <a className="primary-button" href="#servicos">Ver serviços <ArrowRight size={19} aria-hidden="true" /></a>
              <a className="text-link" href="#experiencia">Conhecer a FIO</a>
            </div>
          </div>
          <figure className="barber-hero-media">
            <img src="images/barbearia-hero.webp" alt="Dois barbeiros cortando cabelo em um salão contemporâneo" />
            <figcaption>
              <Clock size={18} aria-hidden="true" />
              <span>Atendimento com hora marcada<br /><strong>Ter–Sáb · 10h–21h</strong></span>
            </figcaption>
            <span className="barber-watermark" aria-hidden="true">FIO</span>
          </figure>
        </section>

        <section className="barber-services section-shell" id="servicos" aria-labelledby="services-title">
          <div className="barber-section-heading">
            <p>ESCOLHA SEU RITUAL</p>
            <h2 id="services-title">Sem pacote complicado.<br />Só o que você precisa.</h2>
          </div>
          <div className="barber-service-grid">
            {services.map((item) => (
              <article className={`barber-service ${selectedService === item.id ? 'is-selected' : ''}`} key={item.id}>
                <div className="service-topline">
                  <span>{item.duration}</span>
                  {selectedService === item.id && <Check size={20} aria-label="Serviço selecionado" />}
                </div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className="service-bottom">
                  <strong>R$ {item.price}</strong>
                  <a
                    href="#planejar"
                    onClick={() => {
                      setSelectedService(item.id)
                      setConfirmed(false)
                    }}
                    aria-label={`Selecionar ${item.name} e planejar horário`}
                  >
                    Selecionar <ArrowRight size={17} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="barber-experience" id="experiencia" aria-labelledby="experience-title">
          <div className="barber-experience-inner section-shell">
            <div className="barber-experience-image">
              <img src="images/barbearia-servico.webp" alt="Barbeiro realizando um corte com máquina e pente" loading="lazy" />
            </div>
            <div className="barber-experience-copy">
              <p className="barber-kicker">OFÍCIO ANTES DE TENDÊNCIA</p>
              <h2 id="experience-title">O melhor corte é aquele que continua bom depois.</h2>
              <p>
                A proposta da FIO é entender rotina, textura e estilo antes de começar.
                O resultado precisa fazer sentido no espelho — e nos dias seguintes.
              </p>
              <ul>
                <li><Check aria-hidden="true" /> Avaliação antes de cada serviço</li>
                <li><Check aria-hidden="true" /> Produtos escolhidos para o seu fio</li>
                <li><Check aria-hidden="true" /> Orientação simples para manter em casa</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="barber-booking section-shell" id="planejar" aria-labelledby="booking-title">
          <div className="booking-intro">
            <p>SIMULADOR DE AGENDAMENTO</p>
            <h2 id="booking-title">Monte seu horário.</h2>
            <span>Escolha o serviço e um horário para visualizar o resumo. Nenhum dado será enviado.</span>
          </div>
          <form
            className="booking-panel"
            onSubmit={(event) => {
              event.preventDefault()
              setConfirmed(true)
            }}
          >
            <fieldset>
              <legend>1. Escolha o serviço</legend>
              <div className="booking-options">
                {services.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    className={selectedService === item.id ? 'is-active' : ''}
                    aria-pressed={selectedService === item.id}
                    onClick={() => {
                      setSelectedService(item.id)
                      setConfirmed(false)
                    }}
                  >
                    {item.name}<span>R$ {item.price}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>2. Escolha um horário para sexta-feira</legend>
              <div className="booking-options time-options">
                {times.map((time) => (
                  <button
                    type="button"
                    key={time}
                    className={selectedTime === time ? 'is-active' : ''}
                    aria-pressed={selectedTime === time}
                    onClick={() => {
                      setSelectedTime(time)
                      setConfirmed(false)
                    }}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="booking-summary">
              <div>
                <span>Resumo</span>
                <strong>{service.name} · sexta, {selectedTime}</strong>
                <small>{service.duration} · R$ {service.price}</small>
              </div>
              <button className="booking-submit" type="submit">
                Revisar simulação <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
            {confirmed && (
              <div className="booking-confirmation" role="status">
                <div>
                  <Check aria-hidden="true" />
                  <p><strong>Simulação concluída.</strong><br />{service.name}, sexta-feira às {selectedTime}. Nenhum horário real foi reservado.</p>
                </div>
                <button type="button" onClick={() => setConfirmed(false)}>
                  <RotateCcw size={16} aria-hidden="true" /> Refazer
                </button>
              </div>
            )}
          </form>
        </section>

        <section className="barber-contact section-shell" id="contato" aria-labelledby="contact-title">
          <div>
            <p className="barber-kicker">QUANDO QUISER CHEGAR</p>
            <h2 id="contact-title">A cadeira está pronta.</h2>
          </div>
          <div className="barber-contact-details">
            <p><MapPin aria-hidden="true" /><span><strong>Endereço ilustrativo</strong><br />Centro, São Paulo — SP</span></p>
            <p><Clock aria-hidden="true" /><span><strong>Terça a sábado</strong><br />10h às 21h</span></p>
          </div>
        </section>
      </main>

      <footer className="barber-footer section-shell">
        <a className="site-brand" href="#top"><Scissors size={22} aria-hidden="true" /> FIO<span className="brand-dot">.</span></a>
        <p>Projeto conceitual. Marca, preços, endereço e simulação de agendamento são fictícios.</p>
      </footer>
    </div>
  )
}
