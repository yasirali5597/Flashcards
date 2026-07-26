import React, { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import MyFlashCards from "../Pages/MyFlashCards";
import imageCompression from "browser-image-compression";
import { AiTwotoneDelete } from "react-icons/ai";
import { FaRegEdit } from "react-icons/fa";
import { useDispatch , useSelector} from "react-redux";
import {
  addTerm,
  updateTerm,
  deleteTerm,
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
  setFlashCardData,
  setActiveTab,
  groupImage,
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
      showBanner("error", "Please fill all required fields (group name and description).");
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
        })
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
      })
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

const DeleteTerms = async(index) => {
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
    <div className="mb-5 bg-red-50 min-h-screen px-3 sm:px-6 py-4">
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
        <div className="space-y-4 mb-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className={`flex flex-col sm:flex-row justify-between sm:items-center w-full gap-4 border rounded-lg p-4 sm:p-5 bg-gray-50 ${
                editIndex === index ? "ring-2 ring-blue-400" : ""
              }`}
            >
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 flex-1">
                <div className="flex flex-col w-full sm:w-32">
                  <label className="text-xs text-gray-400 mb-2">Term</label>
                  <div className="border border-gray-300 rounded px-2 py-1 text-sm break-words">
                    {card.term}
                  </div>
                </div>

                <div className="flex flex-col flex-1">
                  <label className="text-xs text-gray-400 mb-2">
                    Definition
                  </label>
                  <div className="border border-gray-300 rounded p-2 min-h-[60px] sm:min-h-[90px] text-sm break-words">
                    {card.definition}
                  </div>
                </div>
              </div>

              <div className="flex justify-center sm:justify-start items-center gap-4 sm:ml-6">
                {card.image ? (
                  <img
                    src={card.image}
                    alt=""
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover"
                  />
                ) : (
                  <div className="w-16 h-16 sm:w-20 sm:h-20 border rounded flex items-center justify-center text-gray-400 text-xs text-center">
                    No Image
                  </div>
                )}
                <div className="flex flex-col gap-3">
                  <AiTwotoneDelete
                    onClick={() => DeleteTerms(index)}
                    className="text-xl text-red-500 cursor-pointer hover:text-red-700"
                    aria-label="Delete term"
                  />
                  <FaRegEdit
                    onClick={() => EditTerms(index)}
                    className="text-xl text-blue-500 cursor-pointer hover:text-blue-700"
                    aria-label="Edit term"
                  />
                </div>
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

        <form onSubmit={formik.handleSubmit} noValidate>
          <div className="flex flex-col sm:flex-row gap-6 flex-wrap">
            <div className="flex flex-col gap-2 w-full sm:w-60">
              <label htmlFor="term" className="font-bold">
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
                <p className="text-red-500 text-xs">{formik.errors.term}</p>
              )}
            </div>

            <div className="flex flex-col gap-2 w-full sm:w-60">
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
                <p className="text-red-500 text-xs">
                  {formik.errors.definition}
                </p>
              )}
            </div>

            {/* Image */}
            <div className="flex flex-col gap-2 w-full sm:w-auto">
              <label htmlFor="imageInput" className="font-bold">
                Upload Image
              </label>
              <input
                id="imageInput"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="text-sm"
              />
              {imageError && (
                <p className="text-red-500 text-xs">{imageError}</p>
              )}
              {image && (
                <img
                  src={image}
                  alt="preview"
                  className="w-16 h-16 rounded object-cover mt-1"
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