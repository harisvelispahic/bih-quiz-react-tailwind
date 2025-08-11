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
  isSolved,
  gameEnded,
  isNonInteractive,
}) {
  //   const [municipalityClicked, setMunicipalityClicked] = useState(false);

  //   function handleClick() {
  //     console.log(id);
  //     setMunicipalityClicked((prevClicked) => !prevClicked);
  //   }

  // Determine the appropriate styling based on state
  const getClassName = () => {
    const baseStyles =
      "stroke-[#bbbbbb] [stroke-width:1.8] [stroke-linejoin:round] cursor-pointer [-webkit-tap-highlight-color:rgba(0,0,0,0)] transition duration-100";

    // Non-interactive (e.g., background/black shapes)
    if (isNonInteractive) {
      return `${baseStyles} ${styles} [fill-opacity:0] pointer-events-none cursor-default`;
    }

    // If this unit is solved and the game is still ongoing, make it non-interactive and stable
    if (isSolved && !gameEnded) {
      return `${baseStyles} ${styles} [fill-opacity:1] stroke-black hover:[fill-opacity:1] hover:stroke-black pointer-events-none cursor-default`;
    }

    // If in miss state and this is the correct answer, show magenta
    if (isMiss && isCorrectAnswer) {
      return `fill-[#ff00ff] [fill-opacity:1] ${baseStyles}`;
    }

    // If this was marked as missed, show magenta
    if (isCorrect === "missed") {
      return `fill-[#ff00ff] [fill-opacity:1] ${baseStyles}`;
    }

    // If correctly answered, show with full opacity and black stroke
    if (isCorrect === true) {
      return `[fill-opacity:1] stroke-black hover:[fill-opacity:1] hover:stroke-black ${baseStyles} ${styles}`;
    }

    // If incorrectly answered, show with reduced opacity and gray stroke
    if (isCorrect === false) {
      return `[fill-opacity:0.7] stroke-[#bbbbbb] hover:[fill-opacity:1] hover:stroke-black ${baseStyles} ${styles}`;
    }

    // Default state - use the original styles with reduced opacity and hover effects
    return `[fill-opacity:0.7] hover:[fill-opacity:1] hover:stroke-black ${baseStyles} ${styles}`;
  };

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
      onClick={() => {
        if (!onClick) return;
        if (isNonInteractive) return;
        // Allow clicks only if:
        // - game is active and the unit is allowed to be clicked (general case), or
        // - we're in a miss state and this is the correct answer, or
        // - the game ended (cleanup: allow interaction again but handler may ignore)
        const canClick =
          (isClickable && !isSolved) || (isMiss && isCorrectAnswer) || gameEnded;
        if (canClick) onClick(id);
      }}
      className={getClassName()}
    />
  );
}
