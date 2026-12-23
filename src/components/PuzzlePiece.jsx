const PuzzlePiece = ({
  piece,
  index,
  selected,
  onSelect,
  onDragStart,
  onDragOver,
  onDrop,
}) => {
  const row = Math.floor(piece.correctIndex / 3);
  const column = piece.correctIndex % 3;

  return (
    <button
      draggable
      onClick={() => onSelect(index)}
      onDragStart={(event) => onDragStart(event, index)}
      onDragOver={onDragOver}
      onDrop={(event) => onDrop(event, index)}
      aria-label={`puzzle piece ${index + 1}`}
      className={`relative aspect-square overflow-hidden bg-no-repeat transition-all duration-200 ${
        selected
          ? "z-10 scale-[0.97] outline outline-[3px] outline-[#963f4b] outline-offset-[-3px]"
          : "outline outline-[1px] outline-[#f4eee7]/70 outline-offset-[-1px] hover:z-10 hover:outline-[2px] hover:outline-[#963f4b]/80"
      }`}
      style={{
        backgroundImage: `url(${piece.image})`,
        backgroundSize: "300% 300%",
        backgroundPosition: `${column * 50}% ${row * 50}%`,
        backgroundRepeat: "no-repeat",
        cursor: "grab",
      }}
    >
      {selected && (
        <span className="pointer-events-none absolute inset-0 bg-[#963f4b]/15" />
      )}
    </button>
  );
};

export default PuzzlePiece;
