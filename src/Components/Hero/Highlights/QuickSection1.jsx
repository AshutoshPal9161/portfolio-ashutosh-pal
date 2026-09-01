import Cards from './Cards'
import './Quick.css'




const QuickSection1 = () => {


  const imageData = [
  {
    id: 1,
    imageUrl: "https://cdn-icons-png.flaticon.com/512/11003/11003301.png",
    description: "BCA Graduate",
  },
  {
    id: 2,
    imageUrl: "https://cdn-icons-png.flaticon.com/512/759/759711.png",
    description: "Python Developer",
  },
  {
    id: 3,
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqSxDsY8bgwcGfVEZlzE_ew4IlhkvCrf7m_XflMX8cfieumGwcNI5t8G_4&s=10",
    description: "Front-End Developer",
  },
  {
    id: 4,
    imageUrl: "https://images.icon-icons.com/1502/PNG/512/officedatabase_103574.png",
    description: "MySQL",
  },
  {
    id: 5,
    imageUrl: "https://cdn.iconscout.com/icon/premium/png-256-thumb/fast-learner-icon-svg-download-png-2812057.png",
    description: "Fast Learner",
  },
  {
    id: 6,
    imageUrl: "https://p7.hiclipart.com/preview/243/461/102/computer-icons-learning-quizlet-school-team-members.jpg",
    description: "Team Player",
  },
];


  return (
    <div className='card-container'>
      {imageData.map((item) => (
        <Cards
          key={item.id}
          imageUrl={item.imageUrl}
          description={item.description}
        />
      ))}
      
    </div>
  )
}

export default QuickSection1