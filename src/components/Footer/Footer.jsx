import React from 'react';
import './Footer.css';
import { FaFacebookF, FaPinterestP, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
    return (
        <footer>
            <div className="wrapper">
                <div className="flex between gap-4 border-btm p-bottom-1">
                    <h2>
                        Let's <span className='green-text'>Connect</span> There
                    </h2>
                    <a href="#" className='btn self-end'>Hire Me Now</a>
                </div>
            </div>

            <div className='wrapper p-block-5 flex flex-start'>
                <div className="footer-wrapper">
                    <a href="#" className='logo'>
                        <span>S</span>Shahid.
                    </a>

                    <p className='mt-2'>
                        I'm an experienced web designer with 6+ years in the field, Collaborating with various companies and startups
                    </p>

                    <div className="flex gap-1 mt-2">
                        <a href="#" className='icon-container black-inverse'>
                            <FaFacebookF />
                        </a>
                        <a href="#" className='icon-container black-inverse'>
                            <FaXTwitter />
                        </a>
                        <a href="#" className='icon-container black-inverse'>
                            <FaPinterestP />
                        </a>
                        <a href="#" className='icon-container black-inverse'>
                            <FaInstagram />
                        </a>
                        <a href="#" className='icon-container black-inverse'>
                            <FaLinkedinIn />
                        </a>
                    </div>
                </div>

                <ul className="footer-wrapper">
                    <li>
                        <h6>Navigation</h6>
                    </li>
                    <li>
                        <a href="#" className='link'>Home</a>
                    </li>
                    <li>
                        <a href="#" className='link'>Services</a>
                    </li>
                    <li>
                        <a href="#" className='link'>About Me</a>
                    </li>
                    <li>
                        <a href="#" className='link'>Projects</a>
                    </li>
                    <li>
                        <a href="#" className='link'>Testimonials</a>
                    </li>
                    <li>
                        <a href="#" className='link'>Contact Me</a>
                    </li>
                </ul>

                <ul className="footer-wrapper">
                    <li>
                        <h6>Contact</h6>
                    </li>
                    <li>
                        <a href="#" className='link'>7276928005</a>
                    </li>
                    <li>
                        <a href="#" className='link'>www.example.com</a>
                    </li>
                    <li>
                        <a href="#" className='link'>example@gmail.com</a>
                    </li>
                    <li>
                        <a href="#" className='link'>Madina Nagar - <br/>422006</a>
                    </li>
                </ul>

                <div className="footer-wrapper">
                    <h6>Get latest Information</h6>
                </div>
            </div>

            <div className="copyright">
                <div className="wrapper flex between">
                    <p>Copyright &copy; Shahid. All Rights Reserved</p>
                    <p>User Terms & Condition | Privacy Policy</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer