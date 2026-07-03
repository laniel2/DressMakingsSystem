import "./App.css";
import notes from "./assets/notes.png";
import gallery from "./assets/gallery.png";

function Details(){

    
    return(

       <div className="Style">

      <h4>Your specific needs:</h4>
        


  <div className="needs-grid">
  <div className="grid-item">Uniform = 700</div>
  <div className="grid-item">Repair = 100</div>
  <div className="grid-item">Cut = 50</div>
  <div className="grid-item">Fit = 100</div>
  <div className="grid-item">Gown = 1200-1500</div>
  <div className="grid-item">Tshirt = 180</div>
  <div className="grid-item">Tshirt w print = 280</div>
  <div className="grid-item">Print without Tshirt = 150</div>

  





<div className="imager">
    <p>Drop image to customize your likes</p>
    <img src={gallery} alt="Tailoring Logo" className="gallery" />
</div>



<div class className="noter">
    <p>Add notes</p>
      <img src={notes} alt="Tailoring Logo" className="notes" />
</div>




      
</div>
</div>

    



    
    );
}

export default Details;