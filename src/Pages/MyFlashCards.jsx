// import React from "react";

// const MyFlashCards = ({ flashCardData = [] }) => {
//   return (
//     <div className="p-8">
//       <h1 className="text-2xl font-bold mb-6 border-b border-blue-600 pb-2">
//         My FlashCards
//       </h1>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {flashCardData.length > 0 ? (
//           flashCardData.map((group, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-lg shadow-md border border-emerald-400 p-5 w-80 h-56 flex flex-col justify-between"
//             >
//               {/* Top Content */}
//               <div>
//                 <h2 className="text-xl font-semibold">
//                   Group: {group.createGroup}
//                 </h2>

//                 <p className="mt-2 text-gray-700">
//                   <span className="font-semibold">Description:</span>{" "}
//                   {group.AddDescription}
//                 </p>

//                 <p className="mt-3">
//                   <span className="font-semibold">Cards:</span>{" "}
//                   {group.cards.length}
//                 </p>
//               </div>

//               {/* Button */}
//               <div className="flex justify-center">
//                 <button className="border border-red-500 text-red-500 px-6 py-2 rounded-full hover:bg-red-500 hover:text-white transition">
//                   View Cards
//                 </button>
//               </div>
//             </div>
//           ))
//         ) : (
//           <p className="text-center col-span-full text-gray-500">
//             No FlashCards Found
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default MyFlashCards;

// <div className="flex flex-wrap justify-center  grid-col md:grid-cols-2 lg:grid-cols-3  grid-col-3  gap-6 sm:grid-cols-1   ">

//         {flashCardData.length > 0 ? (
//         flashCardData.map((group, index) => (
//           <div key={index} className=" bg-white p-4 rounded shadow mb-6 w-80 h-52">
//             <h2 className="text-xl font-semibold">
//               Group: {group.createGroup}
//             </h2>

//             <p>Description: {group.AddDescription}</p>

//             <h3 className="font-semibold mt-3">Cards:</h3>

//             {/* {group.cards.map((card, i) => (
//               <div key={i} className="border p-3 mt-2 rounded">
//                 <p>
//                   <strong>Term:</strong> {card.term}
//                 </p>
//                 <p>
//                   <strong>Definition:</strong> {card.definition}
//                 </p>

//                 {card.image && (
//                   <img
//                     // src={URL.createObjectURL(card.image)}
//                     src={card.image}
//                     alt=""
//                     className="w-32 h-32 mt-2 object-cover"
//                   />
//                 )}

//                 {/* {card.image instanceof File && (
//                 <img
//                   // src={URL.createObjectURL(card.image)}
//                   src={card.image}
//                   alt=""
//                   className="w-32 h-32 mt-2"
//                 />
//                 )}
//               {/* </div>
//             ))}  */}

//                <div className="flex justify-center ">
//             <button className="text-red-600 border border-red-600 px-4 py-0.5 rounded-xl mt-7">Veiw Cards</button>

//                </div>
//                </div>
//         ))
//       ) : (
//         <p>No FlashCards Found</p>
//       )}

//       </div>

import React from "react";
import imageCompression from "browser-image-compression";
import { Link } from "react-router-dom";
import { RiDeleteBin6Fill } from "react-icons/ri";


const MyFlashCards = ({ flashCardData = [] }) => {
  //   console.log(flashCardData);
  // console.log(flashCardData[0]);
  // console.log(flashCardData[0]?.groupImage);

  return (
    <div className=" p-14 border bg-red-50 ">
      <h1 className="text-2xl font-bold mb-6 border-b border-blue-600 pb-2">
        My FlashCards
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {flashCardData.length > 0 ? (
          flashCardData.map((group, index) => (
            <div
              key={index}
              className=" max-w-sm flex flex-col h-full bg-white rounded-xl  shadow-md hover:shadow-xl transition-all overflow-hidden"
            >
              <div className="flex items-center gap-4 p-4 ">
                {group.groupImage ? (
                  <img
                    src={group.groupImage}
                    alt={group.createGroup}
                    className="w-12 h-12 rounded-full object-cover border border-gray-300 flex-shrink-0"
                  />
                 

                ) : (
                  <div className="w-16 h-16 rounded-lg bg-gray-300 flex items-center justify-center text-xs text-gray-500">
                    No Image
                  </div>
                )}

                <div className="flex-1">
                  <h2 className="text-lg font-bold text-gray-800">
                    {group.createGroup}
                  </h2>
                  <p className="text-gray-500 text-xs">{group.cards.length} Cards</p>

                  
                </div>
                
              </div>
              <div className="flex justify-center">
                <p className="mt-1 text-sm text-center text-gray-600 line-clamp-2 break-words">
                    {group.AddDescription}
              </p>
              </div>

              {/* {group.cards.map((card, i) => (
                <div
                  key={i}
                  className="bg-gray-50 border border-gray-200 rounded-xl p-2 mb-3 hover:shadow-md transition"
                >
                  <div className="mb-2">
                    <p className="text-xs font-semibold text-blue-600 uppercase">
                      Term
                    </p>
                    <p className="text-gray-800 font-medium">{card.term}</p>
                  </div>

                  <div className="mb-3">
                    <p className="text-xs font-semibold text-green-600 uppercase">
                      Definition
                    </p>
                    <p className="text-gray-600 text-sm">{card.definition}</p>
                  </div>

                  {card.image && (
                    <img
                      src={card.image}
                      alt={card.term}
                      className="w-full h-20 object-cover rounded-lg"
                    />
                  )}
                </div>
              ))} */}
              <div className="flex justify-center mt-4 p-6">
                <Link
                 className="border border-red-500 text-red-500 px-8 py-1  hover:bg-red-500 hover:text-white"
                 to="/flashcards-details"
                 state={{group}}
                 >
                  View Cards
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full">No FlashCards Found</p>
        )}
      </div>
    </div>
  );
};

export default MyFlashCards;
