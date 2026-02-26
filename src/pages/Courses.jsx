import './Courses.css';
import Footer from "../components/Footer";

import choppingImg from "../assets/chopping.png";

export default function Courses() {
  return (

    <>
    <div className="courses-page">
      <div className="courses-container">
        <div className="courses-grid">


          {/* Course Cards Here */}

          <div className="course-card">
            <img className="course-img" src={choppingImg} alt="Chopping Class" />
            <h2 className="course-title">Chopping Class</h2>
          </div>

          <div className="course-card">
            <img className="course-img" src={choppingImg} alt="Chopping Class" />
            <h2 className="course-title">Chopping Class</h2>
          </div>


          <div className="course-card">
            <img className="course-img" src={choppingImg} alt="Chopping Class" />
            <h2 className="course-title">Chopping Class</h2>
          </div>

          <div className="course-card">
            <img className="course-img" src={choppingImg} alt="Chopping Class" />
            <h2 className="course-title">Chopping Class</h2>
          </div>


          <div className="course-card">
            <img className="course-img" src={choppingImg} alt="Chopping Class" />
            <h2 className="course-title">Chopping Class</h2>
          </div>

        </div>
      </div>
    </div>


    <Footer />
    
    </>

    

  );
}