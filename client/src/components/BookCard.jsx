
import { Link } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

function BookCard({ book, genreName }) {
  const { readingList, addBook, removeBook } = useReadingList();

  const isInReadingList = readingList.some(
    (item) => item.id === book.id
  );

  function handleReadingListClick() {
    if (isInReadingList) {
      removeBook(book.id);
    } else {
      addBook(book);
    }
  }

  return (
    <article className="book-card">
      <div className="book-cover">
        <span className="book-cover-icon">📖</span>
        <span className="book-cover-title">{book.title}</span>
      </div>

      <div className="book-card-content">
        <span className="genre-label">
          {genreName || "Uncategorized"}
        </span>

        <h3>{book.title}</h3>

        <p className="book-author">By {book.author}</p>

        <p className="book-copies">
          {book.availableCopies} copies available
        </p>

        <Link
          to={`/books/${book.id}`}
          className="details-link"
        >
          View details →
        </Link>

        <button
          type="button"
          className="reading-list-button"
          onClick={handleReadingListClick}
        >
          {isInReadingList
            ? "Remove from Reading List"
            : "Add to Reading List"}
        </button>
      </div>
    </article>
  );
}

export default BookCard;
