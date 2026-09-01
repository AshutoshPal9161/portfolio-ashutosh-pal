import './LetsConnects.css'

const ConnectDetails = () => {
    return (
        <>
            <div className="details-container">
                <div className="details">
                    <img
                        src="https://cdn-icons-png.magnific.com/256/15863/15863118.png?semt=ais_white_label"
                        alt="email"
                    />
                    <span>palashutosh4990@gmail.com</span>
                </div>

                <div className="details">
                    <img src="https://e7.pngegg.com/pngimages/547/530/png-clipart-telephone-call-email-computer-icons-email-miscellaneous-text-thumbnail.png" alt="phone" />
                    <span>+91 7379724990</span>
                </div>

                <div className="details">
                    <img src="https://e7.pngegg.com/pngimages/691/705/png-clipart-google-pin-computer-icons-location-pushpin-blue-angle-thumbnail.png" alt="location" />
                    <span>Uttar Pradesh, India</span>
                </div>
            </div>
        </>
    )
}

export default ConnectDetails