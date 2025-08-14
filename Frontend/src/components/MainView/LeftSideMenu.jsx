// frontend/src/components/MainView/LeftSideMenu.jsx

import React from "react";
// Zmieniamy NavLink na prostszy komponent Link
import { Link } from "react-router-dom";

const menuItems = [
  { label: "O MNIE", number: "101", path: "/" },
  { label: "PROJEKTY", number: "102", path: "/projekty" },
  { label: "KONTAKT", number: "103", path: "/kontakt" },
  { label: "HOROSKOP", number: "104", path: "/horoskop" },
  { label: "WRÓŻBY", number: "105", path: "/wrozby" },
];

export default function LeftSideMenu() {
  // Tutaj możesz przywrócić swoją logikę dźwięku, jeśli chcesz
  // onMouseEnter={...}

  return (
    <div className="flex flex-col mt-[20px]">
      <div className="flex justify-center mb-[10px]">
        <div className="text-4xl text-white tracking-[5px]">MENU</div>
      </div>

      {menuItems.map((item) => (
        <Link
          key={item.label}
          to={item.path}
          // Używamy teraz prostej, statycznej klasy bez funkcji
          className="flex justify-between hover:bg-[#fc0006] cursor-pointer"
        >
          <div className="text-4xl text-white tracking-[5px]">{item.label}</div>
          <div className="text-4xl text-white tracking-[5px]">
            {item.number}
          </div>
        </Link>
      ))}
    </div>
  );
}
