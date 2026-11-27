import styles from './../layout/maisAnimais.module.css'
import IconPata from './../reutilizaveis/iconPata'
import pets from './../reutilizaveis/pets'
import Botao from './../reutilizaveis/botao'

function maisAnimais() {
    return (
        <div className={styles.container}>
           <div className={styles.titulo}>
               <IconPata icone={styles.icone}/> <h2>Conheça também nossos animais disponíveis!</h2> <IconPata icone={styles.icone}/>
           </div>

           <div className={styles.card}>
                {pets.filter((pet) => pet.id >= 5).map((pet) => (
                    <div className={styles.pets} key={pet.id}>
                        <div className={styles.image}>
                            <img src={pet.imagem} alt={pet.alt} />
                        </div>

                        <div className={styles.content}>
                            <h3>{pet.nome}</h3>
                            <p>{pet.raca}</p>
                        </div>
                         <div className={styles.containerBotao}>
                            <Botao classe={styles.botao} text='Consultar disponibilidade'/>
                        </div>
                    </div>
                ))}
           </div>

        </div>
    )
}

export default maisAnimais