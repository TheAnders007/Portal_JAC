import { BtnChevron, InfosPecaCard, Summary } from "./Ranking.styles";
import rankingData from "../rankingData.json"
import garotasDoRadio from "../assets/cartazes/garotasDoRadio.png";
import euNaoPediPraNascer from "../assets/cartazes/euNaoPediPraNascer.png"
import { useEffect, useState } from "react";
import HeaderGeral from "../components/Header/HeaderGeral";

function Ranking() {
    const [rankingPecas, setRankingPecas] = useState(() => rankingData.map((peca) => ({ ...peca, estaAberto: false })));

    const imagensCartaz = {
        garotasDoRadio: garotasDoRadio,
        euNaoPediPraNascer: euNaoPediPraNascer,
    };

    function toqueChevron(id) {
        setRankingPecas((prevRanking) => {
            return prevRanking.map((peca) => {
                if (peca.id === id) {
                    return { ...peca, estaAberto: !peca.estaAberto };
                }
                return peca;
            })
        })
    }

    return (
        <>
            <HeaderGeral/>

            <main style={{ padding: "24px" }}>
                <h2> Classificação </h2>
                {rankingPecas.map((pecaDados) => {
                    return (
                        <div onClick={() => toqueChevron(pecaDados.id)} style={{ border: "2px solid #e5e5e5", borderRadius: "8px", overflow: "hidden", marginBottom: "24px" }}>
                            <Summary>
                                <div style={{ display: "flex", alignItems: "center" }}>
                                    <img src={imagensCartaz[pecaDados.cartaz]}></img>
                                    <InfosPecaCard>
                                        <div>
                                            <h3 style={{ fontSize: "24px" }}> {pecaDados.titulo} </h3>
                                            <span style={{ fontSize: "18px", color: "#667085" }}> {pecaDados.turma} </span>
                                        </div>
                                        {pecaDados.estaAberto ? "" : <span> <b> Nota: </b> {pecaDados.notaTotal} </span>}
                                    </InfosPecaCard>
                                </div>

                                <BtnChevron>
                                    <span className="material-symbols-outlined"> {pecaDados.estaAberto ? "keyboard_arrow_up" : "keyboard_arrow_down"} </span>
                                </BtnChevron>
                            </Summary>

                            <div>
                                {pecaDados.estaAberto ? <div>
                                    {pecaDados.notasCriterios.map((criterio) => {
                                        return (
                                            <>
                                                <div style={{ display: "flex", justifyContent: "space-between", padding: "8px" }}>
                                                    <span> {criterio.nome} </span>
                                                    <span> {criterio.nota} pontos </span>
                                                </div>
                                                <hr></hr>
                                            </>
                                        )
                                    })}

                                    <div style={{ display: "flex", justifyContent: "space-between", padding: "8px", backgroundColor: "rgba(9, 84, 199, 0.1)", color: "rgb(9, 84, 199)", fontWeight: "600" }}>
                                        <span> Total </span>
                                        <span> {pecaDados.notaTotal} pontos </span>
                                    </div>
                                </div> : ""}
                            </div>
                        </div>
                    )
                })}

            </main>

        </>
    )
}

export default Ranking;