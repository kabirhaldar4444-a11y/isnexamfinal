import React, { useState, useEffect } from 'react';
import { Users, BookOpen, Award, TrendingUp, MoreVertical, Search, Filter, CheckCircle } from 'lucide-react';
import { auth, db } from '../firebase';
import { createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { collection, addDoc, getDocs, onSnapshot, query, orderBy, writeBatch, doc, updateDoc } from 'firebase/firestore';
import * as XLSX from 'xlsx';
import './AdminDashboard.css';

interface Candidate {
  id: string;
  uid?: string;
  candidateId: string;
  name: string;
  email: string;
  enrolledExam: string | string[]; // Allow array for multiple exams
  status: string;
}

interface Exam {
  id: string;
  title: string;
  durationMinutes: number;
  totalQuestions?: number;
}

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<'candidate' | 'exam' | 'publish' | 'assign-marks'>('candidate');

  // Candidate Form State
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [enrolledExams, setEnrolledExams] = useState<string[]>([]);

  // Exam Form State
  const [examTitle, setExamTitle] = useState('');
  const [examDuration, setExamDuration] = useState('120');
  const [jsonInput, setJsonInput] = useState('');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [editingResultId, setEditingResultId] = useState<string | null>(null);
  const [editScore, setEditScore] = useState<string>('');

  // Assign Marks State
  const [selectedCandidateId, setSelectedCandidateId] = useState('');
  const [selectedExamId, setSelectedExamId] = useState('');
  const [manualScore, setManualScore] = useState('');

  // Data State
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);
  const [pendingResults, setPendingResults] = useState<any[]>([]);
  const [examCount, setExamCount] = useState(0);

  // View Exam State
  const [viewingExam, setViewingExam] = useState<Exam | null>(null);
  const [examQuestions, setExamQuestions] = useState<any[]>([]);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(false);

  useEffect(() => {
    const qCandidates = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
    const unsubscribeCandidates = onSnapshot(qCandidates, (snapshot) => {
      const fetchedCandidates: Candidate[] = [];
      snapshot.forEach(doc => {
        const data = doc.data();
        fetchedCandidates.push({
          id: doc.id,
          uid: data.uid,
          candidateId: data.candidateId,
          name: data.name,
          email: data.email,
          enrolledExam: data.enrolledExams || data.enrolledExam || 'N/A',
          status: data.status || 'Registered'
        });
      });
      setCandidates(fetchedCandidates);
    });

    const qExams = query(collection(db, 'exams'), orderBy('createdAt', 'desc'));
    const unsubscribeExams = onSnapshot(qExams, (snapshot) => {
      const fetchedExams: Exam[] = [];
      snapshot.forEach(doc => {
        const data = doc.data();
        fetchedExams.push({
          id: doc.id,
          title: data.title,
          durationMinutes: data.durationMinutes,
          totalQuestions: data.totalQuestions || 0
        });
      });
      setExams(fetchedExams);
      setExamCount(fetchedExams.length);
    });

    const qResults = query(collection(db, 'results'), orderBy('submittedAt', 'desc'));
    const unsubscribeResults = onSnapshot(qResults, (snapshot) => {
      const fetchedResults: any[] = [];
      snapshot.forEach(doc => {
        fetchedResults.push({ id: doc.id, ...doc.data() });
      });
      setPendingResults(fetchedResults.filter(r => r.isPublished === false));
    });

    return () => {
      unsubscribeCandidates();
      unsubscribeExams();
      unsubscribeResults();
    };
  }, []);

  const handleViewExam = async (exam: Exam) => {
    setViewingExam(exam);
    setIsLoadingQuestions(true);
    try {
      const q = query(collection(db, 'exams', exam.id, 'questions'), orderBy('order', 'asc'));
      const snapshot = await getDocs(q);
      const questions = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setExamQuestions(questions);
    } catch (err: any) {
      setError("Failed to load questions: " + err.message);
    } finally {
      setIsLoadingQuestions(false);
    }
  };

  const generateCandidateId = () => {
    return 'CAND-' + Math.floor(1000000 + Math.random() * 9000000);
  };

  const handleCreateCandidate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsProcessing(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, newEmail, newPassword);
      
      const candId = generateCandidateId();
      await addDoc(collection(db, 'users'), {
        uid: userCredential.user.uid,
        candidateId: candId,
        name: newName,
        email: newEmail,
        enrolledExams: enrolledExams, // Save as array
        status: 'Registered',
        createdAt: new Date().toISOString()
      });

      await signOut(auth);

      setSuccess(`Candidate ${newName} successfully created!`);
      setNewName('');
      setNewEmail('');
      setNewPassword('');
    } catch (err: any) {
      setError(err.message || 'Failed to create candidate');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCreateExam = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsProcessing(true);

    try {
      await addDoc(collection(db, 'exams'), {
        title: examTitle,
        durationMinutes: parseInt(examDuration),
        createdAt: new Date().toISOString()
      });

      setSuccess(`Exam "${examTitle}" successfully created!`);
      setExamTitle('');
      setExamDuration('120');
      setExamCount(prev => prev + 1);
    } catch (err: any) {
      setError(err.message || 'Failed to create exam');
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePublishResult = async (resultId: string) => {
    setIsProcessing(true);
    try {
      await updateDoc(doc(db, 'results', resultId), {
        isPublished: true,
        publishedAt: new Date().toISOString()
      });
      setSuccess("Result published successfully!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err: any) {
      setError(err.message || "Failed to publish result.");
    }
    setIsProcessing(false);
  };

  const handleUpdateScore = async (resultId: string, newScore: number) => {
    setIsProcessing(true);
    try {
      await updateDoc(doc(db, 'results', resultId), {
        score: newScore
      });
      setSuccess("Score updated successfully!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err: any) {
      setError(err.message || "Failed to update score.");
    }
    setIsProcessing(false);
  };

  const handleAssignMarks = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setError('');
    setSuccess('');

    try {
      const candidate = candidates.find(c => c.id === selectedCandidateId);
      const exam = exams.find(e => e.id === selectedExamId);

      if (!candidate || !exam) {
        throw new Error("Please select both a candidate and an exam.");
      }

      await addDoc(collection(db, 'results'), {
        userId: candidate.uid || candidate.id,
        candidateId: candidate.candidateId,
        candidateName: candidate.name,
        examId: exam.id,
        examName: exam.title,
        score: Number(manualScore),
        totalQuestions: exam.totalQuestions || 0,
        totalMarks: (exam.totalQuestions || 40) * 5,
        correctAnswers: Math.round((Number(manualScore) / ((exam.totalQuestions || 40) * 5)) * (exam.totalQuestions || 0)),
        submittedAt: new Date().toISOString(),
        isPublished: false
      });
      
      setSuccess(`Marks assigned to ${candidate.name} for ${exam.title}! It is now in Pending Submissions.`);
      setSelectedCandidateId('');
      setSelectedExamId('');
      setManualScore('');
    } catch(err: any) {
      setError(err.message || 'Failed to assign marks');
    }
    setIsProcessing(false);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !examTitle) return;

    setIsProcessing(true);
    setError('');
    setSuccess('');

    try {
      let json: any[] = [];
      const fileName = file.name.toLowerCase();

      if (fileName.endsWith('.json')) {
        const text = await file.text();
        const parsedData = JSON.parse(text);
        if (Array.isArray(parsedData)) {
          json = parsedData;
        } else if (parsedData.questions && Array.isArray(parsedData.questions)) {
          json = parsedData.questions;
        } else if (parsedData.data && Array.isArray(parsedData.data)) {
          json = parsedData.data;
        } else {
          throw new Error("JSON file must contain an array of questions.");
        }
      } else {
        const data = await file.arrayBuffer();
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        
        json = XLSX.utils.sheet_to_json(worksheet);
      }
      
      if (json.length === 0) {
        throw new Error("The uploaded file is empty.");
      }

      const examRef = doc(collection(db, 'exams'));
      
      const batch = writeBatch(db);
      batch.set(examRef, {
        title: examTitle,
        durationMinutes: parseInt(examDuration) || 120,
        totalQuestions: json.length,
        createdAt: new Date().toISOString()
      });

      // 2. Queue all questions in the batch
      let questionCount = 0;
      
      for (const row of json) {
        const questionText = row['Question'] || row['question'] || row['Q'] || '';
        let options = row['options'] || [row['Option A'] || row['A'], row['Option B'] || row['B'], row['Option C'] || row['C'], row['Option D'] || row['D']];
        let correctAnswer = row['Answer'] || row['Correct Answer'] || row['answer'] || row['correctAnswer'] || '';

        if (row['correctOption'] !== undefined && typeof row['correctOption'] === 'number') {
           const idx = row['correctOption'] - 1;
           if (idx >= 0 && idx < options.length) {
             correctAnswer = options[idx];
           }
        }

        if (questionText) {
          const questionRef = doc(collection(db, 'exams', examRef.id, 'questions'));
          batch.set(questionRef, {
            questionText,
            options: options.filter(Boolean),
            correctAnswer: correctAnswer,
            order: questionCount + 1,
            marks: row['marks'] || 5
          });
          questionCount++;
        }
      }

      // 3. Commit the batch in the background (Optimistic UI)
      batch.commit().catch(err => console.error("Background upload error: ", err));

      setSuccess(`Exam "${examTitle}" queued for creation with ${questionCount} questions!`);
      setExamCount(prev => prev + 1);
      
      // Reset fields
      setExamTitle('');
      setExamDuration('120');
      
    } catch (err: any) {
      setError('Failed to parse uploaded file: ' + err.message);
    } finally {
      setIsProcessing(false);
      if (e.target) {
        e.target.value = '';
      }
    }
  };

  const handleJsonSubmit = async () => {
    if (!jsonInput || !examTitle) return;

    setIsProcessing(true);
    setError('');
    setSuccess('');

    try {
      const parsedData = JSON.parse(jsonInput);
      let json: any[] = [];

      if (Array.isArray(parsedData)) {
        json = parsedData;
      } else if (parsedData.questions && Array.isArray(parsedData.questions)) {
        json = parsedData.questions;
      } else if (parsedData.data && Array.isArray(parsedData.data)) {
        json = parsedData.data;
      } else {
        throw new Error("JSON must contain an array of questions.");
      }

      if (json.length === 0) {
        throw new Error("The JSON data is empty.");
      }

      const examRef = doc(collection(db, 'exams'));
      
      const batch = writeBatch(db);
      batch.set(examRef, {
        title: examTitle,
        durationMinutes: parseInt(examDuration) || 120,
        totalQuestions: json.length,
        createdAt: new Date().toISOString()
      });

      let questionCount = 0;
      
      for (const row of json) {
        const questionText = row['question'] || row['Question'] || row['Q'] || '';
        let options = row['options'] || [row['Option A'], row['Option B'], row['Option C'], row['Option D']];
        let correctAnswer = row['answer'] || row['Correct Answer'] || row['correctAnswer'] || '';
        
        if (row['correctOption'] !== undefined && typeof row['correctOption'] === 'number') {
           const idx = row['correctOption'] - 1;
           if (idx >= 0 && idx < options.length) {
             correctAnswer = options[idx];
           }
        }

        if (questionText) {
          const questionRef = doc(collection(db, 'exams', examRef.id, 'questions'));
          batch.set(questionRef, {
            questionText,
            options: options.filter(Boolean),
            correctAnswer: correctAnswer,
            order: questionCount + 1,
            marks: row['marks'] || 5
          });
          questionCount++;
        }
      }

      batch.commit().catch(err => console.error("Background upload error: ", err));

      setSuccess(`Exam "${examTitle}" queued for creation with ${questionCount} questions!`);
      setExamCount(prev => prev + 1);
      
      setExamTitle('');
      setExamDuration('120');
      setJsonInput('');
      
    } catch (err: any) {
      setError('Failed to parse or upload JSON: ' + err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const passPercentage = candidates.length > 0 
    ? Math.round((candidates.filter(c => c.status === 'Completed').length / candidates.length) * 100) 
    : 0;

  return (
    <div className="admin-container fade-in">
      {viewingExam && (
        <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="modal-content card" style={{ width: '90%', maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: 0 }}>{viewingExam.title} - Questions</h2>
              <button className="btn btn-secondary btn-sm" onClick={() => setViewingExam(null)}>Close</button>
            </div>
            
            {isLoadingQuestions ? (
              <p>Loading questions...</p>
            ) : examQuestions.length === 0 ? (
              <p>No questions found for this exam.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {examQuestions.map((q, index) => (
                  <div key={q.id} style={{ padding: '15px', border: '1px solid var(--border)', borderRadius: '8px' }}>
                    <p style={{ fontWeight: 600, margin: '0 0 10px 0' }}>Q{index + 1}: {q.questionText}</p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                      {q.options && q.options.map((opt: string, i: number) => (
                        <div key={i} style={{ 
                          padding: '8px', 
                          borderRadius: '4px', 
                          background: opt === q.correctAnswer ? 'rgba(76, 175, 80, 0.1)' : 'var(--surface-secondary)',
                          border: opt === q.correctAnswer ? '1px solid #4CAF50' : '1px solid transparent'
                        }}>
                          {String.fromCharCode(65 + i)}. {opt}
                          {opt === q.correctAnswer && <span style={{ color: '#4CAF50', marginLeft: '5px', fontSize: '0.8rem', fontWeight: 'bold' }}>(Correct)</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="admin-stats-grid">
        <div className="stat-card card">
          <div className="stat-icon-wrapper blue">
            <Users size={24} />
          </div>
          <div className="stat-info">
            <p className="stat-label">Total Candidates</p>
            <h3 className="stat-value">{candidates.length.toLocaleString()}</h3>
          </div>
          <div className="stat-trend positive">
            <TrendingUp size={16} /> <span>Live</span>
          </div>
        </div>

        <div className="stat-card card">
          <div className="stat-icon-wrapper orange">
            <BookOpen size={24} />
          </div>
          <div className="stat-info">
            <p className="stat-label">Active Courses/Exams</p>
            <h3 className="stat-value">{examCount}</h3>
          </div>
          <div className="stat-trend positive">
            <TrendingUp size={16} /> <span>Live</span>
          </div>
        </div>

        <div className="stat-card card">
          <div className="stat-icon-wrapper green">
            <Award size={24} />
          </div>
          <div className="stat-info">
            <p className="stat-label">Pass Percentage</p>
            <h3 className="stat-value">{passPercentage}%</h3>
          </div>
          <div className="stat-trend neutral">
            <span>Overall</span>
          </div>
        </div>


      </div>

      <div className="admin-main-grid">
        <div className="admin-card card candidates-table-card">
          <div className="card-header">
            <h3>Recent Candidates</h3>
            <div className="card-actions">
              <div className="search-box">
                <Search size={16} />
                <input type="text" placeholder="Search..." />
              </div>
              <button className="btn btn-secondary btn-sm"><Filter size={16} /> Filter</button>
            </div>
          </div>
          
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Candidate ID</th>
                  <th>Name</th>
                  <th>Certification Enrolled</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {candidates.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{textAlign: 'center', padding: '2rem'}}>No candidates found. Create one!</td>
                  </tr>
                ) : (
                  candidates.map(candidate => (
                    <tr key={candidate.id}>
                      <td>{candidate.candidateId}</td>
                      <td>{candidate.name}</td>
                      <td>{Array.isArray(candidate.enrolledExam) ? candidate.enrolledExam.join(', ') : candidate.enrolledExam}</td>
                      <td>
                        <span className={`badge badge-${candidate.status === 'Completed' ? 'success' : candidate.status === 'Failed' ? 'danger' : candidate.status === 'In Progress' ? 'warning' : 'primary'}`}>
                          {candidate.status}
                        </span>
                      </td>
                      <td><button className="icon-btn"><MoreVertical size={18} /></button></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="admin-card card candidates-table-card" style={{ marginTop: '20px' }}>
          <div className="card-header">
            <h3>Available Exams</h3>
          </div>
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Exam Title</th>
                  <th>Duration</th>
                  <th>Questions</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {exams.length === 0 ? (
                  <tr>
                    <td colSpan={4} style={{ textAlign: 'center', padding: '2rem' }}>
                      No exams found. Upload one!
                    </td>
                  </tr>
                ) : (
                  exams.map(exam => (
                    <tr key={exam.id}>
                      <td style={{ fontWeight: 500 }}>{exam.title}</td>
                      <td>{exam.durationMinutes} mins</td>
                      <td>{exam.totalQuestions || 0}</td>
                      <td>
                        <button className="btn btn-secondary btn-sm" onClick={() => handleViewExam(exam)}>View</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="admin-side-grid">
          <div className="admin-card card">
            <div className="quick-actions">
              <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
                <button 
                  className={`btn ${activeTab === 'candidate' ? 'btn-primary' : 'btn-secondary'} flex-1`}
                  onClick={() => { setActiveTab('candidate'); setError(''); setSuccess(''); }}
                >
                  Add User
                </button>
                <button 
                  className={`btn ${activeTab === 'exam' ? 'btn-primary' : 'btn-secondary'} flex-1`}
                  onClick={() => { setActiveTab('exam'); setError(''); setSuccess(''); }}
                >
                  Add Courses
                </button>
                <button 
                  className={`btn ${activeTab === 'publish' ? 'btn-primary' : 'btn-secondary'} flex-1`}
                  onClick={() => { setActiveTab('publish'); setError(''); setSuccess(''); }}
                >
                  Publish Results
                  {pendingResults.length > 0 && (
                    <span className="badge badge-warning" style={{marginLeft: '8px'}}>{pendingResults.length}</span>
                  )}
                </button>
                <button 
                  className={`btn ${activeTab === 'assign-marks' ? 'btn-primary' : 'btn-secondary'} flex-1`}
                  onClick={() => { setActiveTab('assign-marks'); setError(''); setSuccess(''); }}
                >
                  Assign Marks
                </button>
              </div>

              {error && <div className="admin-error-msg">{error}</div>}
              {success && <div className="admin-success-msg">{success}</div>}

              {activeTab === 'candidate' ? (
                <form onSubmit={handleCreateCandidate}>
                  <div className="input-group">
                    <label className="label">Name</label>
                    <input 
                      type="text" 
                      className="input-field" 
                      placeholder="Candidate Name"
                      value={newName}
                      onChange={e => setNewName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="input-group" style={{marginTop: '10px'}}>
                    <label className="label">Email</label>
                    <input 
                      type="email" 
                      className="input-field" 
                      placeholder="Candidate Email"
                      value={newEmail}
                      onChange={e => setNewEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="input-group" style={{marginTop: '10px'}}>
                    <label className="label">Password</label>
                    <input 
                      type="password" 
                      className="input-field" 
                      placeholder="Set Password"
                      value={newPassword}
                      onChange={e => setNewPassword(e.target.value)}
                      required
                      minLength={6}
                    />
                  </div>
                  <div className="input-group" style={{marginTop: '10px', marginBottom: '15px'}}>
                    <label className="label">Assign Exam(s)</label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '150px', overflowY: 'auto', padding: '10px', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', background: 'var(--surface)' }}>
                      {exams.length === 0 ? (
                        <p style={{fontSize: '0.85rem', color: 'var(--text-muted)'}}>No exams available.</p>
                      ) : (
                        exams.map(exam => (
                          <label key={exam.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', cursor: 'pointer' }}>
                            <input 
                              type="checkbox" 
                              checked={enrolledExams.includes(exam.title)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setEnrolledExams([...enrolledExams, exam.title]);
                                } else {
                                  setEnrolledExams(enrolledExams.filter(t => t !== exam.title));
                                }
                              }}
                            />
                            {exam.title}
                          </label>
                        ))
                      )}
                    </div>
                    <p style={{fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px'}}>Select one or multiple exams.</p>
                  </div>
                  
                  <button type="submit" className="btn btn-primary w-100" disabled={isProcessing}>
                    {isProcessing ? 'Processing...' : 'Create Candidate Account'}
                  </button>
                </form>
              ) : activeTab === 'publish' ? (
                <div className="publish-results-container">
                  <h4 style={{ marginBottom: '15px' }}>Pending Submissions</h4>
                  {pendingResults.length === 0 ? (
                    <p style={{fontSize: '0.85rem', color: 'var(--text-muted)'}}>No pending results to publish.</p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {pendingResults.map(res => {
                        const candidateObj = candidates.find(c => c.uid === res.userId || c.id === res.userId || c.candidateId === res.candidateId);
                        const displayCandidateName = candidateObj ? candidateObj.name : (res.candidateName || res.userId);
                        
                        return (
                        <div key={res.id} className="card" style={{ padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div>
                            <h5 style={{ margin: '0 0 5px 0', color: 'var(--primary-dark)' }}>Subject: {res.examName}</h5>
                            <div style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                              Candidate: <strong>{displayCandidateName}</strong> | 
                              {editingResultId === res.id ? (
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', marginLeft: '5px' }}>
                                  Score: <input type="number" value={editScore} onChange={(e) => setEditScore(e.target.value)} style={{ width: '60px', padding: '2px 5px' }} max={res.totalMarks || 200} />
                                  <button type="button" className="btn btn-sm btn-primary" style={{ padding: '2px 8px', fontSize: '0.75rem' }} onClick={() => {
                                    handleUpdateScore(res.id, Number(editScore));
                                    setEditingResultId(null);
                                  }}>Save</button>
                                  <button type="button" className="btn btn-sm btn-secondary" style={{ padding: '2px 8px', fontSize: '0.75rem' }} onClick={() => setEditingResultId(null)}>Cancel</button>
                                </span>
                              ) : (
                                <span style={{ marginLeft: '5px' }}>
                                  Score: {res.score} / {res.totalMarks || 200}
                                  <button type="button" className="btn btn-sm btn-secondary" style={{ padding: '2px 5px', fontSize: '0.7rem', marginLeft: '5px' }} onClick={() => { setEditingResultId(res.id); setEditScore(res.score?.toString() || '0'); }}>Edit</button>
                                </span>
                              )}
                              <span style={{ marginLeft: '5px' }}>| Submitted: {new Date(res.submittedAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <button 
                            className="btn btn-success btn-sm"
                            disabled={isProcessing}
                            onClick={() => handlePublishResult(res.id)}
                            style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
                          >
                            <CheckCircle size={16} /> Publish
                          </button>
                        </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : activeTab === 'assign-marks' ? (
                <form onSubmit={handleAssignMarks}>
                  <div style={{ marginBottom: '15px' }}>
                    <h4 style={{ marginBottom: '5px' }}>Assign Marks Manually</h4>
                    <p style={{fontSize: '0.85rem', color: 'var(--text-light)'}}>
                      Set marks for a candidate without an exam submission.
                    </p>
                  </div>
                  <div className="input-group" style={{ marginBottom: '10px' }}>
                    <label className="label">Select Candidate</label>
                    <select 
                      className="input-field" 
                      value={selectedCandidateId}
                      onChange={e => setSelectedCandidateId(e.target.value)}
                      required
                    >
                      <option value="">-- Select Candidate --</option>
                      {candidates.map(c => (
                        <option key={c.id} value={c.id}>{c.name} ({c.candidateId})</option>
                      ))}
                    </select>
                  </div>
                  <div className="input-group" style={{ marginBottom: '10px' }}>
                    <label className="label">Select Exam</label>
                    <select 
                      className="input-field" 
                      value={selectedExamId}
                      onChange={e => setSelectedExamId(e.target.value)}
                      required
                      disabled={!selectedCandidateId}
                    >
                      <option value="">-- Select Exam --</option>
                      {exams
                        .filter(e => {
                          if (!selectedCandidateId) return true; // Could return false, but it's disabled anyway
                          const candidate = candidates.find(c => c.id === selectedCandidateId);
                          if (!candidate || !candidate.enrolledExam || candidate.enrolledExam === 'N/A') return false;
                          const enrolled = Array.isArray(candidate.enrolledExam) ? candidate.enrolledExam : [candidate.enrolledExam];
                          return enrolled.includes(e.title);
                        })
                        .map(e => (
                        <option key={e.id} value={e.id}>{e.title}</option>
                      ))}
                    </select>
                  </div>
                  <div className="input-group" style={{ marginBottom: '20px' }}>
                    <label className="label">Score (Out of {selectedExamId ? (exams.find(e => e.id === selectedExamId)?.totalQuestions || 40) * 5 : 200})</label>
                    <input 
                      type="number" 
                      className="input-field" 
                      placeholder="e.g. 170"
                      value={manualScore}
                      onChange={e => setManualScore(e.target.value)}
                      required
                      min="0"
                      max={selectedExamId ? (exams.find(e => e.id === selectedExamId)?.totalQuestions || 40) * 5 : 200}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary w-100" disabled={isProcessing}>
                    {isProcessing ? 'Processing...' : 'Assign Marks'}
                  </button>
                </form>
              ) : (
                <>
                  <div style={{ marginBottom: '15px' }}>
                    <h4 style={{ marginBottom: '5px' }}>Upload Exam & Questions</h4>
                    <p style={{fontSize: '0.85rem', color: 'var(--text-light)'}}>
                      Upload questions via Excel or JSON and specify the exam name.
                    </p>
                  </div>
                  
                  <div className="input-group" style={{ marginBottom: '10px' }}>
                    <label className="label">Exam Title</label>
                    <input 
                      type="text" 
                      className="input-field" 
                      placeholder="e.g. PgMP Level 3"
                      value={examTitle}
                      onChange={e => setExamTitle(e.target.value)}
                    />
                  </div>
                  
                  <div className="input-group" style={{ marginBottom: '20px' }}>
                    <label className="label">Duration (Minutes)</label>
                    <input 
                      type="number" 
                      className="input-field" 
                      value={examDuration}
                      onChange={e => setExamDuration(e.target.value)}
                      min="10"
                    />
                  </div>

                  <div className="upload-container" style={{
                    border: '2px dashed var(--border)', 
                    borderRadius: '8px', 
                    padding: '30px 20px', 
                    textAlign: 'center',
                    background: 'var(--surface-secondary)'
                  }}>
                    <input 
                      type="file" 
                      accept=".xlsx, .xls, .csv, .json" 
                      onChange={handleFileUpload}
                      style={{ display: 'none' }}
                      id="excel-upload"
                      disabled={isProcessing || !examTitle}
                    />
                    <label 
                      htmlFor={examTitle ? "excel-upload" : ""} 
                      className={`btn ${examTitle ? 'btn-primary' : 'btn-secondary'}`} 
                      style={{cursor: examTitle ? 'pointer' : 'not-allowed', display: 'inline-block'}}
                      onClick={() => {
                        if (!examTitle) {
                          setError('Please enter an Exam Title before uploading.');
                        }
                      }}
                    >
                      {isProcessing ? 'Uploading...' : 'Select File (Excel/JSON)'}
                    </label>
                    <p style={{ fontSize: '0.75rem', marginTop: '10px', color: 'var(--text-muted)' }}>
                      Note: You must enter an Exam Title first. Supports .xlsx, .csv, and .json files.
                    </p>
                  </div>

                  <div style={{ marginTop: '20px', textAlign: 'center' }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>OR</span>
                  </div>

                  <div className="input-group" style={{ marginTop: '15px' }}>
                    <label className="label">Paste JSON Code Directly</label>
                    <textarea 
                      className="input-field" 
                      rows={6}
                      placeholder="Paste your JSON code here..."
                      value={jsonInput}
                      onChange={e => setJsonInput(e.target.value)}
                      style={{ resize: 'vertical' }}
                    />
                    <button 
                      type="button" 
                      className="btn btn-primary" 
                      style={{ marginTop: '10px', width: '100%' }}
                      onClick={handleJsonSubmit}
                      disabled={isProcessing || !examTitle || !jsonInput}
                    >
                      {isProcessing ? 'Processing...' : 'Upload from JSON Text'}
                    </button>
                    {!examTitle && jsonInput && (
                      <p style={{ fontSize: '0.75rem', color: 'red', marginTop: '5px' }}>Please enter an Exam Title above first.</p>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
  );
};

export default AdminDashboard;
