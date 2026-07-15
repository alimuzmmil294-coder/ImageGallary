import React, { useState } from "react";
import MyImage from "./assets/Images/muzammil pasport size.jpg";
import Bell from "./assets/Images/bell.png";
import Hassan from "./assets/Images/Hassan.png";

const ImageGallary = () => {
  const [image, setImage] = useState(false);
  const [hImage, setHimage] = useState(false);
  return (
    <div className="bg-blue-900 min-h-screen text-white">
      <div className="text-center">
        <div className="flex justify-between p-10">
          <img
            className={`duration-500 ease-in-out border h-50 w-50 transition-all transform ${
              image ? "opacity-100 scale-110" : "opacity-0 scale-100"
            }`}
            src={MyImage}
            alt=""
            width={100}
            height={100}
          />
          <img
            className={`duration-500 ease-in-out border h-50 w-50 transition-all transform ${
              image ? "opacity-100 scale-110" : "opacity-0 scale-100"
            }`}
            src={MyImage}
            alt=""
            width={100}
            height={100}
          />
          <img
            className={`duration-500 ease-in-out border h-50 w-50 transition-all transform ${
              image ? "opacity-100 scale-110" : "opacity-0 scale-100"
            }`}
            src={MyImage}
            alt=""
            width={100}
            height={100}
          />
        </div>
        <div className="flex justify-between p-10">
          <img
            className={`duration-500 ease-in-out border h-50 w-50 transition-all transform ${
              hImage ? "opacity-100 scale-110" : "opacity-0 scale-100"
            }`}
            src={Hassan}
            alt=""
            width={100}
            height={100}
          />
          <img
            className={`duration-500 ease-in-out border h-50 w-50 transition-all transform ${
              hImage ? "opacity-100 scale-110" : "opacity-0 scale-100"
            }`}
            src={Hassan}
            alt=""
            width={100}
            height={100}
          />
          <img
            className={`duration-500 ease-in-out border h-50 w-50 transition-all transform ${
              hImage ? "opacity-100 scale-110" : "opacity-0 scale-100"
            }`}
            src={Hassan}
            alt=""
            width={100}
            height={100}
          />
        </div>
        <h1>hello World</h1>
        <h2
          onMouseOver={() => {
            setImage(true);
          }}
          onMouseLeave={() => {
            setImage(false);
          }}
          className="text-2xl underline cursor-pointer w-fit mx-auto "
        >
          Muzammil Ali
        </h2>
        <h2
          onMouseOver={() => {
            setHimage(true);
          }}
          onMouseLeave={() => {
            setHimage(false);
          }}
          className="text-2xl underline cursor-pointer w-fit mx-auto "
        >
          Hassan Ali Khan
        </h2>
      </div>
    </div>
  );
};

export default ImageGallary;
