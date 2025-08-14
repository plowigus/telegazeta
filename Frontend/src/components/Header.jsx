import React from "react";
import Clock from "./Clock";

const Header = () => {
  return (
    <>
      <div className="flex justify-between">
        <div className="text-green-500 text-5xl tracking-[5px]">P100</div>
        <div className="flex">
          <Clock />
        </div>
      </div>
    </>
  );
};

export default Header;
