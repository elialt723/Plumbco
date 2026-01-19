import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import TopBar from './components/TopBar'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import ServiceSingle from './pages/ServiceSingle'
import About from './pages/About'
import Contact from './pages/Contact'
import Blog from './pages/Blog'
import BlogSingle from './pages/BlogSingle'
import Projects from './pages/Projects'
import ProjectSingle from './pages/ProjectSingle'
import TeamSingle from './pages/TeamSingle'
import Appointment from './pages/Appointment'
import Testimonials from './pages/Testimonials'
import Pricing from './pages/Pricing'
import TermsConditions from './pages/TermsConditions'
import ErrorNotFound from './pages/ErrorNotFound'
import Login from './pages/Login'
import Register from './pages/Register'
import './App.css'

function App() {
  console.log('App is rendering')
  return (
    <Router>
      <TopBar />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/service-single/:id" element={<ServiceSingle />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog-single/:id" element={<BlogSingle />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/project-single/:id" element={<ProjectSingle />} />
          <Route path="/team-single/:id" element={<TeamSingle />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/terms" element={<TermsConditions />} />
          <Route path="/error-404" element={<ErrorNotFound />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<ErrorNotFound />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  )
}

export default App
