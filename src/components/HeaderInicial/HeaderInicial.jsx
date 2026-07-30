import { HeaderContainer, FotoPerfil } from "./HeaderInicial.styles";
import cores from "../../theme";
import fotoAnderson from "../../assets/fotos/equipe/anderson.jpg"

function HeaderInicial() {
    return (
        <HeaderContainer>
            <div style={{display: "flex", alignItems: "center", gap: "24px"}}>
                <FotoPerfil src={fotoAnderson} />
                <div>
                    <span> Boas Vindas! </span>
                    <br />
                    <span style={{ fontWeight: "500", fontSize: "18px" }}> Anderson Maia </span>
                </div>
            </div>

            <button style={{display: "flex", alignItems: "center", padding: "10px", border: "none", borderRadius: "50%"}}>
                <span className="material-symbols-outlined" style={{color: cores.azul_principal}}> notifications </span>
            </button>
        </HeaderContainer>
    )
}

export default HeaderInicial;