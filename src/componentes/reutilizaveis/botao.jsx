import styles from './botao.module.css'
import IconPata from './iconPata'

function Botao({text,clicar,classe}) {
    return (

        <>
            <button className={classe} onClick={clicar}>
                
                <IconPata/>

                {text}
                </button>
        </>
        
    )
}

export default Botao