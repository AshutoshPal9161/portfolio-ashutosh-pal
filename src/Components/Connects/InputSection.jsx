import './LetsConnects.css'

const InputSection = () => {
    return (
        <>
        
            <form className='input-container'>
                <div className="inputsection">
                    <div className="inputdetail">
                        <input type="text" placeholder='Your Name' />

                        <input type="email" name="email" id="eamil" placeholder='Your Email' />
                    </div>

                    <textarea name="" id="" placeholder='Your Message' rows={5}></textarea>

                    <button>Send Meassage</button>
                </div>
            </form>
            
        </>
    )
}

export default InputSection