// src/App.js
import React from 'react';
import './App.css';
import { QuizProvider } from './QuizContext';
import { QuizComponent } from './QuizComponent';

function App() {
  return (
    <QuizProvider>
      <QuizComponent />
    </QuizProvider>
  );
}

export default App;