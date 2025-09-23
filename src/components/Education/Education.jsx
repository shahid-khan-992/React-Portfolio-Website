import React, { useState } from 'react';
import './Education.css';
import { RiGraduationCapFill } from "react-icons/ri";
import { BsFillSuitcaseLgFill } from "react-icons/bs";

const Education = () => {

    const [educa, setEduca] = useState(education);
    const [work, setWork] = useState(workExperience);

    return (
        <section>
            <div className='wrapper p-block-9 border-btm'>
                <div className='text-center'>
                    <span className='sub-text overlay-text middle' datatype='Education'>Education & Work</span>
                    <h2>
                        My <span className='green-text'>Academic &<br /> Professional</span> Journey
                    </h2>
                </div>

                <div className="flex gap-4 mt-5">
                    <div className="card design">
                        <div className='flex gap-1 border-btm p-bottom-1'>
                            <div className='icon-container green-inverse'>
                                <RiGraduationCapFill />
                            </div>
                            <h3>Education</h3>
                        </div>
                        <div className='mt-2'>
                            {
                                educa.map((curElem) => {
                                    return (
                                        <>
                                            <div className='flex between mt-1'>
                                                <div key={curElem.id}>
                                                    <span className='sub-text'>{curElem.institute}</span>
                                                    <p>{curElem.subtitle}</p>
                                                </div>
                                                <div className='list'>{curElem.date}</div>
                                            </div>
                                        </>
                                    )
                                })
                            }
                        </div>
                    </div>

                    <div className="card design">
                        <div className='flex gap-1 border-btm p-bottom-1'>
                            <div className='icon-container green-inverse'>
                                <BsFillSuitcaseLgFill />
                            </div>
                            <h3>Work Experience</h3>
                        </div>
                        <div className='mt-2'>
                            {
                                work.map((curElem) => {
                                    return (
                                        <>
                                            <div className='flex between mt-1'>
                                                <div key={curElem.id}>
                                                    <span className='sub-text'>{curElem.institute}</span>
                                                    <p>{curElem.subtitle}</p>
                                                </div>
                                                <div className='list'>{curElem.date}</div>
                                            </div>
                                        </>
                                    )
                                })
                            }
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Education




const education = [
    {
        id: 1,
        institute: 'Harmony Institute',
        subtitle: 'Master in Visual Arts',
        date: '2012-2014'
    },
    {
        id: 2,
        institute: 'Aurora Academy',
        subtitle: 'Bachelor in Visual Arts',
        date: '2008-2012'
    },
    {
        id: 3,
        institute: 'Crystalbrook',
        subtitle: 'High School',
        date: '1996-2008'
    },
]

const workExperience = [
    {
        id: 1,
        institute: "Insightlancer",
        subtitle: "Senior Product Designer",
        date: "2018 – 2024"
    },
    {
        id: 2,
        institute: "Self-Employed",
        subtitle: "Visual Artist",
        date: "2016 – 2018"

    },
    {
        id: 3,
        institute: "KG Graphics Studio",
        subtitle: "Web Designer",
        date: "2014 – 2016"

    },
]

