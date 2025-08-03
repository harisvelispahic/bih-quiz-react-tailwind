import { useState } from "react";

export default function Municipality({
  id,
  d,
  styles,
  isClickable,
  onClick,
  isCorrect,
  isMiss,
  isCorrectAnswer,
}) {
  //   const [municipalityClicked, setMunicipalityClicked] = useState(false);

  //   function handleClick() {
  //     console.log(id);
  //     setMunicipalityClicked((prevClicked) => !prevClicked);
  //   }

  // Determine if this path should be magenta
  const shouldBeMagenta = (id && isCorrect === "missed") || (isMiss && isCorrectAnswer);
  
  // Create style object for magenta override
  const magentaStyle = shouldBeMagenta ? { fill: '#ff00ff', stroke: '#bbbbbb' } : {};

  return (
    <path
      //   key={id}
      //   className={
      //     municipalityClicked
      //       ? styles + " [fill-opacity:1] stroke-black"
      //       : styles + " [fill-opacity:0.7] stroke-[#bbbbbb]"
      //   }
      //   onClick={handleClick}
      id={id}
      d={d}
      onClick={() => (isClickable || (isMiss && isCorrectAnswer)) && onClick(id)}
      className={`${styles}
        ${id && isCorrect === true ? " [fill-opacity:1] stroke-black" : ""}
        ${id && isCorrect === false ? " [fill-opacity:0.7] stroke-[#bbbbbb]" : ""}`}
      style={magentaStyle}
    />
  );
}
