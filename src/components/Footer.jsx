import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        <h2 className="footer-title">Subscribe to Our Newsletter</h2>

        <div className="footer-subscribe">
            
          <input
            type="text"
            placeholder="Enter your email"
            readOnly
          />
          <button type="button">Subscribe</button>
        </div>

        <div className="footer-columns">

          <div>
            <h4>Products</h4>
            <p>Cooking Pro</p>
          </div>

          <div>
            <h4>Training</h4>
            <p>Cooking School</p>
            <p>Schedule</p>
          </div>

          <div>
            <h4>Resources</h4>
            <p>Insights</p>
          </div>

          <div>

            <h4>Support</h4>
            <p>Contact Us</p>
          </div>
        </div>


      </div>
    </footer>
  );
}