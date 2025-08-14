// frontend/src/components/Screen.jsx
import React from "react";
import Header from "./Header";

// 1. Dodajemy 'children' jako argument (props)
const Screen = ({ children }) => {
  return (
    <div className="container mx-auto w-screen h-screen">
      <div className="w-full h-full bg-black p-10">
        <Header />

        {/* 2. Zamiast na sztywno wpisanego <MainView />, renderujemy tutaj 'children' */}
        {/* To jest miejsce, gdzie React Router będzie wstawiał nasze podstrony */}
        {children}
      </div>
    </div>
  );
};

export default Screen;
