import React from "react";
import { useLocation } from "react-router-dom";

const FlashCardsDetails = () => {
  const { state } = useLocation();
  const group = state?.group;

  if (!group) {
    return <h2 className="text-center mt-10">No FlashCard Found</h2>;
  }

  return (
    <div className="max-w-5xl mx-auto p-8">
      <div className="flex items-center gap-4 mb-6">
        <img
          src={group.groupImage}
          alt={group.createGroup}
          className="w-20 h-20 rounded-full object-cover"
        />

        <div>
          <h1 className="text-3xl font-bold">{group.createGroup}</h1>
          <p className="text-gray-600">{group.AddDescription}</p>
        </div>
      </div>

      <div className="grid gap-6">
        {group.cards.map((card, index) => (
          <div
            key={index}
            className="border rounded-lg shadow-md p-5 bg-white flex "
          >
          {card.image && (
              <img
                src={card.image}
                alt={card.term}
                className="w-80 h-60 object-cover rounded-lg mt-4"
              />
            )}
            <div className="ml-4 mt-3" >
              <h2 className="font-bold text-xl">{card.term}</h2>

            <p className="mt-2 text-gray-600">
              {card.definition}
            </p>

            </div>
            
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlashCardsDetails;