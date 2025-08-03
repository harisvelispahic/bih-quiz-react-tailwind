import { useState, useEffect } from "react";
import {
  municipalities,
  displayCantons as cantons,
  displayRegions as regions,
  cantonsRegionsDistricts,
  entities,
  country,
} from "../data.js";
import "./index.css";

import Municipality from "./components/Municipality.jsx";
import Navigation from "./components/Navigation.jsx";

function App() {
  const dataOptions = {
    municipalities,
    cantons,
    regions,
    cantonsRegionsDistricts,
    entities,
    country,
  };

  const [datasetName, setDatasetName] = useState("municipalities");
  const [dataset, setDataset] = useState([...datasetName]);

  const [shuffledOrder, setShuffledOrder] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [clickedResults, setClickedResults] = useState({}); // { id: true/false }
  const [currentTries, setCurrentTries] = useState(0);
  const [isMiss, setIsMiss] = useState(false);

  const [showVideo, setShowVideo] = useState(false);

  // Update dataset when datasetName changes
  useEffect(() => {
    setDataset([...dataOptions[datasetName]]);
    setCurrentIndex(0);
    setClickedResults({});
    setCurrentTries(0);
    setIsMiss(false);
  }, [datasetName]);

  // Shuffle when dataset changes
  useEffect(() => {
    const names = dataset.map((item) => item.id);
    const shuffled = [...names].sort(() => Math.random() - 0.5);
    setShuffledOrder(shuffled);
  }, [dataset]);

  function handleSvgClick(id) {
    if (isMiss) {
      // If in miss state, only allow clicking on the correct answer
      const expectedId = shuffledOrder[currentIndex];
      if (id === expectedId) {
        setCurrentIndex((prev) => prev + 1);
        setCurrentTries(0);
        setIsMiss(false);
        setClickedResults({});
      }
      return;
    }
    
    setCurrentTries((prev) => prev + 1);
    const expectedId = shuffledOrder[currentIndex];
    const isCorrect = id === expectedId;

    setClickedResults((prev) => ({ ...prev, [id]: isCorrect }));

    if (isCorrect) {
      setCurrentIndex((prev) => prev + 1);
      setCurrentTries(0);
      setIsMiss(false);
    } else if (currentTries === 2) { // 3 tries reached (0-based index)
      setIsMiss(true);
      // Mark the correct answer as missed
      setClickedResults((prev) => ({ ...prev, [expectedId]: "missed" }));
    }
  }

  // Get the current correct answer
  const currentCorrectAnswer = shuffledOrder[currentIndex];

  if (shuffledOrder.length === 0) return <p>Loading quiz...</p>;
  return (
    <>
      <h2 className="mb-4 font-bold text-white absolute top-0 left-0">
        Click: {shuffledOrder[currentIndex] || "🎉 All done!"}
      </h2>
      {showVideo && (
        <video
          src="src\assets\beautiesOfBosniaAndHerzegovina.mp4"
          autoPlay
          muted
          loop
          className="absolute inset-0 w-full h-full object-cover z-0"
        ></video>
      )}
      <svg
        className="w-full h-screen relative overflow-hidden"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="60 140 817 817"
        // viewBox="21 130 777 777" - originally
        preserveAspectRatio="xMidYMid meet"
      >
        {dataset.map((item) => (
          <Municipality
            key={item.id ?? Math.random()}
            styles={item.styles}
            id={item.id}
            d={item.d}
            isClickable={currentIndex < shuffledOrder.length && !isMiss}
            onClick={handleSvgClick}
            isCorrect={clickedResults[item.id]}
            isMiss={isMiss}
            isCorrectAnswer={item.id === currentCorrectAnswer}
          />
        ))}
      </svg>
      <Navigation setDatasetName={setDatasetName} setShowVideo={setShowVideo} />
    </>
  );
}

export default App;
