
import { Heart, Sparkles } from 'lucide-react'

// Função recebida do App para reiniciar a experiência.
interface FinishedProps {
  onRestart: () => void
}

// Corações decorativos da tela final.
const floatingHearts = [
  { id: 1, position: 'heart-one' },
  { id: 2, position: 'heart-two' },
  { id: 3, position: 'heart-three' },
  { id: 4, position: 'heart-four' },
  { id: 5, position: 'heart-five' },
]

function Finished({ onRestart }: FinishedProps) {
  return (
    <section className="finished-page">

      {/* Elementos decorativos animados. */}
      <div className="finished-decorations" aria-hidden="true">
        {floatingHearts.map((heart) => (
          <Heart
            key={heart.id}
            className={`floating-heart ${heart.position}`}
            fill="currentColor"
          />
        ))}
      </div>

      {/* Conteúdo principal do encerramento. */}
      <div className="finished-content">

        <div className="finished-sparkles">
          <Sparkles size={19} />
          <span>UM ÚLTIMO RECADO</span>
          <Sparkles size={19} />
        </div>

        <div className="finished-heart">
          <Heart size={48} fill="currentColor" />
        </div>

        <div className="gold-line" />

        <h1>
          Eu te amo,
          <span> hoje e sempre.</span>
        </h1>

        <p className="finished-message">
          Se eu pudesse escolher novamente,
          escolheria você em cada uma das minhas vidas.
        </p>

        <p className="finished-message">
          Obrigada por mais um Natal ao seu lado,
          por cada sorriso, cada abraço e por continuar
          construindo essa história comigo.
        </p>

        <p className="finished-highlight">
          Esse foi o nosso quinto Natal.
          Que seja apenas o começo de tantos outros.
        </p>

        <div className="finished-divider">
          <span />
          <Heart size={17} fill="currentColor" />
          <span />
        </div>

        <span className="finished-signature">
          COM TODO O MEU AMOR,
          <strong>PARA SEMPRE NÓS DUAS.</strong>
        </span>

        <button
          type="button"
          className="finished-restart-button"
          onClick={onRestart}
        >
          Reviver nossa história
          <Heart size={17} />
        </button>

      </div>

      <span className="finished-footer">
        O 5º NATAL DE MUITOS QUE VIRÃO
      </span>

    </section>
  )
}

export default Finished
