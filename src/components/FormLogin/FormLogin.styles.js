import styled from "styled-components";
import cores from '../../theme.js';

export const FormContainer = styled.form`
    position: relative;
    display: flex;
    flex-direction: column;
    padding: 36px;
    gap: 24px;
    background-color: white;
    width: 100vw;
    border-radius: 20px 20px 0 0;
    height: 55vh;
    margin-top: -5vh;
    z-index: 2;
`;

export const LabelInputGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`

export const FormInput = styled.input`
    font-size: 14px;
    height: 64px;
    border: 2px solid #CBCBCB;
    border-radius: 8px;
    padding: 12px;
    width: 100%;
`

export const BtnEntrar = styled.button`
    width: 100%;
    height: 64px;
    border-radius: 8px;
    border: none;
    color: white;
    font-size: 14px;
    cursor: pointer;
    transition: background-color 1s ease-in-out;

    background-color: ${(props) => (props.$ativo ? cores.azul_principal : cores.botao_desativado)}
`

export const IconBtn = styled.button`
    position: absolute;
    display: flex;
    align-items: center;
    background: transparent;
    border: none;
    font-size: 14px;
    right: 24px;
    cursor: pointer;
`