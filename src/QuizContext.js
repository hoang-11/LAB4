// src/QuizContext.js
import React, { createContext, useState } from 'react'; // [cite: 6]

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
    const [selectedAnswer, setSelectedAnswer] = useState(''); // [cite: 22]

    return (
        <QuizContext.Provider value={{ selectedAnswer, setSelectedAnswer }}>
            {children}
        </QuizContext.Provider>
    );
};