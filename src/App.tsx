import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppData } from './hooks/useAppData';
import HomePage from './pages/HomePage';
import TaskDetailPage from './pages/TaskDetailPage';
import ArchivePage from './pages/ArchivePage';
import Navigation from './components/Navigation';

function App() {
  const appData = useAppData();

  return (
    <Router>
      <div className="min-h-screen bg-dark-bg">
        <Navigation />
        <main className="container mx-auto px-4 py-4 sm:py-8 max-w-4xl">
          <AnimatePresence mode="wait">
            <Routes>
              <Route 
                path="/" 
                element={
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <HomePage {...appData} />
                  </motion.div>
                } 
              />
              <Route 
                path="/task/:taskId" 
                element={
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <TaskDetailPage {...appData} />
                  </motion.div>
                } 
              />
              <Route 
                path="/archive" 
                element={
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ArchivePage {...appData} />
                  </motion.div>
                } 
              />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </Router>
  );
}

export default App;
