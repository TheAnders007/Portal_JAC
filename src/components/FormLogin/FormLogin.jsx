import { useState } from "react";
import { Link } from "react-router-dom";
import { FormContainer, FormInput, BtnEntrar, IconBtn, LabelInputGroup } from "../FormLogin/FormLogin.styles";

function FormLogin() {
    const [olhoSimbolo, setOlhoSimbolo] = useState("visibility_off");
    const [tipoInputSenha, setTipoInputSenha] = useState("password");

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    let camposPreenchidos = email.trim() !== "" && senha.trim() !== "";

    function alternarVisibilidade(e) {
        e.preventDefault();
        if (olhoSimbolo === "visibility_off") {
            setOlhoSimbolo("visibility");
            setTipoInputSenha("text");
        }
        else {
            setOlhoSimbolo("visibility_off");
            setTipoInputSenha("password");
        }
    }

    return (
        <FormContainer>
            <LabelInputGroup>
                <label htmlFor="email"> E-mail </label>
                <FormInput type="text" name="email" placeholder="exemplo@email.com" value={email}  onChange={(e) => setEmail(e.target.value)} />
            </LabelInputGroup>

            <LabelInputGroup>
                <label htmlFor="senha"> Senha </label>
                <div style={{position: "relative", display:"flex", alignItems: "center"}}>
                    <FormInput name="senha" type={tipoInputSenha} placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} />
                    <IconBtn onClick={(event) => alternarVisibilidade(event)}>
                        <span className="material-symbols-outlined visibility_off"> {olhoSimbolo} </span>
                    </IconBtn>
                </div>
                <Link style={{ textAlign: "end" }}> Esqueceu a senha? </Link>
            </LabelInputGroup>

            <LabelInputGroup style={{alignItems: "center"}}>
                <Link to="/alunos" style={{width: "100%"}}> <BtnEntrar $ativo={camposPreenchidos} disabled={!camposPreenchidos}> Entrar </BtnEntrar> </Link>
                <span> Aluno, ainda não tem conta? <Link> Cadastre-se </Link></span>
            </LabelInputGroup>
        </FormContainer>
    )
}

export default FormLogin;