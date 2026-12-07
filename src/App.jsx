import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./components/Home"
import Header from "./components/Header"
import Vision from "./components/Vision"
import Footer from "./components/Footer"
import Support from "./components/Support"
import Value from "./components/Value"
import Serve from "./components/Serve"
import About from "./components/About"
import Contact from "./components/Contact"
import Founder from "./components/Founder"
import Brand from "./components/Brand"

const HomePage = () => (
  <>
    <Home />
    <Header />
    <Vision />
    <Value />
    <Serve />
    <Support />
    <Founder/>
  </>
)

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/brand" element={<Brand/>}/>
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
