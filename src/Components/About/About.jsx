
import style from './About.module.css'
const About = () => {
    return (
        <div className={style.aboutContainer} id='about'>
            <h1>About Me</h1>
            <div className={style.aboutContent}>

                <div className={style.aboutdetails}>
                    <p>I’m Ashutosh Pal, a passionate Python Full Stack Developer and BCA graduate with hands-on experience in building responsive and user-friendly web applications. I work with Python, Django, React.js, JavaScript, HTML5, CSS3, Tailwind CSS, Bootstrap, MySQL, and REST APIs.

                    I enjoy turning ideas into practical web solutions and have developed projects including E-Commerce applications, management systems, chatbots, and personal web applications. I’m also interested in learning modern technologies and improving my problem-solving and software development skills.

                    I’m currently looking for an opportunity where I can apply my technical skills, work on real-world projects, learn from experienced developers, and grow as a professional software developer.</p>
                </div>

                <div className={style.aboutimagecontainer}>
                    <img src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=755&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="image profile" />
                </div>
            </div>


        </div>
    )
}

export default About