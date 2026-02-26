import './About.css';
import Footer from "../components/Footer";

export default function About() {
  return (

    <>
    <div className = "about-page">
      <div className = "about-container">

        <h1 className="about-title">About Us</h1>
        <p className="about-text">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure 
          dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, 
          sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>

      </div>
    </div>

    <div className="about-content-continer ">

      <h1 className="core-values">Our Core Values</h1>
    </div>



    <Footer />  
    
    </>


  );
}