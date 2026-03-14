import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import StudentPage from "./pages/StudentPage";
import BookPage from "./pages/BookPage";
import LibraryPage from "./pages/LibraryPage";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/library" replace />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/students" element={<StudentPage />} />
          <Route path="/books" element={<BookPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}