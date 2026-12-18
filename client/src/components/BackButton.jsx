
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      className="back-button"
      onClick={() => navigate(-1)}
      aria-label="Go back"
      title="Go back"
    >
      <FaArrowLeft />
    </button>
  );
}

export default BackButton;
