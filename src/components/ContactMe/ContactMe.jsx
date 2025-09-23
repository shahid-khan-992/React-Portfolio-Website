import React from 'react';
import './ContactMe.css';
import { FaFacebookF, FaPinterestP, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const ContactMe = () => {
    return (
        <section>
            <div className='wrapper p-block-9'>
                <div className='text-center'>
                    <span className='sub-text overlay-text middle' datatype='Contact'>Contact Me</span>
                    <h2>
                        Let's Talk for <span className='green-text'>Your<br /> Next Project</span>
                    </h2>
                </div>

                <div className="flex gap-4 mt-5">
                    <form>
                        <div className="flex gap-1">
                            <div className='input-container'>
                                <label htmlFor="name">Your Name*</label>
                                <input type="text" name="name" id="name" placeholder='Ex. John Deo' className='input-field' required autoComplete='off'/>
                            </div>
                            <div className='input-container'>
                                <label htmlFor="email">Email*</label>
                                <input type="email" name="email" id="email" placeholder='example@gmail.com' className='input-field' required autoComplete='off'/>
                            </div>
                        </div>

                        <div className="flex gap-1 mt-1">
                            <div className='input-container'>
                                <label htmlFor="phone">Phone*</label>
                                <input type="tel" name="phone" id="phone" placeholder='Enter Phone Number' className='input-field' required autoComplete='off'/>
                            </div>
                            <div className='input-container'>
                                <label htmlFor="interest">I'm interested in*</label><br/>
                                <select name="interest" id="interest" className='input-field select'>
                                    <option disabled value="Select">Select</option>
                                    <option value="Canada">Canada</option>
                                    <option value="UAE">UAE</option>
                                    <option value="Spain">Spain</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex gap-1 mt-1">
                            <div className='input-container'>
                                <label htmlFor="name">Password*</label>
                                <input type="text" name="text" id="text" placeholder='Enter Your Password' className='input-field' required autoComplete='off'/>
                            </div>
                            <div className='input-container'>
                                <label htmlFor="text">Country*</label>
                                <input type="text" name="text" id="text" placeholder='Your Country Name' className='input-field' required autoComplete='off'/>
                            </div>
                        </div>

                        <div className="flex gap-1 mt-1">
                            <div className='input-container'>
                                <label htmlFor="interest">Buged Name (USD)*</label><br/>
                                <select name="interest" id="interest" className='input-field select'>
                                    <option disabled value="Select">Select</option>
                                    <option value="Canada">$500.00</option>
                                    <option value="UAE">$2300.00</option>
                                    <option value="Spain">$560.00</option>
                                </select>
                            </div>
                        </div>

                        <div className='mt-1'>
                            <a href="#" className='btn'>Send Message</a>
                        </div>
                    </form>

                    <div className='info'>
                        <div className='detail'>
                            <div>
                                <h6>Address</h6>
                                <p>
                                    2464 Royal Ln. Mesa,<br/>
                                    New Jersey 45663
                                </p>
                            </div>
                            <div>
                                <h6>Contact</h6>
                                <p>
                                Phone: 0123-456-789<br/>
                                Email: www.example.com
                                </p>
                            </div>
                            <div>
                                <h6>Time</h6>
                                <p>
                                    Monday-Friday: 10:00 - 08:00 <br/>
                                    Saturday-Sunday: 10:00 - 06:00
                                </p>
                            </div>
                        </div>

                        <div className='bg-header border-b'>
                           <h5>Stay Connected</h5>
                           <div className="flex gap-1 mt-1">
                               <a href="#" className='icon-container black-inverse'>
                                  <FaFacebookF/>
                               </a>
                               <a href="#" className='icon-container black-inverse'>
                                  <FaXTwitter/>
                               </a>
                               <a href="#" className='icon-container black-inverse'>
                                  <FaPinterestP/>
                               </a>
                               <a href="#" className='icon-container black-inverse'>
                                  <FaInstagram/>
                               </a>
                               <a href="#" className='icon-container black-inverse'>
                                  <FaLinkedinIn/>
                               </a>
                           </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactMe