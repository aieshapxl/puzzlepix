import { useEffect, useState } from "react";
import { RefreshCw, Sparkles, ArrowDown } from "lucide-react";
import PuzzlePiece from "./PuzzlePiece";
import Result from "./Result";

const createPieces = (image) => {
  const pieces = Array.from({ length: 9 }, (_, index) => ({
    id: index,
    correctIndex: index,
    image,
  }));

  let shuffled;

  do {
    shuffled = [...pieces].sort(() => Math.random() - 0.5);
  } while (shuffled.every((piece, index) => piece.correctIndex === index));

  return shuffled;
};

const PuzzleBoard = ({ image }) => {
  const [pieces, setPieces] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (!image) return;

    setPieces(createPieces(image));
    setSelectedIndex(null);
    setCompleted(false);
  }, [image]);

  const correctPieces = pieces.filter(
    (piece, index) => piece.correctIndex === index,
  ).length;

  const swapPieces = (firstIndex, secondIndex) => {
    if (firstIndex === secondIndex) return;

    const updatedPieces = [...pieces];

    [updatedPieces[firstIndex], updatedPieces[secondIndex]] = [
      updatedPieces[secondIndex],
      updatedPieces[firstIndex],
    ];

    setPieces(updatedPieces);
    setSelectedIndex(null);

    if (updatedPieces.every((piece, index) => piece.correctIndex === index)) {
      setCompleted(true);
    }
  };

  const handleSelect = (index) => {
    if (selectedIndex === null) {
      setSelectedIndex(index);
      return;
    }

    if (selectedIndex === index) {
      setSelectedIndex(null);
      return;
    }

    swapPieces(selectedIndex, index);
  };

  const handleDragStart = (event, index) => {
    setDraggedIndex(index);
    event.dataTransfer.effectAllowed = "move";
  };

  const handleDrop = (event, index) => {
    event.preventDefault();

    if (draggedIndex !== null) {
      swapPieces(draggedIndex, index);
    }

    setDraggedIndex(null);
  };

  const handleReset = () => {
    setPieces(createPieces(image));
    setSelectedIndex(null);
    setCompleted(false);
  };

  if (!image) return null;

  if (completed) {
    return <Result image={image} onPlayAgain={handleReset} />;
  }

  return (
    <section className="flex min-h-[calc(100svh-150px)] w-full items-center px-6 py-8 sm:px-10 lg:px-16">
      <div className="mx-auto grid w-full max-w-[1450px] items-center gap-12 lg:grid-cols-[220px_minmax(0,650px)_220px] lg:justify-between lg:gap-8">
        <div className="flex flex-col items-start">
          <span className="mb-7 flex items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-[#963f4b]">
            <Sparkles size={13} strokeWidth={1.4} />
            puzzlepix · 001
          </span>

          <h1 className="font-serif text-6xl italic leading-[0.9] tracking-[-2px] text-[#354b40] xl:text-7xl">
            piece
            <span className="block text-[#963f4b]">by piece.</span>
          </h1>

          <div className="my-7 h-px w-12 bg-[#963f4b]/50" />

          <p className="max-w-[180px] text-[11px] leading-6 text-[#78675e]">
            your photograph is waiting to come together. find where each little
            piece belongs.
          </p>

          <span className="mt-12 font-serif text-base italic text-[#927d70]">
            a little christmas magic.
          </span>
        </div>

        <div className="relative mx-auto w-full max-w-[450px]">
          <div className="absolute -right-5 -top-7 z-10 flex size-[68px] rotate-12 items-center justify-center rounded-full border border-[#d8c8bc] bg-[#f4eee7]">
            <span className="font-serif text-sm italic text-[#963f4b]">
              play!
            </span>
          </div>

          <div className="grid aspect-square w-full grid-cols-3 gap-[3px]">
            {pieces.map((piece, index) => (
              <PuzzlePiece
                key={piece.id}
                piece={piece}
                index={index}
                selected={selectedIndex === index}
                onSelect={handleSelect}
                onDragStart={handleDragStart}
                onDragOver={(event) => event.preventDefault()}
                onDrop={handleDrop}
              />
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="font-serif text-sm italic text-[#927d70]">
              puzzlepix studio
            </span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#927d70]">
              3 × 3 · christmas edition
            </span>
          </div>
        </div>

        <div className="flex flex-col items-start lg:pl-5">
          <span className="font-serif text-6xl italic leading-none text-[#354b40]">
            {String(correctPieces).padStart(2, "0")}
            <span className="text-2xl text-[#b9a9a0]">/09</span>
          </span>

          <p className="mt-3 text-[9px] uppercase tracking-[0.25em] text-[#927d70]">
            pieces in place
          </p>

          <div className="mt-6 flex w-full max-w-[180px] gap-1">
            {pieces.map((piece, index) => (
              <span
                key={piece.id}
                className={`h-[3px] flex-1 transition-colors duration-300 ${
                  piece.correctIndex === index ? "bg-[#963f4b]" : "bg-[#d8c8bc]"
                }`}
              />
            ))}
          </div>

          <p className="mt-10 max-w-[175px] text-[11px] leading-6 text-[#78675e]">
            click any two pieces to swap their positions. you can also drag them
            into place.
          </p>

          <button
            onClick={handleReset}
            className="group mt-8 flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-[#963f4b] transition hover:text-[#354b40]"
          >
            <RefreshCw
              size={14}
              strokeWidth={1.5}
              className="transition-transform duration-500 group-hover:-rotate-180"
            />
            start over
          </button>

          <div className="mt-14 flex items-center gap-3 text-[#a18e82]">
            <ArrowDown size={14} strokeWidth={1.2} />
            <span className="font-serif text-sm italic">
              one piece at a time.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PuzzleBoard;
