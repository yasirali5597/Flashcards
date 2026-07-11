import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { Route } from "react-router-dom";
import CreateFlashCard from "./Pages/CreateFlashCard";
import MyFlashCards from "./Pages/MyFlashCards";
// import flashCardsDetails from "./Pages/flashCardsDetails";
import Navbar from "./components/Navbar";
import { Routes } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0);

  return <>

    <Navbar/>

    <Routes>
    <Route path="/create" element={<CreateFlashCard/>}/>
    <Route path="/my-FlashCards" element={<MyFlashCards/>}/>
    <Route path="/flashcards-Details" element={<flashCardsDetails/>}/>




    </Routes>
  </>;
}

export default App;
