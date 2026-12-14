import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import HomePage from './components/HomePage';
import AboutPage from './pages/AboutPage';
import LoginPage from './components/login';
import LoggedHomePage from './components/LoggedHomePage';
import AdminDashboard from './components/AdminDashboard';
import SignupPage from './components/signup';
import EnquiryForm from './pages/EnquiryForm';
import WeddingEnquiryForm from './pages/WeddingEnquiryForm';

function LoginRoute() {
  const navigate = useNavigate();
  return <LoginPage show handleClose={() => navigate('/')} />;
}

function SignupRoute() {
  const navigate = useNavigate();
  return <SignupPage show handleClose={() => navigate('/')} />;
}

function EnquiryRoute() {
  const navigate = useNavigate();
  return <EnquiryForm show handleClose={() => navigate('/')} />;
}

function WeddingEnquiryRoute() {
  const navigate = useNavigate();
  return <WeddingEnquiryForm show handleClose={() => navigate('/')} />;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<LoginRoute />} />
        <Route path="/signup" element={<SignupRoute />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/home" element={<LoggedHomePage />} />
        <Route path="/enquiry" element={<EnquiryRoute />} />
        <Route path="/wedding-enquiry" element={<WeddingEnquiryRoute />} />
      </Routes>
    </Router>
  );
}

export default App;
