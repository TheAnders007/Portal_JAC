import { Link } from 'react-router-dom';
import logo from '../assets/logo-jac.png';
import './Splash.css';

function Splash(){
    return(
        <main className="pageSplash">
            <div className = "blob blob1"> </div>
            <div className = "blob blob2"> </div>
            <div className = "blob blob3"> </div>
            <img src={logo} alt="Logo da JAC" className="logo w-[250px] md:w-[300px]"></img>

            <div className="texto">
                <h1 className="tituloSplash"> Portal JAC </h1>
                <span> Juventude, arte e ciência se encontram para transformar ideias em conhecimento. </span>
            </div>

            
            <Link to="/login"> <button className="btnSplash"> <span className="material-symbols-outlined arrow-forward"> arrow_forward </span> </button> </Link>
        </main>
    )
}

export default Splash;