import React from 'react';
import ReactDom from 'react-dom';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext';

ReactDom.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);