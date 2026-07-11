import React from 'react'
import {FiUpload} from 'react-icons/fi'


const uploadImage = () => {
  return (
    <div className="border border-gray-300 rounded-md px-5 py-3 w-fit cursor-pointer hover:bg-gray-50 transition">
    <label className="flex items-center gap-2 text-blue-600 font-medium cursor-pointer">
        <FiUpload className="text-blue-500" />
        <span className="text-blue-600">Upload Image</span>

        <input type="file" className="hidden" />
    </label>




    </div>
  )
}

export default uploadImage