import React, { useState } from 'react'
import Terms from '../components/Terms';
import uploadImage from "../comman/uploadImage"

const CreateFlashCard = () => {

    const [activeTab , setActiveTab] = useState("create")


    return (
        <div className="">

        <div className="flex flex-col gap-4 p-8 bg-red-50 h-screen">
            <h1>Create FlashCards</h1>


            {/* Tabs  */}

            <div className="flex gap-4 border-b-2 border-gray-300">
                <button 
                onClick={() => setActiveTab("create")}
                className={` pb-2  ${
                activeTab === "create" 
                ? "border-b-4 border-red-500 text-red-500 font-bold" 
                : "text-gray-500 font-semibold"}`}
                >create New</button>
                
                <button
                onClick={() => setActiveTab("mycards")}
                className={` pb-2 ${
                activeTab === "mycards" 
                ? "border-b-4 border-red-500 text-red-500 font-bold" 
                : "text-gray-500 font-semibold"}`}
                >My FlashCards</button>


            </div>

            {/* Content */}
            <div>
                {
                    activeTab === "create" && (
                        
                        <div className="p-6 bg-white rounded-md text-xs ">
                            <p className="mb-3 ">Create Group<span className="text-red-500">*</span></p>
                            <input type="text" placeholder='Enter Group Name' className='border-2 border-gray-300 p-2 rounded-md mr-8 mb-4'/>
                            <input type="file" 
                            accept="image/*"
                            // className='border-1 border-gray-300 p-2 rounded-md mb-4'
                            />
                            {/* <uploadImage className="border-3 border-gray-800"/> */}
                            <p>Add Description</p>
                            <textarea placeholder='Enter Group Description' className='border-2 border-gray-300 p-2 rounded-md w-[500px] h-[200px] lg:w-[900px]  mb-4 mt-4'/>
                        </div>
                    )
                }
            </div>

            {/* content2 */}
            <div>
                {
                    activeTab === "mycards" && (
                        <div>
                            <h1>my Flashcards</h1>
                            <p>Yahan user ka saare flashcards show honge</p>
                        </div>
                    )
                }
            </div>
            <Terms /> 
        </div>
                
        </div>

    )


}




export default CreateFlashCard;