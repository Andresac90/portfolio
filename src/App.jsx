// src/App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useParams, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ProjectPage from './pages/ProjectPage';
import { projectsData } from './data/projects';
import './App.css';

function AppContent() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isProjectPage = location.pathname.includes('/project/');

  useEffect(() => {
    const handleScroll = () => {
      if (!isProjectPage) {
        setScrolled(window.scrollY > 50);
      } else {
        setScrolled(true);
      }
    };
    
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isProjectPage]);

  // On navigation: jump to the section named in the URL hash (e.g. "#projects"),
  // otherwise start at the top of the page.
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const frame = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      });
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash, location.key]);

  return (
    <div className="app">
      <Navbar
        scrolled={scrolled}
        currentView={{ type: isProjectPage ? 'project' : 'home' }}
      />
      <Routes>
        <Route path="/portfolio/" element={<HomePage />} />
        <Route path="/portfolio/project/:projectId" element={<ProjectPageWrapper />} />
        {/* Unknown URLs (typos, old links) go home instead of rendering a blank page */}
        <Route path="*" element={<Navigate to="/portfolio/" replace />} />
      </Routes>
    </div>
  );
}

function ProjectPageWrapper() {
  const { projectId } = useParams();

  // Convert projectId from string to number for comparison
  const project = projectsData.find(p => p.id === Number(projectId));

  // Redirect declaratively: calling navigate() during render is unsafe in React.
  if (!project) {
    return <Navigate to="/portfolio/" replace />;
  }

  return <ProjectPage project={project} />;
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;