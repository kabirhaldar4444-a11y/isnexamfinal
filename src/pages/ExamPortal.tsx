import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Clock, AlertTriangle, CheckCircle, ChevronLeft, ChevronRight, Flag } from 'lucide-react';
import { db, auth } from '../firebase';
import { collection, query, where, getDocs, doc, addDoc } from 'firebase/firestore';
import './ExamPortal.css';

type ExamState = 'INSTRUCTIONS' | 'EXAM' | 'SUBMITTING';

const ExamPortal = () => {
  const navigate = useNavigate();
  const [examState, setExamState] = useState<ExamState>('INSTRUCTIONS');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [timeLeft, setTimeLeft] = useState(7200); // 120 minutes
  const [submittingStep, setSubmittingStep] = useState(0);
  const [examId, setExamId] = useState<string | null>(null);
  const [examData, setExamData] = useState<any>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const examName = location.state?.examName || 'Agile Certified Practitioner (ACP)';

  useEffect(() => {
    const fetchExam = async () => {
      try {
        const q = query(collection(db, 'exams'), where('title', '==', examName));
        const snap = await getDocs(q);
        if (!snap.empty) {
          const docRef = snap.docs[0];
          setExamId(docRef.id);
          setExamData(docRef.data());
          setTimeLeft((docRef.data().durationMinutes || 120) * 60);

          const qQ = query(collection(db, 'exams', docRef.id, 'questions'));
          const qSnap = await getDocs(qQ);
          const qs: any[] = [];
          qSnap.forEach(d => qs.push({ id: d.id, ...d.data() }));
          
          // Sort questions by order if available
          qs.sort((a, b) => (a.order || 0) - (b.order || 0));
          setQuestions(qs);
        }
      } catch (err) {
        console.error("Error fetching exam", err);
      }
      setLoading(false);
    };
    fetchExam();
  }, [examName]);

  const currentQuestion = questions[currentQuestionIdx] || null;

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (examState === 'EXAM' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [examState, timeLeft]);

  useEffect(() => {
    if (examState === 'SUBMITTING') {
      const steps = [
        "Encrypting connection...",
        "Answer Sheet Uploaded to Secure Server",
        "Grading Engine Engaged",
        "Saving Results",
        "Pending Admin Review"
      ];
      
      let stepIdx = 0;
      const interval = setInterval(async () => {
        stepIdx++;
        setSubmittingStep(stepIdx);
        
        if (stepIdx >= steps.length) {
          clearInterval(interval);
          // Actual submission logic
          if (auth.currentUser && examId && examData) {
            let correctCount = 0;
            let totalMarks = 0;
            let earnedMarks = 0;
            
            questions.forEach(q => {
              const mark = q.marks || 5;
              totalMarks += mark;
              
              const userAnswerIdx = answers[q.id];
              if (userAnswerIdx !== undefined) {
                const answerLetter = String.fromCharCode(65 + userAnswerIdx); // A, B, C, D
                const answerText = q.options[userAnswerIdx];
                
                // Check if correct answer matches letter or text
                if (
                  q.correctAnswer?.toString().trim().toUpperCase() === answerLetter || 
                  q.correctAnswer?.toString().trim().toLowerCase() === answerText?.toLowerCase()
                ) {
                  correctCount++;
                  earnedMarks += mark;
                }
              }
            });
            
            const scorePercentage = totalMarks > 0 ? Math.round((earnedMarks / totalMarks) * 100) : 0;
            
            await addDoc(collection(db, 'results'), {
              userId: auth.currentUser.uid,
              examId: examId,
              examName: examName,
              score: earnedMarks,
              totalQuestions: questions.length,
              correctAnswers: correctCount,
              earnedMarks,
              totalMarks,
              isPublished: false,
              submittedAt: new Date().toISOString()
            });
          }

          alert('Exam submitted successfully! Results are pending admin publication.');
          navigate('/dashboard');
        }
      }, 1000);
      
      return () => clearInterval(interval);
    }
  }, [examState, navigate]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleStart = () => setExamState('EXAM');
  
  const handleAnswer = (optIdx: number) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: optIdx }));
  };

  const toggleFlag = () => {
    setFlagged(prev => ({ ...prev, [currentQuestion.id]: !prev[currentQuestion.id] }));
  };

  const nextQuestion = () => {
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIdx > 0) {
      setCurrentQuestionIdx(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    if (window.confirm("Are you sure you want to submit your exam? You cannot change your answers after submission.")) {
      setExamState('SUBMITTING');
    }
  };

  if (loading) {
    return <div className="exam-container fade-in" style={{padding: '2rem'}}>Loading exam securely...</div>;
  }

  if (!examData || questions.length === 0) {
    return <div className="exam-container fade-in" style={{padding: '2rem'}}>Error loading exam. Contact Administrator.</div>;
  }

  if (examState === 'INSTRUCTIONS') {
    return (
      <div className="exam-container instructions fade-in">
        <div className="card instructions-card">
          <div className="instructions-header">
            <AlertTriangle size={32} color="var(--warning)" />
            <h2>Pre-Examination Briefing</h2>
          </div>
          
          <div className="instructions-content">
            <h3>{examName}</h3>
            <p>Please read the following instructions carefully before starting your examination:</p>
            <ul>
              <li>The duration of this examination is <strong>{examData.durationMinutes || 120} minutes</strong>.</li>
              <li>There are a total of <strong>{questions.length} multiple-choice questions</strong>.</li>
              <li>You can flag questions for review and return to them later.</li>
              <li>Do not refresh the page or navigate away, as this will result in automatic termination of the exam.</li>
              <li>Ensure you have a stable internet connection before clicking 'Start Exam'.</li>
            </ul>
            
            <div className="agreement-box">
              <label className="checkbox-container">
                <input type="checkbox" required />
                <span className="checkmark"></span>
                I confirm that I have read the instructions and agree to the ISN Examination Policy.
              </label>
            </div>
          </div>
          
          <div className="instructions-footer">
            <button className="btn btn-primary" onClick={handleStart}>
              Start Examination
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (examState === 'SUBMITTING') {
    const steps = [
      "Encrypting connection...",
      "Answer Sheet Uploaded to Secure Server",
      "Grading Engine Engaged",
      "Saving Results",
      "Pending Admin Review"
    ];

    return (
      <div className="exam-container submitting fade-in">
        <div className="card submitting-card">
          <div className="processing-loader">
            <div className="spinner-large"></div>
          </div>
          <h2>Processing Results</h2>
          <p className="submitting-subtitle">Please do not close this window</p>
          
          <div className="processing-steps">
            {steps.map((step, idx) => (
              <div key={idx} className={`processing-step ${idx <= submittingStep ? 'active' : ''} ${idx < submittingStep ? 'completed' : ''}`}>
                <div className="step-icon">
                  {idx < submittingStep ? <CheckCircle size={20} /> : <div className="step-dot"></div>}
                </div>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="exam-container active-exam fade-in">
      <div className="exam-header glass-panel">
        <div className="exam-title">
          <h3>{examName}</h3>
          <span className="question-counter">Question {currentQuestionIdx + 1} of {questions.length}</span>
        </div>
        <div className="exam-timer">
          <Clock size={20} className={timeLeft < 300 ? 'text-danger pulse' : ''} />
          <span className={`timer-text ${timeLeft < 300 ? 'text-danger' : ''}`}>{formatTime(timeLeft)}</span>
        </div>
      </div>

      <div className="exam-body">
        <div className="question-area card">
          <div className="question-text">
            <h4>{currentQuestionIdx + 1}. {currentQuestion?.questionText || currentQuestion?.question}</h4>
          </div>
          
          <div className="options-list">
            {currentQuestion.options.map((opt, idx) => (
              <label 
                key={idx} 
                className={`option-item ${answers[currentQuestion.id] === idx ? 'selected' : ''}`}
              >
                <input 
                  type="radio" 
                  name={`q${currentQuestion.id}`} 
                  checked={answers[currentQuestion.id] === idx}
                  onChange={() => handleAnswer(idx)}
                />
                <span className="option-text">{String.fromCharCode(65 + idx)}. {opt}</span>
              </label>
            ))}
          </div>
          
          <div className="question-actions">
            <button className="btn btn-secondary" onClick={toggleFlag}>
              <Flag size={18} fill={flagged[currentQuestion.id] ? 'currentColor' : 'none'} />
              {flagged[currentQuestion.id] ? 'Unflag' : 'Mark for Review'}
            </button>
            
            <div className="nav-buttons">
              <button 
                className="btn btn-secondary" 
                onClick={prevQuestion} 
                disabled={currentQuestionIdx === 0}
              >
                <ChevronLeft size={18} /> Previous
              </button>
              
              {currentQuestionIdx < questions.length - 1 ? (
                <button className="btn btn-primary" onClick={nextQuestion}>
                  Save & Next <ChevronRight size={18} />
                </button>
              ) : (
                <button className="btn btn-primary btn-submit pulse" onClick={handleSubmit}>
                  Submit Exam
                </button>
              )}
            </div>
          </div>
        </div>
        
        <div className="navigation-panel card">
          <div className="panel-header">
            <h4>Question Navigator</h4>
          </div>
          <div className="nav-grid">
            {questions.map((q, idx) => (
              <button 
                key={q.id}
                className={`nav-grid-item 
                  ${idx === currentQuestionIdx ? 'current' : ''} 
                  ${answers[q.id] !== undefined ? 'answered' : ''}
                  ${flagged[q.id] ? 'flagged' : ''}
                `}
                onClick={() => setCurrentQuestionIdx(idx)}
              >
                {idx + 1}
                {flagged[q.id] && <div className="flag-indicator"></div>}
              </button>
            ))}
          </div>
          
          <div className="nav-legend">
            <div className="legend-item">
              <div className="legend-color answered"></div> Answered
            </div>
            <div className="legend-item">
              <div className="legend-color unanswered"></div> Unanswered
            </div>
            <div className="legend-item">
              <div className="legend-color flagged"></div> For Review
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamPortal;
