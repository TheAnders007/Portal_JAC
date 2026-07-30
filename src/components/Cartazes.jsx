import FragmentosSertaoCartaz from '../assets/cartazes/fragmentosSertao.png'
import CinzasCartaz from '../assets/cartazes/cinzas.png'
import EuNaoPediPraNascerCartaz from '../assets/cartazes/euNaoPediPraNascer.png'
import GarotasDoRadioCartaz from '../assets/cartazes/garotasDoRadio.png'
import PagadorDePromessasCartaz from '../assets/cartazes/pagadorDePromessas.png'
import AndriaCartaz from '../assets/cartazes/andria.png'
import DivinasCartaz from '../assets/cartazes/divinas.png'
import RaizCinzasCartaz from '../assets/cartazes/raizCinzas.png'
import BichoDe7CabecasCartaz from '../assets/cartazes/bichoDe7Cabecas.png'
import OlhosCapituCartaz from '../assets/cartazes/olhosCapitu.png'
import VozPresasCartaz from '../assets/cartazes/vozPresas.png'
import RasgosCartaz from '../assets/cartazes/rasgos.png'
import AfronesiaCartaz from '../assets/cartazes/afronesia.png'

import './Cartazes.css'

function Cartazes() {
    const listCartazes = [FragmentosSertaoCartaz, EuNaoPediPraNascerCartaz, CinzasCartaz, GarotasDoRadioCartaz,
                          PagadorDePromessasCartaz, AndriaCartaz, DivinasCartaz, RaizCinzasCartaz, BichoDe7CabecasCartaz,
                          OlhosCapituCartaz, VozPresasCartaz, RasgosCartaz, AfronesiaCartaz
    ];

    const indexCartazes = [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10, 11], [12, 0, 1, 2], [3, 4, 5, 6],
                           [7, 8, 9, 10], [11, 12, 0, 1], [2, 3, 4, 5], [6, 7, 8, 9], [10, 11, 12, 0], [1, 2, 3, 4], [5, 6, 7, 8]]

    return (
        <div className='muralContainer'>
            <section className='cartazesMural'>
                {indexCartazes.map((lista) => {
                    return (
                        <section className="cartazesColuna">
                            {lista.map((index) => {
                                return (<img className="cartaz" src={listCartazes[index]}/>)})
                            }
                        </section>
                    )
                })}
                <section className="cartazesColuna">

                </section>
              
            </section>
        </div>
    )
}

export default Cartazes;