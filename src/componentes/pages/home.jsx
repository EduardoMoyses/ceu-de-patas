import Menu from '../reutilizaveis/menu'
import Banner from './../layout/banner'
import PetsDestaque from './../layout/petsDestaque'
import MaisAnimais from './../layout/maisAnimais'
import AvisoFinal from './../layout/avisoFinal'

function Home() {
    return (
        <>
            <Menu/>
            <Banner/>
            <PetsDestaque/>
            <MaisAnimais/>
            <AvisoFinal/>
        </>
    )
}

export default Home