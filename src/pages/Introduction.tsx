
import { Sparkles, Heart, Gift } from 'lucide-react'

// Recebe a função responsável por iniciar a experiência.
interface IntroductionProps {
  onStart: () => void
}

function Introduction({ onStart }: IntroductionProps) {
  return (
    <section className="introduction">

      <div className="decoration">
        <Sparkles size={18} />
        <Heart size={14} />
        <Sparkles size={12} />
      </div>

      <div className="introduction-content">

        <span className="eyebrow">
          UM PRESENTE FEITO COM AMOR
        </span>

        <div className="gold-line" />

        <h1>
          O 5º Natal
          <span> de muitos que virão</span>
        </h1>

        <p className="introduction-message">
          Mais um Natal ao seu lado.
          E, se depender de mim,
          muitos e muitos ainda virão.
        </p>

        <div className="heart-divider">
          <span />
          <Heart size={17} fill="currentColor" />
          <span />
        </div>

        <p className="invitation">
          Preparei algo especial para você...
        </p>

        <button
          className="start-button"
          onClick={onStart}
        >
          <Gift size={19} />
          Começar nossa história
        </button>

        <span className="footer-message">
          COM TODO O MEU AMOR
        </span>

      </div>
    </section>
  )
}

export default Introduction
