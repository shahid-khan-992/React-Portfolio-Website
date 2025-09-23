import React, { useState } from 'react';
import './Plans.css';
import { FaArrowRight, FaCheck } from "react-icons/fa";

const Plans = () => {

    const [plan, setPlan] = useState(plansData);

    return (
        <section>
            <div className='wrapper p-block-9'>
                <div className="flex between gap-4">
                    <div>
                        <span className='sub-text overlay-text' datatype='Pricing'>Pricing Table</span>
                        <h2>
                            My <span className='green-text'>Pricing Model</span>
                        </h2>
                    </div>

                    <a href="#" className='btn self-end'>Get Started</a>
                </div>

                <div className='flex gap-2 mt-5'>
                    {
                        plan.map((curElem) => {
                            return (
                                <>
                                    <div className="card" key={curElem.id}>
                                        <div className='bg-header flex between'>
                                            <div>
                                                <strong>{curElem.title}</strong>
                                                <h5 className='mt-1'>
                                                    {curElem.price}
                                                    <small>/{curElem.unit}</small>
                                                </h5>
                                            </div>
                                            <a href="#" className='icon-container black-inverse rotate self-start'>
                                                <FaArrowRight/>
                                            </a>
                                        </div>
                                        
                                        <ul>
                                            {
                                                curElem.features.map((list)=>{
                                                    return(
                                                        <>
                                                          <li key={list.id} className='feature flex gap-1 mt-half' 
                                                          style={{opacity: list.included? 1 : 0.15}}>
                                                            <span className='check'><FaCheck/></span>
                                                            {list.label}
                                                          </li>
                                                        </>
                                                    )
                                                })
                                            }
                                        </ul>
                                    </div>
                                </>
                            )
                        })
                    }
                </div>
            </div>
        </section>
    )
}

export default Plans


const plansData = [
    {
        id: 1,
        title: "Hourly",
        price: "$80",
        unit: "Hour",
        highlighted: true,
        features: [
            { id: 1, label: "Lorem ipsum dolor sit amet", included: true },
            { id: 2, label: "Sed ut perspiciatis", included: true },
            { id: 3, label: "At vero eos et accusamus", included: true },
            { id: 4, label: "Vitae dicta sunt explicabo", included: true },
            { id: 5, label: "Veritatis et quasi architecto", included: false },
            { id: 6, label: "Beatae vitae dicta sunt", included: false },
            { id: 7, label: "Explicabo. Nemo enim", included: false },
            { id: 8, label: "Nemo enim ipsam voluptatem", included: false },
        ]
    },
    {
        id: 2,
        title: "Monthly",
        price: "$9600",
        unit: "Month",
        highlighted: true,
        features: [
            { id: 1, label: "Lorem ipsum dolor sit amet", included: true },
            { id: 2, label: "Sed ut perspiciatis", included: true },
            { id: 3, label: "At vero eos et accusamus", included: true },
            { id: 4, label: "Vitae dicta sunt explicabo", included: true },
            { id: 5, label: "Veritatis et quasi architecto", included: true },
            { id: 6, label: "Beatae vitae dicta sunt", included: true },
            { id: 7, label: "Explicabo. Nemo enim", included: false },
            { id: 8, label: "Nemo enim ipsam voluptatem", included: false },
        ]
    },
    {
        id: 3,
        title: "Quarterly",
        price: "$28,000",
        unit: "Qtr",
        highlighted: true,
        features: [
            { id: 1, label: "Lorem ipsum dolor sit amet", included: true },
            { id: 2, label: "Sed ut perspiciatis", included: true },
            { id: 3, label: "At vero eos et accusamus", included: true },
            { id: 4, label: "Vitae dicta sunt explicabo", included: true },
            { id: 5, label: "Veritatis et quasi architecto", included: true },
            { id: 6, label: "Beatae vitae dicta sunt", included: true },
            { id: 7, label: "Explicabo. Nemo enim", included: true },
            { id: 8, label: "Nemo enim ipsam voluptatem", included: true },
        ]
    },
];