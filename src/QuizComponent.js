// src/QuizComponent.js
import React, { useState, useEffect, useContext } from 'react';
import { quizData } from './quizData';
import { QuizContext } from './QuizContext';

export const QuizComponent = () => {
    // --- Quản lý State ---
    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [quizFinished, setQuizFinished] = useState(false);
    // Lấy selectedAnswer từ Context
    const { selectedAnswer, setSelectedAnswer } = useContext(QuizContext);

    // --- 1. useEffect: Tải dữ liệu ban đầu từ localStorage hoặc quizData ---
    useEffect(() => {
        const savedQuestions = localStorage.getItem('quiz_questions');
        if (savedQuestions) {
            try {
                setQuestions(JSON.parse(savedQuestions));
            } catch (e) {
                console.error("Lỗi parse JSON câu hỏi từ localStorage:", e);
                setQuestions(quizData);
            }
        } else {
            setQuestions(quizData);
        }
    }, []);

    // --- 2. useEffect: Đồng bộ danh sách câu hỏi vào localStorage mỗi khi thay đổi ---
    useEffect(() => {
        if (questions.length > 0) {
            localStorage.setItem('quiz_questions', JSON.stringify(questions));
        }
    }, [questions]);

    // --- 3. useEffect: Theo dõi và hiển thị log thông tin câu hỏi hiện tại ---
    useEffect(() => {
        if (questions.length > 0 && currentIndex < questions.length) {
            console.log("Đã cập nhật hiển thị câu hỏi: " + questions[currentIndex].question);
        }
    }, [currentIndex, questions]);

    // --- Hàm xử lý khi bấm nút "Next" ---
    const handleNext = () => {
        if (!selectedAnswer) {
            alert("Vui lòng chọn một đáp án trước khi tiếp tục!");
            return;
        }

        // So sánh câu trả lời
        if (selectedAnswer === questions[currentIndex].correctAnswer) {
            setScore(prevScore => prevScore + 1);
        }

        // Chuyển câu hỏi
        if (currentIndex + 1 < questions.length) {
            setCurrentIndex(prevIndex => prevIndex + 1);
            setSelectedAnswer(''); // Reset câu trả lời đã chọn cho câu tiếp theo
        } else {
            setQuizFinished(true);
        }
    };

    // --- Hàm làm lại Quiz ---
    const handleRestart = () => {
        setCurrentIndex(0);
        setScore(0);
        setQuizFinished(false);
        setSelectedAnswer('');
    };

    return (
        <div style={{
            width: '100%',
            maxWidth: '750px',
            margin: '20px auto',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
            padding: '30px',
            borderTop: '5px solid #f37021'
        }}>
            {/* Content Area */}
            {questions.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                    <p style={{ fontSize: '18px', color: '#7f8c8d' }}>Hiện tại chưa có câu hỏi nào trong bộ đề.</p>
                </div>
            ) : quizFinished ? (
                // MÀN HÌNH HOÀN THÀNH QUIZ
                <div style={{ textAlign: 'center', padding: '30px 10px' }}>
                    <h1 style={{ color: '#d32f2f', fontSize: '42px', fontWeight: '800', marginBottom: '10px', textTransform: 'uppercase' }}>Quiz Completed!</h1>
                    <p style={{ fontSize: '24px', fontWeight: '500', color: '#2c3e50', marginBottom: '30px' }}>
                        Your score: <span style={{ color: '#d32f2f', fontWeight: '700', fontSize: '32px' }}>{score}</span> / {questions.length}
                    </p>
                    
                    {/* Thanh tiến trình / tỉ lệ đúng */}
                    <div style={{
                        width: '100%',
                        height: '10px',
                        backgroundColor: '#e2e8f0',
                        borderRadius: '5px',
                        overflow: 'hidden',
                        marginBottom: '35px',
                        maxWidth: '400px',
                        margin: '0 auto 35px'
                    }}>
                        <div style={{
                            width: `${(score / questions.length) * 100}%`,
                            height: '100%',
                            backgroundColor: '#28a745',
                            borderRadius: '5px',
                            transition: 'width 0.5s ease-in-out'
                        }}></div>
                    </div>

                    <button
                        onClick={handleRestart}
                        style={{
                            backgroundColor: '#f37021',
                            color: 'white',
                            border: 'none',
                            padding: '12px 30px',
                            fontSize: '16px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontWeight: '600',
                            boxShadow: '0 4px 10px rgba(243, 112, 33, 0.2)'
                        }}
                    >
                        🔄 Làm lại từ đầu
                    </button>
                </div>
            ) : (
                // MÀN HÌNH LÀM BÀI QUIZ
                <div>
                    <h1 style={{ color: '#d32f2f', fontSize: '36px', fontWeight: '800', margin: '0 0 10px 0' }}>Question {currentIndex + 1}</h1>
                    <p style={{ fontSize: '20px', fontWeight: '500', lineHeight: '1.6', marginBottom: '20px', color: '#2c3e50' }}>
                        {questions[currentIndex].question}
                    </p>

                    {/* List Options */}
                    <div style={{
                        border: '1px solid #ced4da',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        marginBottom: '20px',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
                    }}>
                        {questions[currentIndex].answers.map((answer, index) => {
                            const isChecked = selectedAnswer === answer;
                            return (
                                <label
                                    key={index}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        padding: '16px 20px',
                                        borderBottom: index !== questions[currentIndex].answers.length - 1 ? '1px solid #ced4da' : 'none',
                                        cursor: 'pointer',
                                        fontSize: '16px',
                                        fontWeight: isChecked ? '600' : '400',
                                        backgroundColor: isChecked ? '#fff5f5' : '#ffffff',
                                        color: isChecked ? '#d32f2f' : '#2c3e50',
                                        transition: 'background-color 0.2s ease, color 0.2s ease'
                                    }}
                                >
                                    <input
                                        type="radio"
                                        name="quiz-options"
                                        value={answer}
                                        checked={isChecked}
                                        onChange={(e) => setSelectedAnswer(e.target.value)}
                                        style={{
                                            marginRight: '15px',
                                            width: '18px',
                                            height: '18px',
                                            accentColor: '#d32f2f',
                                            cursor: 'pointer'
                                        }}
                                    />
                                    {answer}
                                </label>
                            );
                        })}
                    </div>

                    {/* Trạng thái đúng sai tức thì */}
                    {selectedAnswer && (
                        <div style={{
                            margin: '15px 0',
                            padding: '12px 18px',
                            borderRadius: '6px',
                            fontWeight: '600',
                            fontSize: '15px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            backgroundColor: selectedAnswer === questions[currentIndex].correctAnswer ? '#d4edda' : '#f8d7da',
                            color: selectedAnswer === questions[currentIndex].correctAnswer ? '#155724' : '#721c24',
                            border: `1px solid ${selectedAnswer === questions[currentIndex].correctAnswer ? '#c3e6cb' : '#f5c6cb'}`,
                            transition: 'all 0.3s'
                        }}>
                            <span>{selectedAnswer === questions[currentIndex].correctAnswer ? "✅ Bạn trả lời đúng rồi!" : "❌ Sai rồi! Cố gắng câu tiếp theo nhé."}</span>
                        </div>
                    )}

                    {/* Nút bấm chuyển câu hỏi */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '25px' }}>
                        <span style={{ fontSize: '14px', color: '#7f8c8d', fontWeight: '500' }}>
                            Tiến độ: {currentIndex + 1} / {questions.length} câu hỏi
                        </span>
                        <button
                            onClick={handleNext}
                            style={{
                                backgroundColor: '#d32f2f',
                                color: 'white',
                                border: 'none',
                                padding: '12px 35px',
                                fontSize: '16px',
                                fontWeight: '600',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                boxShadow: '0 4px 10px rgba(211, 47, 47, 0.2)'
                            }}
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};