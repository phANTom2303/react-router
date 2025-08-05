import { Link } from 'react-router-dom';
import './Homepage.css';

function Homepage() {
  return (
    <div className="homepage">
      <header className="homepage-header">
        <h1>Welcome to React Router Demo</h1>
        <p>This is a demonstration of React Router navigation</p>
      </header>
      
      <nav className="navigation">
        <h2>Explore our demo pages:</h2>
        <div className="nav-links">
          <Link to="/about" className="nav-link">
            <div className="link-card">
              <h3>About Page</h3>
              <p>Learn more about our demo application</p>
            </div>
          </Link>
          
          <Link to="/contact" className="nav-link">
            <div className="link-card">
              <h3>Contact Page</h3>
              <p>Get in touch with us</p>
            </div>
          </Link>
        </div>
      </nav>
    </div>
  );
}

export default Homepage;
