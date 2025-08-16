
import ClipLoader from "react-spinners/ClipLoader";
import "./index.css"; // import the css file

const Loader = ({ overlay = false }) => {
  return (
    <div className={`loader-overlay ${overlay ? "with-overlay" : ""}`}>
      <ClipLoader size={60} color="#4fa94d" />
    </div>
  );
};

export default Loader;
