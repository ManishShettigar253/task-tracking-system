import './Home.css';
import { useEffect, useState } from 'react';
import HomeBg from '../assets/HomeBg.jpg';
import About from './About';
import Team from './Team';

import { Button } from 'carbon-components-react';
import { ArrowRight } from '@carbon/icons-react';
import { useNavigate } from 'react-router-dom';

interface HomeProps {
  isLoggedIn: boolean;
}

const HomeComponent: React.FC<HomeProps> = ({ isLoggedIn }) => {
  const [finished, setFinished] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setFinished(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="home-page-container">
      {/* Hero Section */}
      <section className="hero-section">
        <img src={HomeBg} alt="Background" className="hero-bg" />
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className={`welcome-text ${finished ? 'finished' : ''}`}>
              <span className="line">Welcome to TTS</span>
              <br />
              <span className="line">A Project Management</span>
              <br />
              <span className="line">Solution</span>
            </h1>
            <div className={`hero-cta ${finished ? 'fade-in' : ''}`}>
              <Button
                kind="primary"
                renderIcon={ArrowRight}
                onClick={() => navigate(isLoggedIn ? '/tasks' : '/')}
                className="cta-button"
              >
                {isLoggedIn ? 'Go to Tasks' : 'Get Started'}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <About />
      </section>

      {/* Team Section */}
      <section id="team" className="team-section">
        <Team />
      </section>
    </div>
  );
};

export default HomeComponent;
