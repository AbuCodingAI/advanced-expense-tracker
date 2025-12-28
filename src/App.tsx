import React from 'react';
import './App.css';

interface AppProps {}

const App: React.FC<AppProps> = () => {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Advanced Expense Tracker</h1>
        <p>Track expenses with categories, budgets, and analytics</p>
      </header>
      <main>
        <section className="features">
          <h2>Features</h2>
          <ul>
            <li>Add expenses</li>
            <li>Categories</li>
            <li>Budget tracking</li>
            <li>Charts</li>
          </ul>
        </section>
      </main>
    </div>
  );
};

export default App;