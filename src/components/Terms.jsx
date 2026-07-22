import React, { useState } from "react";
import MyFlashCards from "../Pages/MyFlashCards";
import imageCompression from "browser-image-compression";
import { AiTwotoneDelete } from "react-icons/ai";
import { FaRegEdit } from "react-icons/fa";

const Terms = ({
  createGroup,
  AddDescription,
  setFlashCardData,
  setActiveTab,
  groupImage,
}) => {
  const [cards, setCards] = useState([]);
  const [term, setTerm] = useState("");
  const [definition, setDefinition] = useState("");
  const [image, setImage] = useState(null);

  // NEW: tracks which card index is currently being edited (null = not editing, adding new)
  const [editIndex, setEditIndex] = useState(null);

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    console.log(e);
    if (!file) return;
    const options = {
      maxSizeMB: 0.2,
      maxWidthOrHeight: 200,
      useWebWorker: true,
    };
    const compressedFile = await imageCompression(file, options);

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);
    };
    reader.readAsDataURL(compressedFile);
  };

  const createCardsfunction = () => {
    console.log("Group Image :", groupImage);

    if (!createGroup || !AddDescription) {
      alert("Please fill all required fields");
      return;
    }

    if (cards.length === 0) {
      alert("Please add at least one term and definition");
      return;
    }

    const data = {
      createGroup,
      AddDescription,
      cards,
      groupImage,
    };
    setFlashCardData((prev) => [...prev, data]);
    setActiveTab("myFlashCards");
  };

  // Clears the form and exits edit mode
  const resetForm = () => {
    setTerm("");
    setDefinition("");
    setImage(null);
    setEditIndex(null);
    const fileInput = document.getElementById("imageInput");
    if (fileInput) fileInput.value = "";
  };

  const handleAddMore = () => {
    if (!term || !definition) {
      alert("Please enter Term and Definition.");
      return;
    }

    // EDIT MODE: update the existing card at editIndex instead of adding a new one
    if (editIndex !== null) {
      setCards((prevCards) =>
        prevCards.map((card, i) =>
          i === editIndex ? { term, definition, image } : card,
        ),
      );
      resetForm();
      return;
    }

    // ADD MODE (default): only enforce the 5-card limit when adding new terms
    if (cards.length >= 5) {
      alert("You can add a maximum of 5 terms.");
      return;
    }

    const newCard = {
      term,
      definition,
      image,
    };

    setCards([...cards, newCard]);
    resetForm();
  };

  // NEW: called when the edit icon is clicked, loads that card's data into the form
  const EditTerms = (index) => {
    const card = cards[index];
    setTerm(card.term);
    setDefinition(card.definition);
    setImage(card.image);
    setEditIndex(index);
  };

  const DeleteTerms = (index) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this terms",
    );
    if (!confirmDelete) return;
    setCards((prevCards) => prevCards.filter((_, i) => i !== index));

    // if the deleted card was the one being edited, reset the form
    if (editIndex === index) {
      resetForm();
    }

    alert("Term deleted successfully!");
  };

  return (
    <div className=" mb-5 bg-red-50 h-screen">
      <div className="bg-white border-2 rounded-lg p-6">
        <div className="space-y-4 mb-6  ">
          {cards.map((card, index) => (
            <div
              key={index}
              className={`flex justify-between items-center w-full border rounded-lg p-5 bg-gray-50 ${
                editIndex === index ? "ring-2 ring-blue-400" : ""
              }`}
            >
              <div className="flex gap-10 flex-1">
                <div className="flex flex-col">
                  <label className="text-xs text-gray-400 mb-2">Term</label>

                  <div className="border border-gray-300 rounded px-2 py-1 w-32 text-sm">
                    {card.term}
                  </div>
                </div>

                {/* Definition */}
                <div className="flex flex-col flex-1">
                  <label className="text-xs text-gray-400 mb-2">
                    Enter Definition
                  </label>

                  <div className="border border-gray-300 rounded p-2 min-h-[90px] text-sm">
                    {card.definition}
                  </div>
                </div>
              </div>

              <div className="w-28 flex justify-center items-center ml-6">
                {card.image ? (
                  <div className="flex items-center gap-4">
                    <img
                      src={card.image}
                      alt=""
                      className="w-20 h-20 rounded-xl object-cover"
                    />

                    <div className="flex flex-col gap-3">
                      <AiTwotoneDelete
                        onClick={() => DeleteTerms(index)}
                        className="text-xl text-red-500 cursor-pointer hover:text-red-700"
                      />
                      <FaRegEdit
                        onClick={() => EditTerms(index)}
                        className="text-xl text-blue-500 cursor-pointer hover:text-blue-700"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 border rounded flex items-center justify-center text-gray-400 text-xs">
                      No Image1
                    </div>
                    {/* edit/delete icons also shown when there's no image, so cards without images stay editable */}
                    <div className="flex flex-col gap-3">
                      <AiTwotoneDelete
                        onClick={() => DeleteTerms(index)}
                        className="text-xl text-red-500 cursor-pointer hover:text-red-700"
                      />
                      <FaRegEdit
                        onClick={() => EditTerms(index)}
                        className="text-xl text-blue-500 cursor-pointer hover:text-blue-700"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="border border-blue-300 my-4"></div>

        {editIndex !== null && (
          <div className="mb-4 text-sm font-semibold text-blue-600">
            Editing Term #{editIndex + 1} — make your changes and click
            "Update Term" below.
          </div>
        )}

        <div className="flex gap-6 flex-wrap">
          <div className="flex flex-col gap-2">
            <label className="font-bold">
              Enter Terms <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              placeholder="Terms"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              className="border rounded p-2 w-60"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-bold">
              Enter Definitions <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              placeholder="Definitions"
              value={definition}
              onChange={(e) => setDefinition(e.target.value)}
              className="border rounded p-2 w-60"
            />
          </div>

          {/* Image */}
          <div className="flex flex-col gap-2">
            <label className="font-bold">Upload Image</label>

            <input
              id="imageInput"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />
          </div>
        </div>

        {/* Add More / Update Term */}
        <div className="flex items-center gap-4 mt-6">
          <button onClick={handleAddMore} className="text-blue-600 font-bold">
            {editIndex !== null ? "Update Term" : "+ Add More"}
          </button>

          {editIndex !== null && (
            <button
              onClick={resetForm}
              className="text-gray-500 font-semibold text-sm underline"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </div>

      {/* Create Button */}
      <div className="flex justify-center mt-10">
        <button
          onClick={createCardsfunction}
          className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded"
        >
          Create
        </button>
      </div>
    </div>
  );
};

export default Terms;