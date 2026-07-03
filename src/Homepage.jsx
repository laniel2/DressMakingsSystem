import "./App.css";
import logo from "./assets/logo.png";

function Homepage(){
    return(

         <div className="frame">

            
        <h1>A's Tailoring</h1>
           <p>Pooc Oriental, Banzamix Tubigon</p>

        <img src={logo} alt="Tailoring Logo" className="logo" />

    
     
        
        </div>
    );
}

export default Homepage;