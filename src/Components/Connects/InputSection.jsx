import './LetsConnects.css'

const InputSection = () => {
    return (
        <>
            <div className='input-container'>
                <div className="inputsection">
                    <input type="text" placeholder='Your Name' />
                    <input type="email" name="email" id="eamil" placeholder='Your Email' />
                </div>
                <div className="inputsection">
                    <textarea name="" id="" placeholder='Your Message' rows={5}></textarea>
                </div>
                <div className="inputsection">
                    <button>Send Meassage</button>
                </div>
            </div>
        </>
    )
}

export default InputSection