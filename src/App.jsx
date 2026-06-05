import { useMemo, useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    nome: '',
    empresa: '',
    telefone: '',
    tipoProjeto: 'Divisorias Eucatex',
    prazo: 'ate-30-dias',
    mensagem: '',
    canal: 'whatsapp',
  })

  const emailContato = 'passoapassodivisoriaseforros@hotmail.com'
  const whatsappContato = '5581986804979'

  const serviceCards = useMemo(
    () => [
      {
        title: 'Divisorias Eucatex',
        text: 'Privacidade, acabamento profissional e montagem limpa para ambientes corporativos.',
      },
      {
        title: 'Divisorias e Forros em PVC',
        text: 'Durabilidade e baixa manutencao para areas que precisam de praticidade no dia a dia.',
      },
      {
        title: 'Drywall e Forros Drywall',
        text: 'Flexibilidade para criar ambientes modernos com desempenho termico e acustico.',
      },
      {
        title: 'Box e Forro Isopor',
        text: 'Solucoes inteligentes para acabamento final e conforto com melhor custo-beneficio.',
      },
    ],
    [],
  )

  const updateField = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  const buildLeadMessage = () => {
    return [
      'Olá, equipe Passo a Passo!',
      '',
      `Meu nome: ${formData.nome}`,
      `Empresa: ${formData.empresa || 'Nao informado'}`,
      `Telefone: ${formData.telefone || 'Nao informado'}`,
      `Tipo de projeto: ${formData.tipoProjeto}`,
      `Prazo desejado: ${formData.prazo}`,
      '',
      'Contexto do projeto:',
      formData.mensagem || 'Gostaria de receber orientacao e proposta.',
    ].join('\n')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const bodyMessage = buildLeadMessage()
    const subject = encodeURIComponent('Solicitacao de proposta - Passo a Passo')

    if (formData.canal === 'email') {
      const mailto = `mailto:${emailContato}?subject=${subject}&body=${encodeURIComponent(bodyMessage)}`
      window.location.href = mailto
      return
    }

    const whatsappUrl = `https://wa.me/${whatsappContato}?text=${encodeURIComponent(bodyMessage)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <main>
      <header className="hero">
        <p className="kicker">Passo a Passo Divisorias e Forros</p>
        <h1>
          Seu ambiente profissional pode contar uma nova historia em poucos dias.
        </h1>
        <p className="hero-text">
          Voce comeca com um espaco comum. A sua equipe trabalha sem foco, recebe clientes em um
          ambiente sem identidade e perde produtividade em silencio. A virada acontece quando
          layout, conforto e acabamento passam a trabalhar a favor do seu negocio.
        </p>
        <div className="hero-cta">
          <a href="#contato" className="btn btn-primary">
            Quero meu projeto
          </a>
          <a
            href="https://www.passoapassodivisorias.com.br/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            Ver empresa
          </a>
        </div>
      </header>

      <section className="story-strip" aria-label="Diferenciais principais">
        <article>
          <h2>Excelencia no fornecimento e instalacao</h2>
          <p>Da primeira medicao ao acabamento final, cada detalhe e pensado para durar.</p>
        </article>
        <article>
          <h2>Execucao limpa e organizada</h2>
          <p>Equipe focada em reduzir impactos na rotina da sua empresa durante a obra.</p>
        </article>
        <article>
          <h2>Decisao tecnica, resultado comercial</h2>
          <p>Projetos que melhoram conforto, imagem e confianca para quem entra no seu espaco.</p>
        </article>
      </section>

      <section className="services" id="servicos">
        <div className="section-title">
          <p className="kicker">Solucoes profissionais</p>
          <h2>Estrutura certa para cada fase de crescimento da sua empresa</h2>
        </div>
        <div className="service-grid">
          {serviceCards.map((service) => (
            <article key={service.title} className="service-card">
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="journey" aria-label="Jornada do cliente">
        <div className="section-title">
          <p className="kicker">Como funciona</p>
          <h2>Da ideia ao ambiente pronto, sem surpresas</h2>
        </div>
        <ol>
          <li>
            <span>1</span>
            <div>
              <h3>Diagnostico do ambiente</h3>
              <p>Entendemos metas, fluxo e necessidades reais de quem usa o espaco todos os dias.</p>
            </div>
          </li>
          <li>
            <span>2</span>
            <div>
              <h3>Planejamento tecnico</h3>
              <p>Definimos solucao, materiais e cronograma para voce decidir com seguranca.</p>
            </div>
          </li>
          <li>
            <span>3</span>
            <div>
              <h3>Execucao e entrega</h3>
              <p>Instalacao profissional com foco em acabamento, prazo e confiabilidade.</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="proof" aria-label="Prova de confianca">
        <blockquote>
          "Quando voce escolhe a estrutura certa, o seu espaco deixa de ser apenas metragem e
          passa a vender profissionalismo antes da primeira palavra."
        </blockquote>
      </section>

      <section className="contact" id="contato">
        <div className="contact-copy">
          <p className="kicker">Proximo passo</p>
          <h2>Fale com a Passo a Passo e receba orientacao para o seu projeto</h2>
          <p>
            Preencha o formulario em 1 minuto. Voce escolhe se prefere continuar por WhatsApp ou
            por e-mail.
          </p>
          <ul>
            <li>WhatsApp: (81) 98680-4979</li>
            <li>E-mail: passoapassodivisoriaseforros@hotmail.com</li>
          </ul>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="nome">Nome</label>
          <input id="nome" name="nome" value={formData.nome} onChange={updateField} required />

          <label htmlFor="empresa">Empresa</label>
          <input id="empresa" name="empresa" value={formData.empresa} onChange={updateField} />

          <label htmlFor="telefone">Telefone</label>
          <input
            id="telefone"
            name="telefone"
            value={formData.telefone}
            onChange={updateField}
            placeholder="(00) 00000-0000"
          />

          <label htmlFor="tipoProjeto">Tipo de projeto</label>
          <select
            id="tipoProjeto"
            name="tipoProjeto"
            value={formData.tipoProjeto}
            onChange={updateField}
          >
            <option>Divisorias Eucatex</option>
            <option>Divisorias em PVC</option>
            <option>Drywall</option>
            <option>Forros PVC</option>
            <option>Forros Drywall</option>
            <option>Forro Isopor</option>
            <option>Box</option>
          </select>

          <label htmlFor="prazo">Prazo desejado</label>
          <select id="prazo" name="prazo" value={formData.prazo} onChange={updateField}>
            <option value="ate-15-dias">Ate 15 dias</option>
            <option value="ate-30-dias">Ate 30 dias</option>
            <option value="ate-60-dias">Ate 60 dias</option>
            <option value="planejamento">Sem urgencia, em planejamento</option>
          </select>

          <label htmlFor="mensagem">Mensagem</label>
          <textarea
            id="mensagem"
            name="mensagem"
            rows="4"
            value={formData.mensagem}
            onChange={updateField}
            placeholder="Conte rapidamente sobre o que voce precisa..."
          />

          <fieldset>
            <legend>Canal de contato</legend>
            <label className="radio">
              <input
                type="radio"
                name="canal"
                value="whatsapp"
                checked={formData.canal === 'whatsapp'}
                onChange={updateField}
              />
              WhatsApp
            </label>
            <label className="radio">
              <input
                type="radio"
                name="canal"
                value="email"
                checked={formData.canal === 'email'}
                onChange={updateField}
              />
              E-mail
            </label>
          </fieldset>

          <button type="submit" className="btn btn-primary">
            Enviar e iniciar atendimento
          </button>
        </form>
      </section>
    </main>
  )
}

export default App
