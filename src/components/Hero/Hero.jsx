import React from 'react';
import HeroImage from '../../assets/hero-image.png';
import './Hero.css';

const Hero = () => {
  return (
    <section>
        <div className='hero-section flex gap-4 wrapper'>
            <div className="hero-content">
                <span className='sub-text'>Hello there!</span>
                <h1>
                    <span className="green-text">I'm QJ Shahid,</span><br/>
                    Web Developer Based in India.
                </h1>
                <p className='para'>
                    I'm an experienced web designer with 6+ years in the field, Collaborating with various companies and startups
                </p>
                <div className='flex gap-2'>
                    <a href="#" className='btn'>View My Works</a>
                    <a href="#" className='btn border-btn'>Download CV</a>
                </div>
            </div>

            <div className="hero-image">
                <img src={HeroImage} alt="hero image" />
            </div>
        </div>
    </section>
  )
}

export default Hero