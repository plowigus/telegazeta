import React from "react";
import LeftSideMenu from "./LeftSideMenu";

const LeftSide = () => {
  return (
    <div className="w-5/10">
      <div className="flex items-end justify-items-center flex-col mt-[40px] ">
        <div className="flex justify-center items-center flex-col w-[70%]">
          <p className="text-[#fbf80a] text-5xl tracking-[10px]">SPIS TREŚCI</p>
          <p className="text-[#fbf80a] text-5xl tracking-[10px]">101-105</p>
        </div>
        <hr className="w-[70%] line-black mt-10" />
        <div className="flex flex-col justify-start w-[70%] mt-5">
          <p className="text-[#27e8ff] text-4xl tracking-[5px] ">
            PATRYK ŁOWIGUS (R)
          </p>
          <p className="text-[#27e8ff] text-4xl tracking-[5px]">
            ul. Wallisa 5/4
          </p>
          <p className="text-[#27e8ff] text-4xl tracking-[5px]">41-902 Bytom</p>

          <p className="text-[#27e8ff] text-4xl tracking-[5px]">
            tel. 572-198-925
          </p>
          <p className="text-[#27e8ff] text-4xl tracking-[5px]">
            @: plowigus@gmail.com
          </p>

          <LeftSideMenu />
        </div>
      </div>
    </div>
  );
};

export default LeftSide;
