import './Home.css';

import { useEffect, useState } from 'react';

import HomeBg from '../assets/HomeBg.jpg';

const HomeComponent = () => {
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    // Set the "finished" state after a short duration (when popup animation should complete)
    const timer = setTimeout(() => setFinished(true), 1500); // After the popup animation finishes

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative">
      <img src={HomeBg} alt="Background" className="w-full h-screen object-cover" />

      {/* Welcome Text with popup effect */}
      <div className="absolute top-0 left-0 w-full h-full flex items-center justify-start pl-12">
        <h1 className={`welcome-text ${finished ? 'finished' : ''}`}>
          <span className="line">Welcome to TTS</span>
          <br />
          <span className="line">A Project Management</span>
          <br />
          <span className="line">Solution</span>
        </h1>
      </div>
    </div>
  );
};

export default HomeComponent;
