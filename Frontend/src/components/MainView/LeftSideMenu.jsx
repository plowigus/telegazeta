import React, { useEffect, useRef, useState, useCallback } from "react";

const menuItems = [
  { label: "O MNIE", number: "101" },
  { label: "PROJEKTY", number: "102" },
  { label: "KONTAKT", number: "103" },
  { label: "HOROSKOP", number: "104" },
  { label: "WRÓŻBY", number: "105" },
];

export default function LeftSideMenu() {
  return (
    <div className="flex flex-col mt-[20px]">
      <div className="flex justify-center mb-[10px]">
        <div className="text-4xl text-white tracking-[5px]">MENU</div>
      </div>

      {menuItems.map((item) => (
        <div
          key={item.label}
          className="flex justify-between hover:bg-[#fc0006] cursor-pointer menu-item"
        >
          <div className="text-4xl text-white tracking-[5px]">{item.label}</div>
          <div className="text-4xl text-white tracking-[5px]">
            {item.number}
          </div>
        </div>
      ))}
    </div>
  );
}
