
import "./App.css";
import { Routes, Route, Link } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import SpaceBookingPage from "./pages/SpaceBookingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import ReadingListPage from "./pages/ReadingListPage";
import BookDetail from "./pages/BookDetail";
import Navbar from "./components/Navbar";
import { ReadingListProvider } from "./context/ReadingListContext";

function App() {
  return (
    <ReadingListProvider>
      <>
        <Navbar />

        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/" element={<HomePage />} />

          <Route
            path="/books/:id"
            element={<BookDetail />}
          />
          
          <Route
            path="/reading-list"
            element={<ReadingListPage />}
          />

          <Route
            path="/space-booking"
            element={
              <ProtectedRoute>
                <SpaceBookingPage />
              </ProtectedRoute>
                      }
          />
          <Route
            path="*"
            element={
              <main className="detail-state">
                <h1>404 - Page not found</h1>
                <Link to="/">Return home</Link>
              </main>
            }
          />
        </Routes>

        <footer className="site-footer">
          <p>
            &copy; {2026} Copyright. Smart Library.
            All rights reserved.
          </p>
        </footer>
      </>
    </ReadingListProvider>
  );
}

export default App;
