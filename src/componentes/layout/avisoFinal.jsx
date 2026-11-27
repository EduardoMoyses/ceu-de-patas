import styles from './avisoFinal.module.css'
import IconPata from '../reutilizaveis/iconPata'
import caoGato from './../../img/banner/caogato.png'

function AvisoFinal() {
    const etapas = [
        {
            numero: 1,
            icone: '🔎',
            titulo: 'Escolha seu companheiro:',
            descricao: 'Conheça os animais disponíveis.'
        },
        {
            numero: 2,
            icone: '💬',
            titulo: 'Entre em contato:',
            descricao: 'Converse com nossa equipe.'
        },
        {
            numero: 3,
            icone: '🛡️',
            titulo: 'Passe pela avaliação:',
            descricao: 'Realizamos uma entrevista para garantir um lar adequado.'
        },
        {
            numero: 4,
            icone: '💙',
            titulo: 'Prepare-se para amar:',
            descricao: 'Após a aprovação, você poderá receber seu novo companheiro!'
        }
    ]

    return (
        <>
            <div className={styles.passoApasso}>
                <div className={styles.titulo}>
                    <IconPata />
                    <h2>Adote. É mais fácil do que parece!</h2>
                    <IconPata />
                </div>

                <div className={styles.etapas}>
                    {etapas.map((etapa) => (
                        <div className={styles.etapa} key={etapa.numero}>
                            <div className={styles.numero}>
                                {etapa.numero}
                            </div>

                            <div className={styles.icone}>
                                {etapa.icone}
                            </div>

                            <div className={styles.conteudo}>
                                <h3>{etapa.titulo}</h3>
                                <p>{etapa.descricao}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className={styles.bannerFinal}>
                <img src={caoGato} alt="Cachorro e gato juntos" />

                <div className={styles.bannerTexto}>
                    <h2>Juntos, podemos transformar histórias.</h2>
                    <p>
                        Por trás de cada adoção existe uma história de cuidado,
                        esperança e transformação. Por isso, o Céu de Patas apoia
                        o trabalho do Instituto Laços de Patas.
                    </p>

                    <div className={styles.bannerInfo}>
                        <span>🐾 Animais resgatados</span>
                        <span>💙 Adoções realizadas</span>
                        <span>🏠 Animais acolhidos</span>
                    </div>
                </div>

                <div className={styles.logoInstituto}>
                    <span>♡</span>
                    <strong>Instituto<br />Céu de Patas</strong>
                </div>
            </div>
        </>
    )
}

export default AvisoFinal
