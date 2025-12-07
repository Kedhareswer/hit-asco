import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import { Home } from './pages/Home';
import { VisualIndex } from './pages/VisualIndex';

function App() {
  return (
    <Router>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/projects" element={<VisualIndex />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </AnimatePresence>
    </Router>
  );
}

export default App;
