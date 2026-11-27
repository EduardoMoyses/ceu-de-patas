import styles from './banner.module.css'
import Botao from "../reutilizaveis/botao"

function Banner() {
    return (
        <div className={styles.banner}>
            <div className={styles.content}>
                <h1 className={styles.titulo}>Um novo lar <br className={styles.ocultar}/> pode mudar <br className={styles.ocultar}/> <span>duas vidas.</span></h1>
                <p className={styles.paragrafo}>
                    No céu de Patas, acreditamos <br className={styles.ocultar}/> que todo animal merece amor,<br className={styles.ocultar}/>
                    cuidado e uma família para <br className={styles.ocultar}/>chamar de sua.
                    Conheça nossos <br className={styles.ocultar}/>animais e descubra como<br className={styles.ocultar}/> transforma uma vida por meio<br className={styles.ocultar}/> da adoção
                </p>

                <div className={styles.botoes}>
                <Botao text='Quero Adotar!' classe={styles.botao}/>
                <Botao text='conheça nossos animais!' classe={styles.botao2}/>
            </div>
            </div>
        </div>
    )

}

export default Banner