import './Skill.css'

const Skillgroup = (props) => {
    return (
        <>
            <div className="skills">
                <div className="topbox">
                    <div className="imgbox">
                        <img src={props.imageUrl} alt="Coding" />
                    </div>
                    <span>{props.title}</span>
                </div>
                <div className="skillname">
                    <ul>
                        {props.skills.map((skill, index) => (
                           <a href={props.skillLinks[index]} key={index} target="_blank" rel="noopener noreferrer">
                                <li>{skill}</li>
                            </a>
                        ))}

                    </ul>
                </div>
            </div>
        </>
    )
}

export default Skillgroup