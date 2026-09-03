import ConnectDetails from './ConnectDetails'
import ImageConnect from './ImageConnect'
import InputSection from './InputSection'
import './LetsConnects.css'

const LetsConnect = () => {
    return (
        <>
            <div className='connect-contanier' id='contact'>
                <h2>LetsConnect</h2>
                <div className="connects">
                    <ConnectDetails />
                    <InputSection />
                    <ImageConnect />
                </div>
            </div>
        </>
    )
}

export default LetsConnect