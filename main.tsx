import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import Premium from './collections/premium';
import TopRated from './collections/TopRated';
import Exclusive from './collections/Exclusive';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/collections/premium" element={<Premium />} />
        <Route path="/collections/top-rated" element={<TopRated />} />
        <Route path="/collections/exclusive" element={<Exclusive />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
