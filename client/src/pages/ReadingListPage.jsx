
import { Link } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

function ReadingListPage() {
  const { readingList, removeBook, clearList } = useReadingList();

  function handleClearList() {
    const confirmed = window.confirm(
      "Are you sure you want to clear your entire reading list?"
    );

    if (confirmed) {
      clearList();
    }
  }

  return (
    <main className="catalogue-page">
      <section className="catalogue-heading">
        <div>
          <h1>My Reading List</h1>
          <p>
            Books you've saved for your reading journey.
          </p>
        </div>

        {readingList.length > 0 && (
          <button
            type="button"
            className="reading-list-clear-button"
            onClick={handleClearList}
          >
            Clear List
          </button>
        )}
      </section>

      {readingList.length === 0 ? (
        <section className="empty-state">
          <h2>Your reading list is empty</h2>
          <p>
            Browse the catalogue and add books you'd like to read.
          </p>

          <Link to="/" className="details-link">
            Browse Books →
          </Link>
        </section>
      ) : (
        <section className="reading-list-items">
          <p className="reading-list-summary">
            You have {readingList.length}{" "}
            {readingList.length === 1 ? "book" : "books"} saved.
          </p>

          <div className="reading-list-grid">
            {readingList.map((book) => (
              <article className="book-card" key={book.id}>
                <div className="book-cover">
                  <span className="book-cover-icon">📖</span>
                  <span className="book-cover-title">
                    {book.title}
                  </span>
                </div>

                <div className="book-card-content">
                  <h3>{book.title}</h3>

                  <p className="book-author">
                    By {book.author}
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
                    onClick={() => removeBook(book.id)}
                  >
                    Remove from Reading List
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default ReadingListPage;
