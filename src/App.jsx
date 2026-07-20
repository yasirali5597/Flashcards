import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { Route } from "react-router-dom";
import CreateFlashCard from "./Pages/CreateFlashCard";
import MyFlashCards from "./Pages/MyFlashCards";
// import FlashCardsDetails from "./Pages/FlashCardsDetails";
import FlashCardsDetails from "./Pages/FlashCardsDetaiils";
import Navbar from "./components/Navbar";
import { Routes } from "react-router-dom";

function App() {

  const [flashCardData, setFlashCardData] = useState(() => {
    return JSON.parse(localStorage.getItem("flashCards")) || []
  })

  return( 
  <>

    <Navbar/>

    <Routes>

    <Route path="/" element={<CreateFlashCard/>}/>
    <Route path="/my-FlashCards" element={<MyFlashCards flashCardData={flashCardData}/>}/>
    <Route path="/flashcards-details" element={<FlashCardsDetails/>}/>




    </Routes>
  </>

  )
}

export default App;

