import { HeaderContainer } from "./Header.styles";

export default function HeaderGeral(){
    return(
        <HeaderContainer style={{justifyContent: "center"}}>
            <button style={{position: "absolute", left: "24px"}}> RETORNAR </button>
            <span> Ranking </span>
        </HeaderContainer>
    )
}

