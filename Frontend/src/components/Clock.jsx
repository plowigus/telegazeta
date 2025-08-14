import React, { useEffect, useState } from "react";

const Clock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer); // sprzątanie po komponencie
  }, []);

  const formattedTime = time.toLocaleTimeString("pl-PL", { hour12: false });
  const formattedDate = time.toLocaleDateString("pl-PL");

  return (
    <>
      <div className="text-white text-5xl mr-10 tracking-[5px]">
        {formattedDate}
      </div>
      <div className="text-yellow-300 text-5xl clock tracking-[5px]">
        {formattedTime}
      </div>
    </>
  );
};

export default Clock;
