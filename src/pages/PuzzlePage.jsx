import { useLocation, Navigate } from "react-router";
import PuzzleBoard from "../components/PuzzleBoard";

const PuzzlePage = () => {
  const { state } = useLocation();
  const image = state?.image;

  if (!image) {
    return <Navigate to="/camera" replace />;
  }

  return <PuzzleBoard image={image} />;
};

export default PuzzlePage;
