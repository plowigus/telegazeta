import React from "react";
import LeftSide from "./MainView/LeftSide";
import RightSide from "./MainView/RightSide";

const MainView = () => {
  return (
    <div className="text-white brick-background mt-2 fullsize-screen">
      <div className="flex w-full h-full justify-end items-end">
        <div className="bg-[#0000fe] w-9/10 h-9/10 mb-5 rounded-tl-lg">
          <div className="flex w-full h-full">
            {/* LEFT SIDE  */}
            <LeftSide />
            {/* RIGHT SIDE */}
            <RightSide />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainView;
