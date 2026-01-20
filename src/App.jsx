import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import Doctors from './Components/Doctors'
import Services from './Components/Services'
import Appointment from './Components/Appointment';
import Contacts from './Components/Contacts'
import Footer from './Components/Footer'
// import hospital1 from "../assets/hospital1.jpg";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/contacts" element={<Contacts />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App;
