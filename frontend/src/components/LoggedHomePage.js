import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

function LoggedHomePage() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  if (!user) {
    return <main className="account-page-loading">Preparing your account...</main>;
  }

  return (
    <main className="account-page">
      <header className="account-page-header">
        <Link className="account-brand" to="/">DreamParadise</Link>
        <span className="account-role">YOUR ACCOUNT</span>
      </header>
      <section className="account-welcome">
        <p className="account-eyebrow">WELCOME TO DREAMPARADISE</p>
        <h1>Lovely to have you here, {user.name}.</h1>
        <p>Your next celebration starts with a little inspiration. Explore our spaces and find the perfect setting for your special day.</p>
        <Link className="account-primary-link" to="/">Explore the venue <span aria-hidden="true">→</span></Link>
      </section>
      <footer className="account-page-footer">
        <span>DreamParadise · Make room for a little more celebration.</span>
        <button type="button" onClick={() => {
          localStorage.removeItem('user');
          navigate('/');
        }}>Sign out</button>
      </footer>
    </main>
  );
}

export default LoggedHomePage;
