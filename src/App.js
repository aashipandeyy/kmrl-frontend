import React, { useState } from 'react';
import './theme-government.css';
import LoginPage from './pages/LoginPage';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import Hero from './components/Hero';
import Challenges from './components/Challenges';
import Solution from './components/Solution';
import Impact from './components/Impact';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('home');
  const handleLoginClick = () => { setCurrentPage('login'); };
  const handleGoHome = () => { setCurrentPage('home'); };
  const handleLoginSuccess = (loggedInUser) => { setUser(loggedInUser); setCurrentPage('dashboard'); };
  const handleLogout = () => { setUser(null); setCurrentPage('home'); };
  
  const renderHomePage = () => (
    <>
      <Header onLoginClick={handleLoginClick} />
      <main>
        <Hero />
        <Challenges />
        <Solution />
        <Impact />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'login':
        return <LoginPage onLoginSuccess={handleLoginSuccess} onGoHome={handleGoHome} />;
      case 'dashboard':
        return user ? <Dashboard user={user} onLogout={handleLogout} /> : <LoginPage onLoginSuccess={handleLoginSuccess} onGoHome={handleGoHome} />;
      default:
        return renderHomePage();
    }
  };

  return <div className="App">{renderCurrentPage()}</div>;
}
export default App;