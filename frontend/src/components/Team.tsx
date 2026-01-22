/* eslint-disable max-lines-per-function */
import './Team.css';

import { FaGithub, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';

import Intern from '../assets/Intern.jpeg';
import Mentor from '../assets/Mentor.jpeg';

const Team = () => {
  const teamMembers = [
    {
      name: 'Mr. Visakh VijayKumar',
      designation: 'Senior Software Developer ( Mentor )',
      org: 'Hyperbue - IBM, Kochi',
      image: Mentor,
      linkedin: 'https://www.linkedin.com/in/visakh-vijayakumar-23b36882/',
      github: 'https://github.ibm.com/Visakh-Vijayakumar',
      featured: true,
    },
    {
      name: 'Manish',
      designation: 'Software Developer Intern',
      org: 'Hyperbue - IBM, Kochi',
      image: Intern,
      linkedin: 'https://www.linkedin.com/in/manish-3b6142207/',
      github: 'https://github.ibm.com/manish253',
      instagram: 'https://www.instagram.com/manish__shettigar/profilecard/?igsh=aGlwemQwdzc2N3g2',
      youtube: 'https://www.youtube.com/@wanderlustEngineer253',
    },
  ];

  return (
    <div className="min-h-screen">
      <div className="team-container">
        <h2 className="team-title">Our Team</h2>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div className={`team-member ${member.featured ? 'featured' : ''}`} key={index}>
              <div className="member-image-container">
                <img className="member-image" src={member.image} alt={member.name} />
              </div>
              <div className="card-content">
                <p className="member-name">{member.name}</p>
                <p className="member-designation">{member.designation}</p>
                <p className="member-college">{member.org}</p>
                <div className="social-links">
                  {member.linkedin && (
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                      <FaLinkedin />
                    </a>
                  )}
                  {member.github && (
                    <a href={member.github} target="_blank" rel="noopener noreferrer">
                      <FaGithub />
                    </a>
                  )}
                  {member.instagram && (
                    <a href={member.instagram} target="_blank" rel="noopener noreferrer">
                      <FaInstagram />
                    </a>
                  )}
                  {member.youtube && (
                    <a href={member.youtube} target="_blank" rel="noopener noreferrer">
                      <FaYoutube />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;
