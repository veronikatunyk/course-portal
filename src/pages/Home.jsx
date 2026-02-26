import './Home.css';
import cooking from '../assets/cooking.png'; 
import Footer from "../components/Footer";

export default function Home() {
  return (


    <>

     <div className="home-hero">
      <div className="hero-content">
        <div className="hero-left">
          <h1>
            Cooking Coursework, <br />
            Techniques, & Training
          </h1>

          <p className="hero-subtext">
            Plan, cook, plate and present
            5 star chef meals.
          </p>

          <div className="hero-buttons">
            <button className="button-left">Book a Course</button>
            <button className="button-right">Learn More</button>
          </div>
        </div>

          <img src={cooking} alt="Logo" className="cooking-right" />

      </div>
    </div>

    <div className="home-content-continer "></div>

    <Footer />
    
    
    </>





   
  );
}