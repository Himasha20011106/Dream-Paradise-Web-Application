import React from 'react';
import { Link } from 'react-router-dom';
import './AdminDashboard.css';

function AdminDashboard() {
  return (
    <main className="account-page admin-page">
      <header className="account-page-header">
        <Link className="account-brand" to="/">DreamParadise</Link>
        <span className="account-role">ADMIN WORKSPACE</span>
      </header>
      <section className="account-welcome">
        <p className="account-eyebrow">DREAMPARADISE · ADMIN</p>
        <h1>Your event workspace.</h1>
        <p>Welcome to DreamParadise administration. Your venue, event enquiries, and guest experience start here.</p>
        <Link className="account-primary-link" to="/">View the website <span aria-hidden="true">→</span></Link>
      </section>
      <footer className="account-page-footer">
        <span>DreamParadise · Administration</span>
        <Link to="/">Return to the website</Link>
      </footer>
    </main>
  );
}

export default AdminDashboard;
