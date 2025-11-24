import Navbar from '../Navbar/Navbar'
import "./Contact.css"

const Contact = () => {
  return (
    <div>
      <Navbar/>
      <div className='contact-container'>
        <div>
          STOP and SHOP is an experimental personal project of an online E-commerse platform based on ReactJS and mongoDB. Check out the GitHub for project codes.
        </div>
        <div>
          Also checkout my other projects - <a href="" target="_blank" className="proj-link">here</a>
        </div>
      </div>
    </div>
  )
}

export default Contact