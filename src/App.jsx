import { Route, Routes } from "react-router-dom";
import './App.css'
import Home from './pages/Home'

import PageNotFound from './pages/PageNotFound'
import Footer from './components/Footer'
import ReadingList from "./pages/ReadingList";



function App() {
  

  return (
    <>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/readinglist" element={<ReadingList/>}/>
      <Route path="/*" element={<PageNotFound/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
