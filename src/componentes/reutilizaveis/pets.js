import caoB from './../../img/petsDestaques/cao-branco.png'
import caoM from './../../img/petsDestaques/cao-marrom.png'
import gatoP from './../../img/petsDestaques/gato-Preto.png'
import gatoB from './../../img/petsDestaques/gato-Rajado.png'
import luna from './../../img/maisAnimais/luna.png'
import oliver from './../../img/maisAnimais/oliver.png'
import max from './../../img/maisAnimais/max.png'

const pets = [
    {
        id: 1,
        nome: 'Thor',
        idade: '2 anos',
        raca: 'SRD',
        porte: 'Médio',
        descricao: 'Dócil, brincalhão e muito carinhoso!',
        imagem: caoB,
        alt: 'Cão branco'
    },
    {
        id: 2,
        nome: 'Mia',
        idade: '1 ano',
        raca: 'SRD',
        porte: 'Pequeno',
        descricao: 'Calma, amorosa e companheira.',
        imagem: gatoP,
        alt: 'Gato preto'
    },
    {
        id: 3,
        nome: 'Luke',
        idade: '3 anos',
        raca: 'SRD',
        porte: 'Grande',
        descricao: 'Alegre, protetor e cheio de energia.',
        imagem: caoM,
        alt: 'Cão marrom'
    },
    {
        id: 4,
        nome: 'Tom',
        idade: '2 anos',
        raca: 'SRD',
        porte: 'Médio',
        descricao: 'Brincalhão e muito esperto.',
        imagem: gatoB,
        alt: 'Gato rajado'
    },
    {
        id:5,
        nome: 'Luna',
        idade: '1 ano',
        raca: 'splitz-alemão',
        imagem: luna,
        alt: 'splitz-Alemão'
    },
    {
        id:6,
        nome: 'Oliver',
        idade: '2 ano',
        raca: 'Siamés',
        imagem: oliver,
        alt: 'Siamés'
    },
    {
        id:7,
        nome: 'Max',
        idade: '3 ano',
        raca: 'Golden Retriever',
        imagem: max,
        alt: 'Golden Retriever'
    }
]

export default pets
