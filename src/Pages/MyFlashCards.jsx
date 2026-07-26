import React from "react";
import { Link } from "react-router-dom";
import { RiDeleteBin6Fill } from "react-icons/ri";

const MyFlashCards = ({ flashCardData = [], onDeleteGroup }) => {
  return (
    <div className="p-4 sm:p-8 lg:p-14 border bg-red-50 min-h-screen">
      <h1 className="text-xl sm:text-2xl font-bold mb-6 border-b border-blue-600 pb-2">
        My FlashCards
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {flashCardData.length > 0 ? (
          flashCardData.map((group, index) => (
            <div
              key={index}
              className="w-full flex flex-col h-full bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden"
            >
              <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4">
                {group.groupImage ? (
                  <img
                    src={group.groupImage}
                    alt={group.createGroup}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border border-gray-300 flex-shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-300 flex items-center justify-center text-[10px] sm:text-xs text-gray-500 flex-shrink-0">
                    No Image
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <h2 className="text-base sm:text-lg font-bold text-gray-800 truncate">
                    {group.createGroup}
                  </h2>
                  <p className="text-gray-500 text-xs">
                    {group.cards.length} Cards
                  </p>
                </div>

                {onDeleteGroup && (
                  <button
                    onClick={() => onDeleteGroup(index)}
                    className="text-red-500 hover:text-red-700 flex-shrink-0"
                    aria-label="Delete group"
                  >
                    <RiDeleteBin6Fill size={18} />
                  </button>
                )}
              </div>

              <div className="flex justify-center px-4">
                <p className="mt-1 text-xs sm:text-sm text-center text-gray-600 line-clamp-2 break-words">
                  {group.AddDescription}
                </p>
              </div>

              <div className="flex justify-center mt-auto p-4 sm:p-6">
                <Link
                  className="border border-red-500 text-red-500 px-6 sm:px-8 py-1 text-sm sm:text-base rounded hover:bg-red-500 hover:text-white transition-colors"
                  to="/flashcards-details"
                  state={{ group }}
                >
                  View Cards
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-600">
            No FlashCards Found
          </p>
        )}
      </div>
    </div>
  );
};

export default MyFlashCards;