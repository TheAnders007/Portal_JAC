import { Link } from "react-router-dom";
import Cartazes from "../components/Cartazes";
import FormLogin from "../components/FormLogin/FormLogin";


import './Login.css';

function Login() {
    return (
        <>
            <div className="areaCartazes">
                <Cartazes/>
                <div className = "blob blob4"> </div>
                <div className = "blob blob5"> </div>
                <div className = "blob blob6"> </div>
                <div className="divEscura"/>
            </div>

            <FormLogin/>
            
        </>
    )
}

export default Login;