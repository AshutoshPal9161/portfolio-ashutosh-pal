import './HeroContainer1.css'
import profileImage from "../../assets/profileimage.png";



const ChildheroRight = () => {
  return (
    <div className='rightchild-container'>
              <div className="img-box">
                <img src={profileImage} alt="Profile" />
              </div>
    </div>
  )
}

export default ChildheroRight