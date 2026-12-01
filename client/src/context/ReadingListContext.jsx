
import {
  createContext,
  useContext,
  useEffect,
  useReducer,
} from "react";

const ReadingListContext = createContext(null);

const STORAGE_KEY = "library-reading-list";

// Restore the reading list from localStorage
function getInitialState() {
  try {
    const savedList = localStorage.getItem(STORAGE_KEY);

    if (savedList) {
      const parsedList = JSON.parse(savedList);

      return Array.isArray(parsedList) ? parsedList : [];
    }
  } catch (error) {
    console.error("Failed to load reading list:", error);
  }

  return [];
}

// Reducer handles reading-list actions
function readingListReducer(state, action) {
  switch (action.type) {
    case "ADD_BOOK": {
      const book = action.payload;

      // Prevent duplicate books
      const alreadyExists = state.some(
        (item) => item.id === book.id
      );

      if (alreadyExists) {
        return state;
      }

      return [...state, book];
    }

    case "REMOVE_BOOK":
      return state.filter(
        (book) => book.id !== action.payload
      );

    case "CLEAR_LIST":
      return [];

    default:
      return state;
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    undefined,
    getInitialState
  );

  // Persist changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(readingList)
      );
    } catch (error) {
      console.error("Failed to save reading list:", error);
    }
  }, [readingList]);

  // Convenient actions for components
  function addBook(book) {
    dispatch({
      type: "ADD_BOOK",
      payload: book,
    });
  }

  function removeBook(bookId) {
    dispatch({
      type: "REMOVE_BOOK",
      payload: bookId,
    });
  }

  function clearList() {
    dispatch({
      type: "CLEAR_LIST",
    });
  }

  return (
    <ReadingListContext.Provider
      value={{
        readingList,
        dispatch,
        addBook,
        removeBook,
        clearList,
      }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

// Custom hook to access the reading list
export function useReadingList() {
  const context = useContext(ReadingListContext);

  if (!context) {
    throw new Error(
      "useReadingList must be used inside ReadingListProvider"
    );
  }

  return context;
}
