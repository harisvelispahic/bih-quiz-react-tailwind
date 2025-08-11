import { useState, useEffect, useMemo, useReducer } from "react";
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

const dataOptions = {
  municipalities,
  cantons,
  regions,
  cantonsRegionsDistricts,
  entities,
  country,
};

function App() {
  // dataset controls (type of administrative unit to be displayed)
  const [datasetName, setDatasetName] = useState("municipalities");

  // derive dataset from selected name
  const dataset = useMemo(() => [...dataOptions[datasetName]], [datasetName]);

  // reducer-based game state
  const initialGameState = {
    shuffledOrder: [],
    index: 0,
    tries: 0,
    solved: {},
    wrongGuesses: 0,
  };

  function gameReducer(state, action) {
    switch (action.type) {
      case "INIT": {
        return {
          shuffledOrder: action.shuffled,
          index: 0,
          tries: 0,
          solved: {},
          wrongGuesses: 0,
        };
      }
      case "CLICK": {
        const { shuffledOrder, index, tries, solved, wrongGuesses } = state;
        const totalUnits = shuffledOrder.length;
        const endedEarly = index >= totalUnits - wrongGuesses;
        const gameEnded = index >= totalUnits || endedEarly;
        if (gameEnded) return state;
        const expectedId = shuffledOrder[index];
        if (solved[action.id]) return state;

        // If in miss state, only accept the correct answer
        if (tries >= 3) {
          if (action.id === expectedId) {
            return {
              shuffledOrder,
              index: index + 1,
              tries: 0,
              solved: { ...solved, [expectedId]: true },
              wrongGuesses,
            };
          }
          return state;
        }

        // Normal state
        if (action.id === expectedId) {
          return {
            shuffledOrder,
            index: index + 1,
            tries: 0,
            solved: { ...solved, [expectedId]: true },
            wrongGuesses,
          };
        } else {
          return {
            shuffledOrder,
            index,
            tries: tries + 1,
            solved,
            wrongGuesses: wrongGuesses + 1,
          };
        }
      }
      default:
        return state;
    }
  }

  const [game, dispatch] = useReducer(gameReducer, initialGameState);

  // special control for dataset === country
  const [showVideo, setShowVideo] = useState(false);

  // Initialize game whenever dataset changes
  useEffect(() => {
    // Only include playable units (have an id and are not background/black shapes)
    const playable = dataset.filter(
      (item) =>
        item && item.id &&
        !(item.styles?.includes("backgroundUnit") || item.styles?.includes("fill-black"))
    );
    const names = playable.map((item) => item.id);
    const shuffled = [...names].sort(() => Math.random() - 0.5);
    dispatch({ type: "INIT", shuffled });
  }, [dataset]);

  function handleSvgClick(id) {
    dispatch({ type: "CLICK", id });
  }

  // Get the current correct answer
  const currentCorrectAnswer = game.shuffledOrder[game.index];
  const isMiss = game.tries >= 3;
  const gameEnded =
    game.index >= game.shuffledOrder.length ||
    game.index >= (game.shuffledOrder.length - game.wrongGuesses);

  // if (game.shuffledOrder.length === 0) return <p>Loading quiz...</p>;

  return (
    <>
      <h2 className="m-4 text-xl font-bold text-white absolute bottom-0 left-0 px-8 py-3 rounded-md bg-cyan-700 hover:bg-blue-800">
        {game.shuffledOrder[game.index] || "🎉 Igra je završena!"}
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
        viewBox="21 130 777 777"
        // viewBox="21 130 777 777" - originally
        preserveAspectRatio="xMidYMid meet"
      >
        {dataset.map((item) => (
          <Municipality
            key={item.id ?? Math.random()}
            styles={item.styles}
            id={item.id}
            d={item.d}
            isClickable={!gameEnded && !isMiss}
            onClick={handleSvgClick}
            isCorrect={game.solved[item.id] ? true : undefined}
            isMiss={isMiss}
            isCorrectAnswer={item.id === currentCorrectAnswer}
            isSolved={!!game.solved[item.id]}
            gameEnded={gameEnded}
            isNonInteractive={item.styles?.includes("backgroundUnit") || item.styles?.includes("fill-black")}
          />
        ))}
      </svg>
      {gameEnded && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-white/90 text-black px-6 py-3 rounded shadow">
          <p className="font-semibold">Game finished</p>
          <p>Total units: {dataset.length}</p>
          <p>Incorrect guesses: {game.wrongGuesses}</p>
          <p>
            Score:{" "}
            <span className="font-bold">{Math.max(dataset.length - game.wrongGuesses, 0)}</span>
          </p>
        </div>
      )}
      <Navigation setDatasetName={setDatasetName} setShowVideo={setShowVideo} />
    </>
  );
}

export default App;
