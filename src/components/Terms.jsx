import React, { useState } from "react";

const Terms = () => {
  const [cards, setCards] = useState([]);
  const [term, setTerm] = useState("");
  const [definition, setDefinition] = useState("");
  const [image, setImage] = useState(null);

  const handleAddMore = () => {
    if (cards.length >= 5) {
      alert("You can add a maximum of 5 terms.");
      return;
    }

    if (!term || !definition) {
      alert("Please enter Term and Definition.");
      return;
    }

    const newCard = {
      term,
      definition,
      image,
    };

    setCards([...cards, newCard]);

    // Clear inputs
    setTerm("");
    setDefinition("");
    setImage(null);

    // Clear file input
    document.getElementById("imageInput").value = "";
  };

  return (
    <div className="p-8 bg-red-50 h-screen">
      {/* Input Section */}
      <div className="bg-white border-2 rounded-lg p-6">
        {/* Added Terms */}
        <div className="space-y-4 mb-6  ">
          {cards.map((card, index) => (
            <div
              key={index}
              className="flex justify-between items-center w-full border rounded-lg p-5 bg-gray-50"
            >
              {/* Left Side */}
              <div className="flex gap-10 flex-1">
                {/* Term */}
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

              {/* Right Side Image */}
              <div className="w-28 flex justify-center items-center ml-6">
                {card.image ? (
                  <img
                    src={URL.createObjectURL(card.image)}
                    alt=""
                    className="w-20 h-20 rounded object-cover"
                  />
                ) : (
                  <div className="w-20 h-20 border rounded flex items-center justify-center text-gray-400 text-xs">
                    No Image
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="border border-blue-300 my-4"></div>

        <div className="flex gap-6 flex-wrap">
          {/* Term */}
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

          {/* Definition */}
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
              onChange={(e) => setImage(e.target.files[0])}
            />
          </div>
        </div>

        {/* Add More */}
        <button
          onClick={handleAddMore}
          className="text-blue-600 font-bold mt-6"
        >
          + Add More
        </button>
      </div>

      {/* Create Button */}
      <div className="flex justify-center mt-10">
        <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded">
          Create
        </button>
      </div>
    </div>
  );
};

export default Terms;






