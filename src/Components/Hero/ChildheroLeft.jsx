import React from 'react'
import './HeroContainer1.css'


const ChildheroLeft = () => {
    return (
        <div className='child-container'>
            <div className='desciption-box'>
                <div className="name-box">
                    <span> Hello, I'm </span> <span>Ashutosh  Pal</span>
                </div>
                <p className='fullstack'>Aspiring Python Full Stack Developer</p>
                <p className='aboutdescription'> I am BCA graduate passionate about Python development, web technologies, and building real-world applications. I enjoy learning new technogoies and creating clean, resposive, and user-friendly websites.
                </p>
            </div>
            <div className="btn-box">
                <button className='download'>Download Resume</button>
                <button>Contact Me</button>
            </div>
        </div>
    )
}

export default ChildheroLeft