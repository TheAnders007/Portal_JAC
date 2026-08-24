import { Link } from 'react-router-dom';
import logo from '../assets/logo-jac.png';
import './Splash.css';

function Splash(){
    return(
        <main className="pageSplash">
            <div className = "blob blob1"> </div>
            <div className = "blob blob2"> </div>
            <div className = "blob blob3"> </div>
            <img src={logo} alt="Logo da JAC" className="logo w-[200px] md:w-[300px]"></img>

            <div className="texto pt-[80px] pb-[100px]">
                <h1 className="tituloSplash"> Portal JAC </h1>
                <span className='text-[12px] md:text-[16px]'> Juventude, arte e ciência se encontram para transformar ideias em conhecimento. </span>
            </div>

            
            <Link to="/login"> <button className="btnSplash"> <span className="material-symbols-outlined arrow-forward"> arrow_forward </span> </button> </Link>
        </main>
    )
}

export default Splash;