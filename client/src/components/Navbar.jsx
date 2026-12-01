
import { Link } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

function Navbar() {
  const { readingList } = useReadingList();

  return (
    <header className="site-header">
      <Link to="/" className="brand">
        <span className="brand-icon"></span>

        <span>
          Smart
          <span className="brand-highlight">Library</span>
        </span>
      </Link>

      <nav className="navbar-links">
        <Link to="/">Home</Link>

        <Link to="/reading-list" className="reading-list-link">
          Reading List
          <span className="reading-list-count">
            {readingList.length}
          </span>
        </Link>

        <Link to="/login">Login</Link>
      </nav>
    </header>
  );
}

export default Navbar;
