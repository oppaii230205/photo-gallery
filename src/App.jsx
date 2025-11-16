import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import PhotoGrid from "./components/PhotoGrid";
import PhotoDetail from "./components/PhotoDetail";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/photos" replace />} />
        <Route path="/photos" element={<PhotoGrid />} />
        <Route path="/photos/:id" element={<PhotoDetail />} />
        <Route path="*" element={<Navigate to="/photos" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
