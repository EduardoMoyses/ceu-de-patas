import styles from './petDestaque.module.css'
import IconPata from '../reutilizaveis/iconPata'
import Botao from './../reutilizaveis/botao'
import IconCalendario from '../reutilizaveis/calendarioicon'
import PortePequeno from '../reutilizaveis/pequeno'
import PorteMedio from '../reutilizaveis/medio'
import PorteGrande from '../reutilizaveis/grande'
import pets from '../reutilizaveis/pets'

function PetsDestaque () {
    return (
        <>
            <div className={styles.destaque}>
                <div className={styles.titulo}>
                    <IconPata icone={styles.icone}/>
                    <h1>Encontre seu novo melhor amigo!</h1>
                    <IconPata icone={styles.icone}/>
                </div>

                <p className={styles.paragrafo}>História diferentes, um mesmo desejo: encontrar um lar cheio de amor.</p>

                <div className={styles.contentPet}>
                    {pets.filter((pet) => pet.id <= 4).map((pet) => (
                        <div className={styles.pets} key={pet.id}>
                            <div>
                                <img src={pet.imagem} alt={pet.alt} />
                            </div>

                            <div className={styles.contentText}>
                                <h2>{pet.nome}</h2>
                                <p>
                                    <IconCalendario icone={styles.iconeInfo}/>
                                    {pet.idade}
                                </p>
                                <p>
                                    <IconPata icone={styles.iconeInfo}/>
                                    {pet.raca}
                                </p>
                                <p>
                                    {pet.porte === 'Pequeno' && <PortePequeno icone={styles.iconeInfo}/>}
                                    {pet.porte === 'Médio' && <PorteMedio icone={styles.iconeInfo}/>}
                                    {pet.porte === 'Grande' && <PorteGrande icone={styles.iconeInfo}/>}
                                    {pet.porte}
                                </p>
                                <p>{pet.descricao}</p>

                                <div className={styles.containerBotao}>
                                    <Botao classe={styles.botao} text='Quero adotar!'/>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default PetsDestaque