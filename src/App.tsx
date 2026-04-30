import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="*" element={<HomePage />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  );
}

export default App;
