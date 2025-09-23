import React, { useState } from 'react';
import Slider from "react-slick";
import './Testimonial.css';
import profile1 from '../../assets/profile1.jpg';
import profile2 from '../../assets/profile2.jpg';
import profile3 from '../../assets/profile3.jpg';
import profile4 from '../../assets/profile4.jpg';
import profile5 from '../../assets/profile5.jpg';
import { IoStar } from "react-icons/io5";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const Testimonial = () => {

  const [testimonial, setTestimonial] = useState(testimonialsData);

  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 790,
        settings: {
          slidesToShow: 1,
        }
      }
    ]
  };

  return (
    <section>
      <div className='wrapper p-block-9 border-btm'>
        <div className='text-center'>
          <span className='sub-text overlay-text middle' datatype='Testimonial'>Client Testimonials</span>
          <h2>
            Testimonial That<br /><span className='green-text'>Speak To My Results</span>
          </h2>
        </div>

        <div className='mt-5'>
          <Slider {...settings}>
            {testimonial.map((review) => (
              <div key={review.id}>
                <div className="card">
                  <div className='flex gap-2'>
                    <div className="profile">
                      <img src={review.image} alt="profile" />
                    </div>
                    <div>
                      <h4>{review.name}</h4>
                      <p>{review.title}</p>
                      <span>
                        {Array.from({ length: review.rating }, (_, i) => (
                          <IoStar key={i} className='rating-star' />
                        ))}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className='para'>{review.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  )
}

export default Testimonial




const testimonialsData = [
  {
    name: 'Leslie Alexander',
    title: 'CEO, Software Company',
    image: profile1,
    rating: 5,
    text: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.'
  },
  {
    name: 'Dianne Russell',
    title: 'CEO, Plant Shop App',
    image: profile2,
    rating: 5,
    text: 'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid?'
  },
  {
    name: 'Alex Johnson',
    title: 'CTO, Tech Innovations',
    image: profile3,
    rating: 4,
    text: 'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.'
  },
  {
    name: 'Emily Carter',
    title: 'Founder, EcoMarket',
    image: profile4,
    rating: 3,
    text: 'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.'
  },
  {
    name: 'Michael Smith',
    title: 'Head of Design, Creative Co.',
    image: profile5,
    rating: 5,
    text: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque.'
  }
];