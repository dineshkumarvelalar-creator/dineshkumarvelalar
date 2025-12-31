import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav>
      <Link to="/">
        <li>home</li>
      </Link>
      <Link>
        <li>about</li>
      </Link>
      <Link to="/clas-comp">
        <li>learning react</li>
      </Link>
      <ol>
        <div>
          Hooks
          <Link to="/use-state">
            <li>usestate</li>
          </Link>
          <Link to="/use-effect">
            <li>useecfect</li>
          </Link>
          <Link to="/use-effect-api">
            <li>useecfectWithAPI</li>
          </Link>
          <Link to="/use-ref">
            <li>usereff</li>
          </Link>
        </div>
      </ol>
      <Link to="/contact">
        <li>contact</li>
      </Link>
      <Link to="/login">
        <li>login</li>
      </Link>
    </nav>
  );
};
export default Navbar;
