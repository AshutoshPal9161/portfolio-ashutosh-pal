import './Footer.css'

const Footer = () => {
    return (
        <>
            <div className='Abouts-container'>
                <div className="abouttop">
                    <div className='footer onesection'>
                        <div className='name'>
                            <span className='ap'>AP</span>
                            <div className='apcontent'>
                                <span>Ashutosh Pal</span>
                                <p>Aspiring Pyton Full Stack Developer</p>
                            </div>
                        </div>

                         <p className='description'>Building solutions and turning ideas into real-world application.</p>
                    </div>


                    <div className='footer secondsection'>
                            <div className='links'>
                                <h3>Quick Links</h3>
                            </div>
                            <div className='linksection'>
                                <div>
                                    <a href="">Home</a> <a href="">Projects</a>
                                </div>
                               <div>
                                 <a href="">About</a> <a href="">Educations</a>
                               </div>
                                <div>
                                    <a href="">Skills</a> <a href="">Contact</a>
                                </div>

                            </div>
                    </div>


                    <div className='footer thirdsection'>
                        <h3>Follow Me</h3>
                        <div className="socialbox">
                           <div className="logo">
                            <a href="https://github.com/AshutoshPal9161" target='_blank'><img src="https://images.seeklogo.com/logo-png/27/2/github-logo-png_seeklogo-273183.png" alt="gitlogo" />
                              </a>  
                            </div> 
                          

                           <div className="logo">
                            <a href="https://www.linkedin.com/in/ashutoshpal-cs360/" target='_blank'>
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLflOqMt3HmqGlBbOLgB8jhSpf6RVP16debd5oF1xZUngA3qPE5Z5lHlk&s=10" alt="linkdinlogo" />
                            </a>
                            </div> 

                           <div className="logo">
                            <a href="mailto:palashutosh6125@gmail.com" target='_blank'>
                                <img src="https://static.vecteezy.com/system/resources/thumbnails/050/027/019/small/simple-envelope-icon-cutouts-png.png" alt="emaillogo" />
                            </a>
                            </div> 

                           <div className="logo">
                            <a href="" target='_blank'>
                                <img src="https://p1.hiclipart.com/preview/82/1019/674/circle-background-arrow-telegram-logo-instant-messaging-blue-turquoise-azure-electric-blue-png-clipart.jpg" alt="telegramlogo" />
                            </a>
                            </div> 
                        </div>
                    </div>


                    <div className='footer foursection'>

                        <h3>Subscribe</h3>
                        <p>Stay updated with my latest projects and achievements.</p>
                        <form action="">
                            <input type="email" name="" id="" placeholder='Enter your email' />
                            <button>submit</button>
                        </form>

                    </div>


                </div>
                <div className="aboutbottom">
                    <p>&copy; 2026 Ashutosh Pal. All Right Reserved</p>
                    <p>Made with by Ashutosh Pal</p>
                </div>
            </div>
        </>
    )
}

export default Footer