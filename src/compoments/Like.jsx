
import React, { useState } from "react";
import { CiHeart } from "react-icons/ci";
import { IoHeart } from "react-icons/io5";

const Like = () => {
  const [isLiked, setLike] = useState(false);

  const handleLike = () => {
    setLike(!isLiked);
  };
  return (
    <div className="flex justify-center items-center h-screen">
      <span
        onClick={handleLike}
        className="cursor-pointer transition-transform duration-300 ease-in-out hover:scale-110 active:scale-125"
      >
        {isLiked ? (
          <IoHeart className="text-red-500 text-6xl" />
        ) : (
          <CiHeart className="text-6xl" />
        )}
      </span>
    </div>
  );
};

export default Like;
