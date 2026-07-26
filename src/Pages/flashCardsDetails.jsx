import React, { useRef, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FaRegShareSquare } from "react-icons/fa";
import { MdFileDownload } from "react-icons/md";
import { FcPrint } from "react-icons/fc";
import { useReactToPrint } from "react-to-print";
import { Navigate } from "react-router-dom";
import { TbCopyCheck } from "react-icons/tb";
import { CiShare2 } from "react-icons/ci";
// import { useRef } from "react";

import {
  FacebookShareButton,
  LinkedinShareButton,
  WhatsappShareButton,
  TwitterShareButton,
  EmailShareButton,
  FacebookIcon,
  LinkedinIcon,
  WhatsappIcon,
  TwitterIcon,
  EmailIcon,
} from "react-share";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const FlashCardsDetails = () => {
  const { state } = useLocation();
  const group = state?.group;
  const componentRef = useRef();
  const inputRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const [open, setOpen] = useState(false);
  const hasShownAlert = useRef(false);

  const shareUrl = window.location.href;

  useEffect(() => {
    if (!group && !hasShownAlert.current) {
      hasShownAlert.current = true;
      // alert("Go to My FlashCards and click View Cards");
    }
  }, [group]);

  setTimeout(() => {
    setCopied(false);
  }, 2000);

  if (!group) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h2 className="text-2xl font-semibold text-red-500">
          No FlashCard Selected
        </h2>
      </div>
    );
  }

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: "FlashCards",
  });

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      // alert("Link copied to clipboard!");
    } catch (err) {
      console.log(err);
    }
  };

  const handleDownload = async () => {
    const element = componentRef.current;

    const canvas = await html2canvas(element);

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("FlashCards.pdf");
  };

  const handleCopyClick = async () => {
    // if (!inputRef.current) return;

    // inputRef.current.focus();
    // inputRef.current.setSelectionRange(0, inputRef.current.value.length);
    navigator.clipboard.writeText("Copy URL");
    setCopied(true);

    try {
      await navigator.clipboard.writeText(inputRef.current.value);
      // alert("Copied!");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className=" min-h-screen bg-red-50">
      <div
        className="max-w-5xl mx-auto p-8 bg-red-50 w-full min-h-screen"
        ref={componentRef}
      >
        <div className="flex items-center gap-4 mb-6">
          <img
            src={group.groupImage}
            alt={group.createGroup}
            className="w-20 h-20 rounded-full object-cover"
          />

          <div>
            <h1 className="text-3xl font-bold">{group.createGroup}</h1>
            {/* <p className="border ">{group.cards.length}</p> */}
            <p className="text-gray-600">{group.AddDescription}</p>
          </div>
        </div>

        <div className="flex ">
          <div className="grid gap-6">
            {group.cards.map((card, index) => (
              <div
                key={index}
                className="border rounded-lg shadow-md p-5 bg-white flex hover:bg-gray-200"
              >
                {card.image && (
                  <img
                    src={card.image}
                    alt={card.term}
                    className="w-80 h-56 object-cover rounded-lg mt-4 border shadow-lg border-emerald-600 flex-shrink-0 "
                  />
                )}
                <div className="ml-4 mt-3">
                  <h2 className="font-bold text-xl">{card.term}</h2>

                  <p className="mt-2 text-gray-600">{card.definition}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col  ml-12 ">
            <button
              className="w-full flex border-2 border-gray-500 px-8 rounded mb-4 hover:bg-gray-100"
              onClick={() => setOpen(true)}
            >
              <FaRegShareSquare className="mt-1 mr-4" />
              Share
            </button>

            {open && (
              <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
                <div className="bg-white rounded-lg p-6 w-[350px] relative">
                  <button
                    onClick={() => setOpen(false)}
                    className="absolute top-2 right-3 text-xl"
                  >
                    ✕
                  </button>

                  <h2 className="text-lg font-semibold mb-4 ">Share</h2>

                  <div className="flex items-center gap-3">
                    {/* <input
                      ref={inputRef}
                      type="text"
                      value={shareUrl}
                      readOnly
                      className="flex-1 text-sm border-2 border-dashed border-gray-300 rounded-lg px-3 py-2 focus:outline-none"
                    /> */}

                    <div className="flex items-center gap-3 ml-3">
                      <input
                        ref={inputRef}
                        type="text"
                        value={shareUrl}
                        readOnly
                        className="flex-1 text-sm border-2 border-dashed border-gray-300 rounded-lg px-3 py-2 focus:outline-none"
                      />

                      <div className="relative flex items-center">
                        <TbCopyCheck
                          onClick={handleCopyClick}
                          className="text-2xl cursor-pointer text-gray-700  transition-colors duration-200"
                        />

                        <span
                          className={`absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap
                        text-xs text-green-600 font-medium
                        transition-all duration-300 ease-out -mb-2
                        ${
                          copied
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-1 pointer-events-none "
                        }`}
                        >
                          Copied 
                        </span>
                      </div>

                      <CiShare2 className="text-2xl cursor-pointer text-gray-700 hover:text-blue-600 transition-colors duration-200 " />
                    </div>

                    {/* <CiShare2 className="text-xl ml-2 mt-2 items-cente font-bold" /> */}
                  </div>

                  <div className="flex gap-6 justify-center mt-3">
                    {/* <FacebookShareButton url={shareUrl}> */}
                    <FacebookIcon size={40} round className="cursor-pointer" />
                    {/* </FacebookShareButton> */}

                    {/* <LinkedinShareButton url={shareUrl}> */}
                    <LinkedinIcon size={40} round />
                    {/* </LinkedinShareButton> */}

                    <WhatsappShareButton url={shareUrl}>
                      <WhatsappIcon size={40} round />
                    </WhatsappShareButton>

                    {/* <TwitterShareButton url={shareUrl}> */}
                    <TwitterIcon size={40} round />
                    {/* </TwitterShareButton> */}

                    {/* <EmailShareButton url={shareUrl}> */}
                    <EmailIcon size={40} round />
                    {/* </EmailShareButton> */}
                  </div>
                </div>



              </div>
            )}



            <button
              onClick={handleDownload}
              className="flex border-2 px-8 rounded mb-4 hover:bg-gray-100 border-gray-500"
            >
              {" "}
              <MdFileDownload className="mt-1 mr-3" />
              Download
            </button>
            <button
              onClick={handlePrint}
              className=" flex border-2 px-8 rounded hover:bg-emerald-100 border-gray-500 "
            >
              <FcPrint className="mt-1 mr-3" />
              Print
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlashCardsDetails;
