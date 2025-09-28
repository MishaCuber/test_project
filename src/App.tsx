import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.tsx';
import Header from './components/Header.tsx';
import PrivateRoute from './components/PrivateRouter.tsx';
import Home from './pages/Home.tsx';
import Login from './pages/Login.tsx';
import Register from './pages/Register.tsx';
import Dashboard from './pages/Dashboard.tsx';
import PetForm from './components/PetForm.tsx';
import { initializeApp } from './utils/initApp.ts';

// Инициализируем приложение
initializeApp();

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Header />
          <main style={{ flex: 1, paddingTop: 0 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route 
                path="/dashboard" 
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/add-pet" 
                element={
                  <PrivateRoute>
                    <PetForm />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/edit-pet/:id" 
                element={
                  <PrivateRoute>
                    <PetForm />
                  </PrivateRoute>
                } 
              />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;