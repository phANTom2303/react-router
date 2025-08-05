import { Link } from 'react-router-dom';
import './About.css';

function About() {
  return (
    <div className="about-page">
      <header className="page-header">
        <h1>About Our Demo</h1>
        <nav className="breadcrumb">
          <Link to="/">Home</Link> / About
        </nav>
      </header>
      
      <main className="page-content">
        <section className="intro-section">
          <h2>Welcome to the About Page</h2>
          <p>
            This is a demonstration page showcasing React Router functionality. 
            React Router is a powerful library for handling navigation and routing 
            in React applications.
          </p>
        </section>
        
        <section className="features-section">
          <h3>Key Features Demonstrated:</h3>
          <ul>
            <li>Declarative routing with React Router DOM</li>
            <li>Navigation between different pages</li>
            <li>Link components for client-side navigation</li>
            <li>Responsive page layouts</li>
          </ul>
        </section>
        
        <section className="tech-section">
          <h3>Technologies Used:</h3>
          <div className="tech-grid">
            <div className="tech-item">React 19</div>
            <div className="tech-item">React Router DOM</div>
            <div className="tech-item">Vite</div>
            <div className="tech-item">CSS3</div>
          </div>
        </section>
      </main>
      
      <footer className="page-footer">
        <Link to="/" className="back-link">← Back to Home</Link>
        <Link to="/contact" className="next-link">Visit Contact Page →</Link>
      </footer>
    </div>
  );
}

export default About;
