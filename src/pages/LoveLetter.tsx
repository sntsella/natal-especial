
import { useState } from 'react'
import { Heart, Sparkles } from 'lucide-react'

// Função recebida do App para avançar à próxima etapa.
interface LoveLetterProps {
    onContinue: () => void
}

function LoveLetter({ onContinue }: LoveLetterProps) {
    // Controla se a carta já foi revelada.
    const [isOpen, setIsOpen] = useState(false)

    // Controla a animação de abertura do envelope.
    const [isOpening, setIsOpening] = useState(false)

    // Anima o envelope antes de revelar a carta.
    function handleOpenLetter() {
        // Impede que a animação seja iniciada várias vezes.
        if (isOpening) return

        setIsOpening(true)

        // Aguarda a animação do envelope terminar.
        window.setTimeout(() => {
            setIsOpen(true)
        }, 850)
    }

    return (
        <section className="letter-page">

            <div className="letter-decoration">
                <Sparkles size={18} />
                <Heart size={15} />
                <Sparkles size={18} />
            </div>

            {!isOpen ? (
                <div className="envelope-intro">

                    <span className="eyebrow">
                        UMA MENSAGEM PARA VOCÊ
                    </span>

                    <h2>Antes de continuarmos...</h2>

                    <p>
                        Existe algo que quero te dizer.
                        Preparei cada palavra com muito amor.
                    </p>

                    {/* Envelope interativo */}
                    <button
                        className={`envelope-button ${isOpening ? 'is-opening' : ''}`}
                        onClick={handleOpenLetter}
                        disabled={isOpening}
                        aria-label="Abrir a carta de amor"
                    >
                        <div className="envelope">
                            <div className="envelope-back" />

                            <div className="envelope-paper">
                                <Heart size={30} />
                            </div>

                            <div className="envelope-flap" />

                            <div className="envelope-front" />

                            <div className="envelope-seal">
                                <Heart size={20} fill="currentColor" />
                            </div>
                        </div>
                    </button>

                    <span className="envelope-hint">
                        TOQUE NO ENVELOPE PARA ABRIR
                    </span>

                </div>
            ) : (
                <article className="love-letter">

                    <div className="letter-heading">
                        <Heart size={25} fill="currentColor" />
                        <span>PARA O MEU BEM</span>
                    </div>

                    <h2>Meu bem,</h2>

                    <div className="letter-body">

                        <p>
                            Tivemos um ano complicado de muitas formas.
                            Um ano que nos trouxe desafios, momentos difíceis
                            e situações que talvez nem imaginássemos enfrentar.
                            Mas, em nenhum momento, eu pensei em ficar longe de você.
                        </p>

                        <p>
                            Eu sinto você e te quero em cada espaço da minha vida,
                            em cada acontecimento, em cada plano e em cada
                            pedacinho do futuro que imagino.
                        </p>

                        <p>
                            Seu amor é o que me mantém com os pés no chão,
                            mas também é o que me faz sonhar. Sonhar com um futuro,
                            com uma família, com uma vida calma, com nossos planos
                            saindo do papel e com a felicidade de poder dividir
                            os dias com você.
                        </p>

                        <p>
                            Sou grata por você me permitir fazer parte da sua vida,
                            mesmo diante de todas as dificuldades. Saber que você
                            me escolhe da mesma forma que eu escolho você me deixa
                            imensamente feliz e realizada. Não existe sensação
                            melhor do que saber que, mesmo com tudo o que a vida
                            pode trazer, ainda temos uma à outra.
                        </p>

                        <p>
                            Quando imagino nosso futuro, imagino da forma mais
                            leve possível. Nós duas morando no litoral, construindo
                            nossa vida juntas, realizando nossos sonhos, aproveitando
                            nossas conquistas e encontrando felicidade nas pequenas
                            coisas. Mas, acima de qualquer lugar ou conquista,
                            o que mais desejo é poder compartilhar uma vida com você.
                        </p>

                        <p>
                            Eu te escolho mesmo nos dias difíceis, porque,
                            para mim, não existe um mundo em que você não esteja
                            comigo. Você é a mulher que escolhi quando ainda nem
                            sabia direito o que era amar. E hoje continuo escolhendo
                            você porque o seu amor por mim é uma das coisas mais
                            lindas e puras que eu poderia sentir.
                        </p>

                        <p>
                            Sei que ainda teremos muitos desafios, mas também
                            sei que quero viver tudo isso ao seu lado. Quero os
                            Natais, os aniversários, os dias comuns, as viagens,
                            as conquistas, os planos inesperados e até aqueles
                            dias em que tudo o que precisaremos será uma da outra.
                        </p>

                        <p className="letter-ending">
                            Que este seja apenas o nosso quinto Natal
                            de muitos que ainda virão.
                        </p>

                    </div>

                    <div className="letter-signature">
                        <Heart size={19} fill="currentColor" />
                        <p>Com todo o meu amor.</p>
                    </div>

                    <button
                        className="continue-button"
                        onClick={onContinue}
                    >
                        Continuar nossa história
                        <Heart size={17} />
                    </button>

                </article>
            )}

        </section>
    )
}

export default LoveLetter
