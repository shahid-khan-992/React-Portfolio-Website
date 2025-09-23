import React from 'react';
import './AboutMe.css';
import AboutImage from '../../assets/about-image.png';

const AboutMe = () => {
  return (
    <section>
        <div className='flex gap-3 wrapper p-block-9 border-btm'>
            <div className="about-image">
                <img src={AboutImage} alt="about-image" />
            </div>
            <div className="about-content">
                <span className='sub-text overlay-text' datatype='About Me'>About Me</span>
                <h2>
                    Who is <span className='green-text'>QJ Shahid?</span>
                </h2>
                <p className='para'>
                    a web developer passionate about clean code, modern design, user experience, and building responsive, accessible, and high-performing digital products.
                </p>
                <div className='flex gap-2 m-block-2'>
                    <div>
                        <h6>20+</h6>
                        <p>Projects Completed</p>
                    </div>
                    <div>
                        <h6>03+</h6>
                        <p>Industry Covered</p>
                    </div>
                    <div>
                        <h6>01+</h6>
                        <p>Years of Experience</p>
                    </div>
                </div>
                <a href="#" className='btn'>Download CV</a>
            </div>
        </div>
    </section>
  )
}

export default AboutMe