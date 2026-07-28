import React, { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import MyFlashCards from "../Pages/MyFlashCards";
import imageCompression from "browser-image-compression";
import { AiTwotoneDelete } from "react-icons/ai";
import { FaRegEdit } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import {
  addTerm,
  updateTerm,
  deleteTerm,
  clearTerms,
} from "../Redux/FlaceCardSlice";
import Swal from "sweetalert2";

// Yup validation schema for the Term / Definition form
const validationSchema = Yup.object({
  term: Yup.string()
    .trim()
    .required("Term is required")
    .min(2, "Term must be at least 2 characters")
    .max(50, "Term must be less than 50 characters"),
  definition: Yup.string()
    .trim()
    .required("Definition is required")
    .min(5, "Definition must be at least 5 characters")
    .max(300, "Definition must be less than 300 characters"),
});

const Terms = ({
  createGroup,
  AddDescription,
  groupImage,
  setCreateGroup,
  setAddDescription,
  setGroupImage,
  setFlashCardData,
  setActiveTab,
}) => {
  const dispatch = useDispatch();
  const cards = useSelector((state) => state.flashcards.cards);

  // const [cards, setCards] = useState([]);
  const [image, setImage] = useState(null);
  const [imageError, setImageError] = useState("");

  const [editIndex, setEditIndex] = useState(null);

  const [banner, setBanner] = useState(null); // { type: "error" | "success", text: string }

  useEffect(() => {
    if (!banner) return;
    const timer = setTimeout(() => setBanner(null), 3500);
    return () => clearTimeout(timer);
  }, [banner]);

  const showBanner = (type, text) => setBanner({ type, text });

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setImageError("Please upload a valid image file.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setImageError("Image must be smaller than 5MB.");
      e.target.value = "";
      return;
    }

    try {
      const options = {
        maxSizeMB: 0.2,
        maxWidthOrHeight: 200,
        useWebWorker: true,
      };
      const compressedFile = await imageCompression(file, options);

      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
        setImageError("");
      };
      reader.onerror = () => {
        setImageError("Could not read the selected image. Please try again.");
      };
      reader.readAsDataURL(compressedFile);
    } catch (err) {
      setImageError("Image processing failed. Please try a different image.");
    }
  };

  const createCardsfunction = () => {
    if (!createGroup || !AddDescription) {
      showBanner(
        "error",
        "Please fill all required fields (group name and description).",
      );
      return;
    }

    if (cards.length === 0) {
      showBanner("error", "Please add at least one term and definition.");
      return;
    }

    const data = {
      createGroup,
      AddDescription,
      cards,
      groupImage,
    };
    setFlashCardData((prev) => [...prev, data]);
    dispatch(clearTerms());

    formik.resetForm();

    resetImageAndEditState();

    //  resetImageAndEditState();

    // Clear parent inputs
    setCreateGroup("");
    setAddDescription("");
    setGroupImage(null);
    setActiveTab("myFlashCards");
  };

  const resetImageAndEditState = () => {
    setImage(null);
    setImageError("");
    setEditIndex(null);
    const fileInput = document.getElementById("imageInput");
    if (fileInput) fileInput.value = "";
  };

  // const formik = useFormik({
  //   initialValues: {
  //     term: "",
  //     definition: "",
  //   },
  //   validationSchema,
  //   onSubmit: (values, { resetForm }) => {
  //     const trimmedTerm = values.term.trim();
  //     const trimmedDefinition = values.definition.trim();

  //     if (editIndex !== null) {
  //       setCards((prevCards) =>
  //         prevCards.map((card, i) =>
  //           i === editIndex
  //             ? { term: trimmedTerm, definition: trimmedDefinition, image }
  //             : card,
  //         ),
  //       );
  //       showBanner("success", "Term updated successfully!");
  //       resetForm();
  //       resetImageAndEditState();
  //       return;
  //     }

  //     if (cards.length >= 5) {
  //       showBanner("error", "You can add a maximum of 5 terms.");
  //       return;
  //     }

  //     const newCard = {
  //       term: trimmedTerm,
  //       definition: trimmedDefinition,
  //       image,
  //     };

  //     setCards((prev) => [...prev, newCard]);
  //     showBanner("success", "Term added successfully!");
  //     resetForm();
  //     resetImageAndEditState();
  //   },
  // });

  const formik = useFormik({
    initialValues: {
      term: "",
      definition: "",
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      const trimmedTerm = values.term.trim();
      const trimmedDefinition = values.definition.trim();

      // EDIT MODE
      if (editIndex !== null) {
        dispatch(
          updateTerm({
            index: editIndex,
            data: {
              term: trimmedTerm,
              definition: trimmedDefinition,
              image,
            },
          }),
        );
        showBanner("success", "Term updated successfully!");
        resetForm();
        resetImageAndEditState();
        return;
      }

      // ADD MODE
      if (cards.length >= 5) {
        showBanner("error", "You can add a maximum of 5 terms.");
        return;
      }

      dispatch(
        addTerm({
          term: trimmedTerm,
          definition: trimmedDefinition,
          image,
        }),
      );
      showBanner("success", "Term added successfully!");
      resetForm();
      resetImageAndEditState();
    },
  });

  const handleCancelEdit = () => {
    formik.resetForm();
    resetImageAndEditState();
  };

  const EditTerms = (index) => {
    const card = cards[index];
    formik.setValues({ term: card.term, definition: card.definition });
    formik.setTouched({});
    setImage(card.image);
    setImageError("");
    setEditIndex(index);
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  };

  const DeleteTerms = async (index) => {
    // const confirmDelete = window.confirm(
    //   "Are you sure you want to delete this term22222?"
    // );

    // if (!confirmDelete) return;

    const result = await Swal.fire({
      title: "Delete Term?",
      text: "Are you sure you want to delete this term?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    dispatch(deleteTerm(index));

    if (editIndex === index) {
      formik.resetForm();
      resetImageAndEditState();
    }

    showBanner("success", "Term deleted successfully");
  };

  return (
    <div className="mb-5 bg-red-50 min-h-screen">
      {banner && (
        <div
          className={`mb-4 rounded-lg px-4 py-3 text-sm font-medium shadow-sm ${
            banner.type === "error"
              ? "bg-red-100 text-red-700 border border-red-300"
              : "bg-green-100 text-green-700 border border-green-300"
          }`}
          role="alert"
        >
          {banner.text}
        </div>
      )}

      <div className="bg-white border-2 rounded-lg p-4 sm:p-6">
        <div className="space-y-4 mb-6 ">
          {cards.map((card, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-stretch gap-6 border border-gray-300 rounded-lg p-5 bg-gray-50 ${
                editIndex === index ? "ring-2 ring-blue-400" : ""
              }`}
            >
              {/* Term */}
              <div className="flex-1 flex flex-col  ">
                <label className=" flex text-xs text-gray-500 mb-2 font-medium">
                  <div className="h-7 w-7 rounded-full bg-red-600 flex items-center justify-center text-white text-sm font-semibold">
                    {index + 1}
                  </div>
                  Term
                </label>
                <div className="border border-gray-300 rounded-md p-4 min-h-[50px] flex items-center break-words bg-white">
                  {card.term}
                </div>
              </div>

              <div className="flex-1 flex flex-col">
                <label className="text-xs text-gray-500 mb-2 font-medium">
                  Definition
                </label>
                <div className="border border-gray-300 rounded-md p-2 min-h-[80px] break-words bg-white">
                  {card.definition}
                </div>
              </div>

              {/* Image + Actions (grouped together) */}
              <div className="  flex items-center justify-center gap-3">
                {card.image ? (
                  <img
                    src={card.image}
                    alt="Preview"
                    className="w-24 h-20 rounded-lg object-cover "
                  />
                ) : (
                  <div className="w-24 h-20 border rounded-lg flex items-center justify-center text-xs text-gray-400">
                    No Image
                  </div>
                )}

                <div className="flex flex-col gap-4">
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
            </div>
          ))}
        </div>

        <div className=" my-4 "></div>

        {editIndex !== null && (
          <div className="mb-4 text-sm font-semibold text-blue-600">
            Editing Termm #{editIndex + 1} — make your changes and click "Update
            Term" in below.
          </div>
        )}

        <form onSubmit={formik.handleSubmit}>
          <div className="flex flex-col sm:flex-row gap-6 p-4">
            <div className="h-7 w-7 rounded-full bg-red-600 flex items-center justify-center text-white text-sm font-semibold">
               {editIndex !== null ? editIndex + 1 : cards.length + 1}
            </div>{" "}
            {/* Term */}
            <div className="flex flex-col gap-2 flex-1">
              <label htmlFor="term" className="font-bold flex">
                Enter Term <span className="text-red-500">*</span>
              </label>
              <input
                id="term"
                name="term"
                type="text"
                placeholder="Term"
                value={formik.values.term}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`border rounded p-2 w-full ${
                  formik.touched.term && formik.errors.term
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              />
              {formik.touched.term && formik.errors.term && (
                <p className="text-red-500 text-sm">{formik.errors.term}</p>
              )}
            </div>
            {/* Definition */}
            <div className="flex flex-col gap-2 flex-1">
              <label htmlFor="definition" className="font-bold">
                Enter Definition <span className="text-red-500">*</span>
              </label>
              <input
                id="definition"
                name="definition"
                type="text"
                placeholder="Definition"
                value={formik.values.definition}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`border rounded p-2 w-full ${
                  formik.touched.definition && formik.errors.definition
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              />

              {formik.touched.definition && formik.errors.definition && (
                <p className="text-red-500 text-sm">
                  {formik.errors.definition}
                </p>
              )}
            </div>
            {/* Upload Image */}
            <div className="flex flex-col gap-2 flex-1 ">
              <label htmlFor="imageInput" className="font-bold">
                Upload Image
              </label>

              <input
                id="imageInput"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className=" rounded p-2 w-full border-blue-600 border-[2px]"
              />

              {image && (
                <img
                  src={image}
                  alt="preview"
                  className="w-16 h-16 rounded object-cover"
                />
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mt-6">
            <button
              type="submit"
              className=" hover:bg-blue-700 hover:text-white font-bold px-5 py-2 rounded"
            >
              {editIndex !== null ? "Update Term" : "+ Add More"}
            </button>

            {editIndex !== null && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="text-gray-500 font-semibold text-sm underline"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Create Button */}
      <div className="flex justify-center mt-10">
        <button
          onClick={createCardsfunction}
          className="w-full sm:w-auto bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded"
        >
          Create
        </button>
      </div>
    </div>
  );
};

export default Terms;
