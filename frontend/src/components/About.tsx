/* eslint-disable max-lines-per-function */
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './About.css';

import React from 'react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import Features from '../assets/Features.png';
import Intro from '../assets/Intro.png';
import TechStack from '../assets/TechStack.png';

const About: React.FC = () => {
  return (
    <div className="about-slideshow-container">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        className="centered-swiper small-swiper">
        {/* Slide for Introduction */}
        <SwiperSlide>
          <div className="slide-content-container">
            <div className="slide-text-container">
              <h4 className="section-title">INTRODUCTION</h4>
              <p className="slide-text">
                <strong>Task tracking System</strong> A robust project management solution designed
                to streamline task assignments, monitoring, and reporting within organizations. With
                real-time tracking, customizable dashboards,this system helps teams stay organized
                and productive.
              </p>
            </div>
            <div className="slide-image-container">
              <img src={Intro} alt="Introduction" className="slide-image" />
            </div>
          </div>
        </SwiperSlide>

        {/* Slide for Key Features */}
        <SwiperSlide>
          <div className="slide-content-container">
            <div className="slide-text-container">
              <h4 className="section-title">KEY FEATURES</h4>
              <ul className="feature-list">
                <li>
                  <strong>CRUD Operations</strong> - Easily perform Create, Read, Update, and Delete
                  operations on tasks and users, enhancing efficient project and user management
                  workflows.
                </li>
                <li>
                  <strong>Secure Authentication</strong> - User access is protected with JWT-based
                  authentication, providing encrypted, secure access for authorized users.
                </li>
                <li>
                  <strong>Reliable Data Management</strong> - Leverages a robust and secure data
                  storage solution to ensure consistent and scalable data handling.
                </li>
              </ul>
            </div>
            <div className="slide-image-container">
              <img src={Features} alt="Key Features" className="slide-image" />
            </div>
          </div>
        </SwiperSlide>

        {/* Slide for Tech Stack */}
        <SwiperSlide>
          <div className="slide-content-container">
            <div className="slide-text-container">
              <h4 className="section-title">TECH STACK</h4>
              <ul className="tech-stack-list">
                <li>
                  <strong>Frontend</strong> - React.js, Typescript, CSS, Carbon Components.
                </li>
                <li>
                  <strong>Frontend Dependecies</strong> - @carbon/icons-react, @carbon/styles,
                  @fortawesome/fontawesome-free, carbon-components, carbon-components-react,
                  lucide-react, react, react-dom, react-icons, react-router-dom, swiper
                </li>
                <li>
                  <strong>Backend</strong> - Express.js, Node.js, PostgreSQL.
                </li>
                <li>
                  <strong>Backend Dependecies</strong> - bcrypt, bcryptjs, body-parser, cors,
                  dotenv, express, jsonwebtoken, pg
                </li>
              </ul>
            </div>
            <div className="slide-image-container">
              <img src={TechStack} alt="Tech Stack" className="slide-image" />
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default About;
