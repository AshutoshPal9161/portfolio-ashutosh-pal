import './Quick.css'
// import codingImg from './images/coding.png'

const Cards = (props) => {
  return (
    <>
      <div className='cards'>
        <div className="card">
          <div className="images">
            <img src={props.imageUrl} alt="Coding" />
          </div>
          <p>{props.description}</p>
        </div>
      </div>
    </>
  )
}

export default Cards