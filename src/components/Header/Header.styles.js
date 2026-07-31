import styled from "styled-components";
import cores from '../../theme.js'

export const HeaderContainer = styled.header`
    width: 100%;
    height: 10vh;
    background: linear-gradient(to right, #CADDFC, #FFFEE5, #FFD9CC);
    padding: 12px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
`

export const FotoPerfil = styled.img`
    width: 50px;
    height: 50px;
    border-radius: 50%;
    aspect-ratio: 1/1;
    object-fit: cover;
    object-position: center;

    padding: 4px;
    background: conic-gradient(${cores.amarelo_principal} 33.3%, ${cores.azul_principal} 33.3%, ${cores.azul_principal} 66.6%, ${cores.vermelho_principal} 66.6%);
`