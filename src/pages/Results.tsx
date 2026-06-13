import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, XCircle, Award, BarChart2 } from 'lucide-react';
import { auth, db } from '../firebase';
import { query, collection, where, getDocs } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import './Results.css';

const Results = () => {
  const [userName, setUserName] = useState('');
  const [loading, setLoading] = useState(true);
  const [publishedList, setPublishedList] = useState<any[]>([]);

  useEffect(() => {
    setLoading(true);
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // Get user name
        const userQ = query(collection(db, 'users'), where('uid', '==', user.uid));
        const userSnap = await getDocs(userQ);
        if (!userSnap.empty) {
          setUserName(userSnap.docs[0].data().name);
        }

        const q = query(collection(db, 'results'), where('userId', '==', user.uid), where('isPublished', '==', true));
        const querySnapshot = await getDocs(q);
        const list: any[] = [];
        querySnapshot.forEach(d => {
          const data = d.data();
          const total = data.totalMarks || 200;
          const percentageScore = Math.round(((data.score || 0) / total) * 100);
          list.push({ 
            id: d.id, 
            ...data, 
            percentageScore,
            status: percentageScore >= 80 ? 'PASS' : 'FAIL',
            sections: [
              { name: "Overall Accuracy", score: percentageScore, max: 100 }
            ],
            date: new Date(data.submittedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
          });
        });
        setPublishedList(list);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div className="results-container fade-in" style={{padding: '2rem'}}>Loading results...</div>;
  }

  if (publishedList.length === 0) {
    return (
      <div className="results-container fade-in">
        <h2 style={{ marginBottom: '1.5rem', color: 'var(--text-main)' }}>Your Published Results</h2>
        <div className="card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <p>No results have been published yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="results-container fade-in">
      <div className="page-header" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-main)' }}>Your Examination Results</h2>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>View the detailed performance of your completed exams.</p>
        </div>
        <div className="card candidate-profile" style={{ display: 'flex', alignItems: 'center', padding: '1rem 1.5rem' }}>
           <div>
             <p className="label" style={{margin: '0 0 4px 0', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Candidate Profile</p>
             <h3 style={{margin: 0, fontSize: '1.1rem', color: 'var(--primary-dark)'}}>{userName || 'Candidate'}</h3>
             <p className="candidate-id" style={{margin: 0, fontSize: '0.85rem'}}>ID: {auth.currentUser?.uid?.substring(0, 8).toUpperCase()}</p>
           </div>
        </div>
      </div>
      
      {publishedList.map((result) => {
        const isPass = result.status === 'PASS';
        return (
          <div key={result.id} className="card result-group-card" style={{ 
            marginBottom: '2rem', 
            padding: '2rem', 
            borderTop: isPass ? '5px solid var(--success)' : '5px solid var(--danger)',
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem'
          }}>
            <div className="results-header" style={{ background: 'transparent', padding: 0, boxShadow: 'none' }}>
              <div className="exam-info">
                <p className="label" style={{marginBottom: '0.25rem', fontSize: '0.85rem'}}>Examination</p>
                <h3 style={{margin: '0 0 0.5rem 0', fontSize: '1.4rem'}}>{result.examName}</h3>
                <p className="exam-date" style={{margin: 0}}>Submitted: {result.date}</p>
              </div>
              <div className="status-badge-container">
                <div className={`result-badge ${isPass ? 'pass' : 'fail'}`} style={{ padding: '0.75rem 1.5rem', fontSize: '1.25rem' }}>
                  {isPass ? <CheckCircle size={20} /> : <XCircle size={20} />}
                  <span>{result.status}</span>
                </div>
              </div>
            </div>

            <div className="results-content" style={{ gap: '1.5rem' }}>
              <div className="score-overview" style={{ background: 'var(--surface-secondary)', padding: '2rem', borderRadius: 'var(--radius-md)' }}>
                <div className="score-circle-container" style={{ marginBottom: '1rem' }}>
                  <svg viewBox="0 0 36 36" className={`circular-chart ${isPass ? 'blue' : 'orange'}`}>
                    <path className="circle-bg"
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path className="circle"
                      strokeDasharray={`${result.percentageScore}, 100`}
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <text x="18" y="20.35" className="percentage">{result.percentageScore}%</text>
                  </svg>
                  <p className="passing-criteria" style={{ marginTop: '0.5rem' }}>Passing Score: 80%</p>
                </div>
                
                <div className="score-details" style={{ width: '100%' }}>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Overall Performance</h3>
                  {isPass ? (
                    <p className="performance-desc" style={{margin: 0, fontSize: '0.9rem'}}>
                      Congratulations! You demonstrated a strong understanding of the core concepts.
                    </p>
                  ) : (
                    <p className="performance-desc" style={{margin: 0, fontSize: '0.9rem'}}>
                      Keep trying! Review the material and attempt the exam again.
                    </p>
                  )}
                </div>
              </div>

              <div className="section-breakdown" style={{ background: 'var(--surface-secondary)', padding: '2rem', borderRadius: 'var(--radius-md)' }}>
                <div className="section-header-title" style={{ marginBottom: '1.5rem', paddingBottom: '0.75rem' }}>
                  <BarChart2 size={20} className="text-primary" />
                  <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Detailed Section Breakdown</h3>
                </div>
                
                <div className="sections-list">
                  {result.sections.map((sec: any, idx: number) => (
                    <div key={idx} className="section-item">
                      <div className="section-info">
                        <span className="section-name">{sec.name}</span>
                        <span className="section-score">{sec.score}%</span>
                      </div>
                      <div className="progress-bar-bg">
                        <div 
                          className={`progress-bar-fill ${sec.score >= 80 ? 'good' : sec.score >= 60 ? 'average' : 'poor'}`} 
                          style={{ width: `${sec.score}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Results;
