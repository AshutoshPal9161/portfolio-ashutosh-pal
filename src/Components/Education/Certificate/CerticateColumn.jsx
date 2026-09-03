import React from 'react'



const CerticateColumn = () => {

  const certificate = [
    {
       id: 1,
       Image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Python-logo-notext.svg/1280px-Python-logo-notext.svg.png',
       title: 'Python ',
    },
    {
       id: 2,
       Image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRV_dA7EPbVQeeoLQPIUSv_8S4Xckh2eKj_U9e-jat82w&s=10',
       title: 'SQL & MySQL',
    },
    {
       id: 1,
       Image: 'https://www.w3.org/html/logo/downloads/HTML5_Badge_512.png',
       title: 'HTML5 & CSS3',
    },
    {
       id: 3,
       Image: 'https://static.vecteezy.com/system/resources/previews/027/127/463/non_2x/javascript-logo-javascript-icon-transparent-free-png.png',
       title: 'JavaScript',
    },
    {
       id: 4,
       Image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTw3HApB4bsvabXW3L14cV-LhFo0L71QmEESJN3vW9Ow&s',
       title: 'React JS',
    },
  ]


    return (
        <>

            <div className='certificateBox'>

                <div className="top">
                    <h2>Certifications</h2>
                    <span>View all &rarr; </span>
                </div>

                <div className="certificate">
                    {certificate.map((item, index) => (
                        <div className="certificate-section" key={index}>
                            <img src={item.Image} alt={item.title} />
                            <span>{item.title}</span>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default CerticateColumn