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
                  <strong>Direct Task Orchestration</strong> - Intuitive system to Create, Monitor,
                  Update, and Archive tasks, ensuring a fluid project lifecycle from start to finish.
                </li>
                <li>
                  <strong>Intelligent Data Navigation</strong> - High-performance sorting and 
                  search capabilities allow you to locate critical tasks by priority, status, or 
                  deadline in seconds.
                </li>
                <li>
                  <strong>Enterprise-Grade Security</strong> - Protected by JWT-based authentication 
                  and encrypted communication to keep sensitive project data restricted to 
                  authorized personnel.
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
                  <strong>Frontend Architecture</strong> - Built with React.js and TypeScript,
                  utilizing IBM’s Carbon Design System for a professional, accessible UI.
                </li>
                <li>
                  <strong>Backend Infrastructure</strong> - Powered by Node.js and Express.js,
                  providing a high-concurrency API layer for seamless data flow.
                </li>
                <li>
                  <strong>Database & Storage</strong> - Leverages PostgreSQL for relational
                  data integrity, ensuring enterprise-ready scalability and reliability.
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
