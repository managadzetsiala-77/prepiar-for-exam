import { useEffect, useState } from "react";

export default function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    with: window.innerWidth,
    height: window.innerHeight,
  });
  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
     
    }
     window.addEventListener("resize", handleResize);

     return() => {
       window.addEventListener("resize", handleResize); 
     }
  }, []);
  return windowSize;
}
