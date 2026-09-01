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
                            <li key={index}>{skill}</li>
                        ))}

                    </ul>
                </div>
            </div>
        </>
    )
}

export default Skillgroup