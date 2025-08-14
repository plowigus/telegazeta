import React from "react";
import { Link } from "react-router-dom";

const BackButton = () => {
  return (
    <Link
      to="/"
      className="bg-blue-700 text-white text-4xl tracking-[5px] px-6 py-3 mt-12 hover:bg-blue-900"
    >
      POWRÓT
    </Link>
  );
};

export default BackButton;
