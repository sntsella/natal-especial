
import { useState } from 'react'
import { Gift, Heart, Sparkles, Star } from 'lucide-react'

interface GiftRevealProps {
  onFinish: () => void
}

function GiftReveal({ onFinish }: GiftRevealProps) {
  // Controla a abertura da caixa de presente.
  const [isOpen, setIsOpen] = useState(false)

  // Inicia a animação e revela a mensagem.
  function handleOpenGift() {
    if (isOpen) return

    setIsOpen(true)
  }

  return (
    <section className="gift-page">

      {/* Decoração da etapa final. */}
      <div className="gift-decoration">
        <Sparkles size={18} />
        <Star size={14} />
        <Sparkles size={18} />
      </div>

      {!isOpen ? (
        <div className="gift-intro">

          <span className="eyebrow">
            UMA ÚLTIMA SURPRESA
          </span>

          <div className="gold-line" />

          <h1>
            Ainda existe
            <span> mais uma coisa...</span>
          </h1>

          <p>
            Porque uma história tão bonita
            merece terminar com uma surpresa.
          </p>

          {/* Caixa de presente interativa. */}
          <button
            className="gift-box-button"
            onClick={handleOpenGift}
            aria-label="Abrir o presente de Natal"
          >
            <div className={`gift-box ${isOpen ? 'gift-is-open' : ''}`}>
              <div className="gift-lid">
                <div className="gift-bow">
                  <span />
                  <span />
                </div>
              </div>

              <div className="gift-body">
                <div className="gift-ribbon-vertical" />
                <div className="gift-ribbon-horizontal" />
              </div>
            </div>
          </button>

          <span className="gift-hint">
            TOQUE NO PRESENTE PARA ABRIR
          </span>

        </div>
      ) : (
        <article className="gift-reveal">

          <div className="gift-reveal-icon">
            <Gift size={32} />
          </div>

          <span className="eyebrow">
            COM TODO O MEU AMOR
          </span>

          <h1>
            Surpresa,
            <span> meu bem!</span>
          </h1>

          <div className="gold-line" />

          <div className="gift-message">

            <p>
              Se você chegou até aqui, já sabe que cada
              pedacinho desse presente foi preparado
              pensando em você.
            </p>

            <p>
              Mas ainda falta uma parte: o seu presente
              de verdade não está dentro dessa tela.
            </p>

            <p>
              Ele está esperando para chegar até você,
              pelas minhas próprias mãos, acompanhado
              de um abraço bem apertado e de todo o amor
              que sinto por você.
            </p>

            <p className="gift-message-highlight">
              Porque eu queria que você tivesse algo
              especial para abrir, mas queria ainda mais
              estar pertinho de você nesse momento.
            </p>

          </div>

          <div className="gift-final-heart">
            <Heart size={26} fill="currentColor" />
          </div>

          <h2>
            Feliz nosso quinto Natal,
            meu bem.
          </h2>

          <p className="gift-final-message">
            Que esse seja apenas mais um de tantos
            Natais que ainda vamos viver juntas.
          </p>

          <span className="gift-signature">
            Eu te escolheria em todas as vidas, até por que você é a minha!
          </span>
          
          <span className="gift-signature">
            Eu te amo, meu amor.
          </span>

          <button
            className="continue-button gift-finish-button"
            onClick={onFinish}
          >
            Guardar esse momento
            <Heart size={17} />
          </button>

        </article>
      )}

    </section>
  )
}

export default GiftReveal
