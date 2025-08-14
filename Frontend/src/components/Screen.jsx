import React from "react";
import Header from "./Header";
import MainView from "./MainView";

const Screen = () => {
  return (
    <div className="container mx-auto w-screen h-screen">
      <div className="w-full h-full bg-black p-10">
        <Header />
        <MainView />
      </div>
    </div>
  );
};

export default Screen;
