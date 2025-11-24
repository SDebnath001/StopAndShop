import './App.css'
import Grid from './components/grids/Grid'
import Navbar from './components/Navbar/Navbar'

function App() {

  return (
    <>
      <Navbar />
      <div className='intro-line'>
        <h2>Want to follow the latest trends?</h2><br />
        <h2>Then <span><img src="STOP & SHOP.svg" alt="logo" /></span> here, get latest and best products from premium brands.</h2>
      </div>
      <br /> <br />
      <Grid/>
    </>
  )
}

export default App
