import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import NewApplication from './pages/NewApplication';
import Analysis from './pages/Analysis';
import Appraisal from './pages/Appraisal';
import './index.css';

import { AnimatePresence, motion } from 'framer-motion';

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.2 }}
  >
    {children}
  </motion.div>
);

const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Topbar />
        <main style={{ flex: 1, overflowY: 'auto' }}>
          <AnimatePresence mode="wait">
            {children}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<PageWrapper><Dashboard /></PageWrapper>} />
          <Route path="/new-application" element={<PageWrapper><NewApplication /></PageWrapper>} />
          <Route path="/analysis" element={<PageWrapper><Analysis /></PageWrapper>} />
          <Route path="/appraisal" element={<PageWrapper><Appraisal /></PageWrapper>} />
          <Route path="/reports" element={
            <PageWrapper>
              <div className="page-container">
                <h1>Reports</h1>
                <p>Reports and portfolio analytics will be available here.</p>
              </div>
            </PageWrapper>
          } />
          <Route path="/admin" element={
            <PageWrapper>
              <div className="page-container">
                <h1>Admin Settings</h1>
                <p>Configure model weights and user access controls.</p>
              </div>
            </PageWrapper>
          } />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
