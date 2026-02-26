import './Courses.css';
import Footer from "../components/Footer";

import choppingImg from "../assets/chopping.png";
import bakingImg from "../assets/baking.png";
import pastaImg from "../assets/pasta.png";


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
            <p className="course-detail">Date: June 1-10, 2026 <br />
            Location: Manassas, VA
            </p>
          </div>

          <div className="course-card">
            <img className="course-img" src={bakingImg} alt="Baking Class" />
            <h2 className="course-title">Baking Class</h2>
            <p className="course-detail">Date: May 19–21, 2026 <br />
            Location: Manassas, VA
            </p>
          </div>


          <div className="course-card">
            <img className="course-img" src={choppingImg} alt="Chopping Class" />
            <h2 className="course-title">Chopping Class</h2>
            <p className="course-detail">Date: May 19–21, 2026 <br />
            Location: Richardson, TX
            </p>

          </div>

          <div className="course-card">
            <img className="course-img" src={pastaImg} alt="Pasta Class" />
            <h2 className="course-title">Pasta Class</h2>
            <p className="course-detail">Date: May 19–21, 2026 <br />
            Location: Richardon, TX
            </p>

          </div>


          <div className="course-card">
            <img className="course-img" src={choppingImg} alt="Chopping Class" />
            <h2 className="course-title">Chopping Class</h2>
            <p className="course-detail">Date: April 14–18, 2026 <br />
            Location: Boston, MA
            </p>
          </div>

        </div>
      </div>
    </div>


    <Footer />
    
    </>

    

  );
}