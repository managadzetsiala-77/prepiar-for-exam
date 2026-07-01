import React, { useEffect, useState } from "react";

export default function ThemeToggler() {
  const [bgcolor, setBgcolor] = useState("light");

  function handleClick() {
    setBgcolor((prev) => (prev == "light" ? "dark" : "light"));
  }

  useEffect(() => {
    document.title = "სავარჯიშო აპლიკაცია";
    console.log("უზ ეფექტი გაეშვა✔️");
    
  },[bgcolor])

  return (
    <div
      className={`${bgcolor === "light" ? "bg-amber-200" : "bg-blue-500 text-white"} w-100 h-50 flex items-center justify-center mt-5`}
    >
      <button
        className="px-4 bg-green-300 py-2 rounded-xl cursor-pointer"
        onClick={handleClick}
      >
        Chage theme
      </button>
    </div>
  );
}
