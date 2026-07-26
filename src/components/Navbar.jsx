import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    // <div className="   ">
    <div className="flex justify-between gap-4 bg-black p-5 text-white">
      <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
        FlashCard
      </h1>{" "}
      <div className="text-lg font-semibold flex gap-4 underline underline-offset-4">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-blue-600" : "text-white"
          }
        >
          Create Flashcard
        </NavLink>
        <NavLink
          to="/my-FlashCards"
          className={({ isActive }) =>
            isActive ? "text-blue-600" : "text-white"
          }
        >
          My Flashcards
        </NavLink>
        <NavLink
          to="/flashcards-details"
          className={({ isActive }) =>
            isActive ? "text-blue-600" : "text-white"
          }
        >
          {" "}
          Flashcards Details{" "}
        </NavLink>
      </div>
    </div>
    // </div>
  );
};

export default Navbar;
