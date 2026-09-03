import './Educations.css'
import EducateColumn from './Educate/EducateColumn'
import CerticateColumn from './Certificate/CerticateColumn'

const Educations = () => {
    return (
        <>

            <div className='education-container' id='education'>
                <EducateColumn />
                <CerticateColumn />
            </div>

        </>
    )
}

export default Educations