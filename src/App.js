import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';

//import Navbar from "./components/Navbar";

function App() {
  return (
    <>

    <Navbar />
    <div className="container">
      <main style = {{ padding: "16px" }}>
      <h2>Home Page</h2>
      <p>Home page content goes here.</p>
    </main>  

    </div>
      
    
    </>

  );
}

export default App;
