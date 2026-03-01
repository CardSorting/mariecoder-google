/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import NavigationProgress from './components/NavigationProgress';
import Landing from './pages/Landing';
import Home from './pages/Home';
import Builder from './pages/Builder';
import ProjectView from './pages/ProjectView';
import Settings from './pages/Settings';
import Docs from './pages/Docs';
import Features from './pages/Features';
import Templates from './pages/Templates';
import About from './pages/About';
import Blog from './pages/Blog';
import Careers from './pages/Careers';
import { AnimatePresence, motion } from 'motion/react';

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3, ease: 'easeOut' }}
    className="h-full"
  >
    {children}
  </motion.div>
);

function AppRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <div key={location.pathname} className="h-full">
        <Routes location={location}>
          {/* Public Route */}
          <Route path="/" element={<PageWrapper><Landing /></PageWrapper>} />
          <Route path="/features" element={<PageWrapper><Features /></PageWrapper>} />
          <Route path="/templates" element={<PageWrapper><Templates /></PageWrapper>} />
          <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
          <Route path="/blog" element={<PageWrapper><Blog /></PageWrapper>} />
          <Route path="/careers" element={<PageWrapper><Careers /></PageWrapper>} />
          <Route path="/docs" element={<PageWrapper><Docs /></PageWrapper>} />
          
          {/* App Routes (Wrapped in Layout) */}
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/builder" element={<PageWrapper><Builder /></PageWrapper>} />
            <Route path="/project/:id" element={<PageWrapper><ProjectView /></PageWrapper>} />
            <Route path="/settings" element={<PageWrapper><Settings /></PageWrapper>} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <NavigationProgress />
      <AppRoutes />
    </BrowserRouter>
  );
}
