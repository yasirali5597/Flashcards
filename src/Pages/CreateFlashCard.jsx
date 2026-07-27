import React, { useState, useEffect } from "react";
import Terms from "../components/Terms";
import uploadImage from "../comman/uploadImage";
import MyFlashCards from "./MyFlashCards";
import Navbar from "../components/Navbar";
// import imageCompression from "browser-image-compression";

const CreateFlashCard = () => {
  const [activeTab, setActiveTab] = useState("create");
  const [createGroup, setCreateGroup] = useState("");
  const [AddDescription, setAddDescription] = useState("");
  const [groupImage, setGroupImage] = useState("");

  const [flashCardData, setFlashCardData] = useState(() => {
    const save = localStorage.getItem("flashCards");
    return save ? JSON.parse(save) : [];
  });

  useEffect(() => {
    localStorage.setItem("flashCards", JSON.stringify(flashCardData));
  }, [flashCardData]);

const handleImageChange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  // const options = {
  //   maxSizeMB: 0.2,
  //   maxWidthOrHeight: 200,
  //   useWebWorker: true,
  // };

  // try {
  //   const compressedFile = await imageCompression(file, options);

    const reader = new FileReader();

    reader.onloadend = () => {
      console.log(reader.result); // should print base64
      setGroupImage(reader.result);
    };

    reader.readAsDataURL(file);

  // } catch (err) {
  //   console.log(err);
  // }
};

  return (
    <div className="">
      <div className="flex flex-col  p-8  bg-red-50 ">
        <h1>Create FlashCards</h1>

        {/* Tabs  */}

        <div className="flex gap-4 border-b-2 border-gray-300">
          <button
            onClick={() => setActiveTab("create")}
            className={` pb-2  ${
              activeTab === "create"
                ? "border-b-4 border-red-500 text-red-500 font-bold"
                : "text-gray-500 font-semibold"
            }`}
          >
            create New
          </button>

          <button
            onClick={() => setActiveTab("myFlashCards")}
            className={` pb-2 ${
              activeTab === "myFlashCards"
                ? "border-b-4 border-red-500 text-red-500 font-bold"
                : "text-gray-500 font-semibold"
            }`}
          >
            My FlashCards
          </button>
        </div>

       
        <div>
          {activeTab === "create" && (
            <>
              <div
                className="p-6  bg-white rounded-md text-xs mb-8 mt-6
                             border-2"
              >
                <p className="mb-3 font-bold ml-1 text-sm">
                  Create Group<span className="text-red-500">*</span>
                </p>
                <input
                  type="text"
                  placeholder="Enter Group Name"
                  className="border-2 border-gray-300 p-2 rounded-md mr-8 mb-4"
                  value={createGroup}
                  onChange={(e) => setCreateGroup(e.target.value)}
                />
                {/* <input
                  type="file"
                  accept="image/*"
                  className='border-1 border-gray-300 p-2 rounded-md mb-4 font-bold '
                  onClick={handleImageChange}
                /> */}
                <input
                  type="file"
                  accept="image/*"
                  className="border border-gray-300 p-2 rounded-md mb-4 font-bold"
                  onChange={handleImageChange}
                />
                 {groupImage && (
               <img
                 src={groupImage}
                 alt="Group Preview"
                 className="w-20 h-20 ml-4 object-cover rounded mb-4"
               />
             )}

                {/* <uploadImage className="border-3 border-gray-800"/> */}
                <p className="mt-5 ml-1 font-bold text-sm">Add Description</p>
                <textarea
                  placeholder="Enter Group Description"
                  className="border-2 border-gray-300 p-2 rounded-md   lg:w-[900px]  mb-4 mt-3 w-[400px] h-32"
                  value={AddDescription}
                  onChange={(e) => setAddDescription(e.target.value)}
                />
              </div>
              {/* <Terms 
                            createGroup={createGroup}
                            AddDescription={AddDescription}
                            setFlashCardData={setFlashCardData}
                        /> */}

              {/* <Terms
                createGroup={createGroup}
                AddDescription={AddDescription}
                setFlashCardData={setFlashCardData}
                setActiveTab={setActiveTab}
                groupImage={groupImage}
              /> */}
              <Terms
  createGroup={createGroup}
  AddDescription={AddDescription}
  groupImage={groupImage}

  setCreateGroup={setCreateGroup}
  setAddDescription={setAddDescription}
  setGroupImage={setGroupImage}

  setFlashCardData={setFlashCardData}
  setActiveTab={setActiveTab}
/>
            </>
          )}
        </div>

        
        {/* <div>
                {
                    activeTab === "myFlashCards" && (
                        <div>
                            <h1>my Flashcards</h1>
                            <p>Yahan user ka saare flashcards show honge</p>
                        </div>
                    )
                }
            </div> */}

        <div>
          {activeTab === "myFlashCards" && (
            <MyFlashCards flashCardData={flashCardData} />
          )}
        </div>

        {/* <Navbar
            to="/my-FlashCards" 
            className={ ({isActive}) => 
            isActive ? "text-blue-600" : "text-white"}>
                My FlashCards
            </Navbar> */}
      </div>
      {/* <Terms /> */}
    </div>
  );
};

export default CreateFlashCard;



