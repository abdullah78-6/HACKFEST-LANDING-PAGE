import { useContext } from "react"
import Navbar from "./components/navbar"
import { Gives, Helper } from "./store/imp"
import Sign from "./components/loginpopup";
import Hero from "./components/hero";
import Step from "./components/steps";
import Certi from "./components/certificate";
import Footer from "./components/footer";
import Gal from "./components/gallery";
function Inner(){
  const {signup}=useContext(Helper);
 return <>
  <Navbar/>
  {signup?<Sign/>:<></>}
  <Hero/>
  <Step/>
  <Certi/>
  <Gal/>
  <Footer/>

  </>

}
function App() {
  return <Gives>
    <Inner/>
    
    
    </Gives>

}

export default App
