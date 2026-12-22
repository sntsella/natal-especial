
import { useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

import Introduction from './pages/Introduction'
import LoveLetter from './pages/LoveLetter'
import OurStory from './pages/OurStory'
import GiftReveal from './pages/GiftReveal'
import Finished from './pages/Finished'

// Define todas as etapas da experiência.
type Stage =
  | 'introduction'
  | 'letter'
  | 'story'
  | 'gift'
  | 'finished'

function App() {
  // Controla a etapa atual da experiência.
  const [stage, setStage] = useState<Stage>('introduction')

  // Referência ao elemento de áudio.
  const audioRef = useRef<HTMLAudioElement>(null)

  // Controla o botão de música.
  const [isPlaying, setIsPlaying] = useState(false)

  // Inicia a experiência e a música.
  async function handleStart() {
    setStage('letter')

    const audio = audioRef.current

    if (!audio) return

    try {
      audio.volume = 0.35
      await audio.play()
      setIsPlaying(true)
    } catch (error) {
      console.error('Não foi possível iniciar a música:', error)
      setIsPlaying(false)
    }
  }

  // Pausa ou retoma a música.
  async function toggleMusic() {
    const audio = audioRef.current

    if (!audio) return

    if (audio.paused) {
      try {
        await audio.play()
        setIsPlaying(true)
      } catch (error) {
        console.error('Não foi possível reproduzir a música:', error)
        setIsPlaying(false)
      }
    } else {
      audio.pause()
      setIsPlaying(false)
    }
  }

  // Reinicia a experiência sem interromper a música.
  function handleRestart() {
    setStage('introduction')
  }

  return (
    <main className="app-container">

      {/* Música compartilhada por todas as etapas. */}
      <audio
        ref={audioRef}
        src="/music/dandelions.mp3"
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Controle da trilha sonora. */}
      {stage !== 'introduction' && (
        <button
          type="button"
          className="music-control"
          onClick={toggleMusic}
          aria-label={isPlaying ? 'Pausar música' : 'Reproduzir música'}
          title={isPlaying ? 'Pausar música' : 'Reproduzir música'}
        >
          {isPlaying ? (
            <Volume2 size={19} />
          ) : (
            <VolumeX size={19} />
          )}
        </button>
      )}

      {/* Primeira etapa: apresentação. */}
      {stage === 'introduction' && (
        <Introduction onStart={handleStart} />
      )}

      {/* Segunda etapa: carta. */}
      {stage === 'letter' && (
        <LoveLetter
          onContinue={() => setStage('story')}
        />
      )}

      {/* Terceira etapa: álbum de fotografias. */}
      {stage === 'story' && (
        <OurStory
          onContinue={() => setStage('gift')}
        />
      )}

      {/* Quarta etapa: revelação do presente. */}
      {stage === 'gift' && (
        <GiftReveal
          onFinish={() => setStage('finished')}
        />
      )}

      {/* Última etapa: encerramento especial. */}
      {stage === 'finished' && (
        <Finished onRestart={handleRestart} />
      )}

    </main>
  )
}

export default App
