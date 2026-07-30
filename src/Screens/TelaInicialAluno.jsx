import HeaderInicial from "../components/HeaderInicial/HeaderInicial";
import Card from "../components/Card/Card"
import cardRanking from "../assets/cardRanking.png";
import cardAvaliar from "../assets/cardAvaliar.png";
import cardTurma from "../assets/cardTurma.png";

function TelaInicialAluno() {
    return (
        <>
            <HeaderInicial />
            <main style={{padding: "24px"}}>
                <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "24px"}}>
                    <Card src={cardRanking} />
                    <Card src={cardAvaliar} />
                    <Card src={cardTurma} />
                </div>
                <div style={{marginTop: "24px", display: "flex", flexDirection: "column", gap: "8px"}}>
                    <span> Precisa de Ajuda? Acesse o regulamento </span>
                    <button style={{
                                width: "100%", 
                                height: "48px", 
                                textAlign: "left", 
                                borderRadius: "8px", 
                                background: "none",
                                border: "1px solid #E5E5E5",
                                padding: "12px",
                            }}>
                        <a style={{display: "flex",
                                    alignItems: "center",
                                    gap: "12px",
                                    color: "black"}} 
                            href="https://drive.google.com/file/d/129dWP44wDvNZbPCPfxcyB9s3Mj7jLYtz/view?usp=drive_link">
                            <span class="material-symbols-outlined"> open_in_new </span>
                            <span> Regulamento JAC </span>
                        </a>
                    </button>
                </div>
            </main>
        </>
    )
}

export default TelaInicialAluno;