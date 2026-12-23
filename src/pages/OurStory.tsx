import { Heart, Sparkles } from 'lucide-react'

// Cada objeto representa uma lembrança.
// Para adicionar novas fotos, basta adicionar outro objeto nesta lista.
// Fotos que compõem nosso álbum de melhores momentos.
// Para trocar uma foto, basta alterar o caminho da imagem.

const memories = [
  {
    title: 'Maceió, nós duas e o mar',
    subtitle: 'Nossa viagem de 2024',
    image: `${import.meta.env.BASE_URL}memories/foto-6.JPG`,
    size: 'large',
  },
  {
    title: 'Um momento só nosso',
    subtitle: 'Daqueles que merecem ser lembrados',
    image: `${import.meta.env.BASE_URL}memories/foto-2.JPG`,
    size: 'small',
  },
  {
    title: 'Nossas pequenas aventuras',
    subtitle: 'Sempre juntas',
    image: `${import.meta.env.BASE_URL}memories/foto-7.JPG`,
    size: 'small',
  },
  {
    title: 'Mais uma lembrança especial',
    subtitle: 'Um pedacinho da nossa história',
    image: `${import.meta.env.BASE_URL}memories/foto-4.JPG`,
    size: 'small',
  },
  {
    title: 'Segunda copa',
    subtitle: 'tão sonhado Hexa',
    image: `${import.meta.env.BASE_URL}memories/foto-8.JPG`,
    size: 'small',
  },
  {
    title: 'Nós duas',
    subtitle: 'Meu lugar favorito',
    image: `${import.meta.env.BASE_URL}memories/foto-5.JPG`,
    size: 'small',
  },
]


interface OurStoryProps {
  onContinue: () => void
}

function OurStory({ onContinue }: OurStoryProps) {
  return (
    <section className="story-page">

      {/* Decoração do topo. */}
      <div className="story-decoration">
        <Sparkles size={17} />
        <Heart size={15} />
        <Sparkles size={17} />
      </div>

      {/* Apresentação do álbum. */}
      <header className="story-header">
        <span className="eyebrow">UM ÁLBUM SÓ NOSSO</span>

        <div className="gold-line" />

        <h1>
          Momentos que
          <span> guardo com carinho</span>
        </h1>

        <p>
          Algumas lembranças merecem ser revividas
          quantas vezes a gente quiser.
        </p>
      </header>

      {/* Galeria de lembranças. */}
      <div className="memory-gallery">
        {memories.map((memory, index) => (
          <article
            className={`memory-card ${memory.size === 'large' ? 'memory-card-large' : ''}`}
            key={`${memory.title}-${index}`}
          >
            <div className="memory-image-container">

              {/* Mostra a foto quando o caminho da imagem estiver preenchido. */}
              {memory.image ? (
                <img
                  src={memory.image}
                  alt={memory.title}
                  className="memory-image"
                />
              ) : (
                // Espaço reservado para uma foto que será adicionada depois.
                <div className="memory-placeholder">
                  <Heart size={30} />
                  <span></span>
                </div>
              )}

              <div className="memory-image-overlay" />

              <span className="memory-number">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>

            <div className="memory-caption">
              <div>
                <h2>{memory.title}</h2>
                <p>{memory.subtitle}</p>
              </div>

              <Heart
                size={19}
                className="memory-heart"
                fill="currentColor"
              />
            </div>
          </article>
        ))}
      </div>

      {/* Mensagem de encerramento do álbum. */}
      <div className="story-ending">
        <Heart size={25} fill="currentColor" />

        <h2>E ainda temos tantos momentos pela frente...</h2>

        <p>
          Que sorte a minha poder viver tudo isso
          com você e construir tantas outras lembranças.
        </p>

        <span>COM AMOR, PARA SEMPRE NÓS</span>
      </div>

      <button
        className="continue-button"
        onClick={onContinue}
      >
        Continuar
        <Heart size={17} />
      </button>

    </section>
  )
}

export default OurStory
