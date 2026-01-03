import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartArrowDown } from "@fortawesome/free-solid-svg-icons";

const Navbar = ({ cartCount, setIsOpen }) => {
  return (
    <div id="navbar">
      <h1>
        DARK <span id="navbar-gradient-text">KART</span>
      </h1>
      <button onClick={() => setIsOpen(true)}>
        Cart <FontAwesomeIcon icon={faCartArrowDown} /> {cartCount}
      </button>
    </div>
  );
};

export default Navbar;
