import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Award, Clock, FileText, ChevronRight, CheckCircle, AlertCircle } from 'lucide-react';
import { auth, db } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, query, where, getDocs, onSnapshot } from 'firebase/firestore';
import './Dashboard.css';

interface UserData {
  uid: string;
  name: string;
  enrolledExams: string[];
}

interface UserSubmission {
  id: string;
  examName: string;
  isPublished: boolean;
  score: number;
}

const Dashboard = () => {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [submissions, setSubmissions] = useState<UserSubmission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const q = query(collection(db, 'users'), where('uid', '==', user.uid));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
          const data = querySnapshot.docs[0].data();
          setUserData({
            uid: user.uid,
            name: data.name || 'Student',
            enrolledExams: Array.isArray(data.enrolledExams) ? data.enrolledExams : (data.enrolledExam ? [data.enrolledExam] : [])
          });
        }
        
        // Fetch submissions
        const resQ = query(collection(db, 'results'), where('userId', '==', user.uid));
        const resSnap = await getDocs(resQ);
        const fetchedSubs: UserSubmission[] = [];
        resSnap.forEach(doc => {
          fetchedSubs.push({ id: doc.id, ...doc.data() } as UserSubmission);
        });
        setSubmissions(fetchedSubs);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div className="dashboard-container fade-in" style={{padding: '2rem'}}>Loading dashboard...</div>;
  }
  return (
    <div className="dashboard-container fade-in">
      <div className="welcome-banner glass-panel">
        <div className="welcome-text">
          <h2>Welcome back, {userData?.name?.split(' ')[0] || 'Student'}!</h2>
          <p>You have {userData?.enrolledExams?.length || 0} enrolled exams pending. Keep up the great work.</p>
        </div>
        <div className="date-display">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card card">
          <div className="stat-icon-wrapper blue">
            <BookOpen size={24} />
          </div>
          <div className="stat-info">
            <p className="stat-label">Total Enrolled</p>
            <h3 className="stat-value">{userData?.enrolledExams?.length || 0}</h3>
          </div>
        </div>
        
        <div className="stat-card card">
          <div className="stat-icon-wrapper green">
            <CheckCircle size={24} />
          </div>
          <div className="stat-info">
            <p className="stat-label">Passed Exams</p>
            <h3 className="stat-value">0</h3>
          </div>
        </div>

        <div className="stat-card card">
          <div className="stat-icon-wrapper orange">
            <Clock size={24} />
          </div>
          <div className="stat-info">
            <p className="stat-label">Pending Evaluations</p>
            <h3 className="stat-value">{userData?.enrolledExams?.length || 0}</h3>
          </div>
        </div>

        <div className="stat-card card">
          <div className="stat-icon-wrapper purple">
            <Award size={24} />
          </div>
          <div className="stat-info">
            <p className="stat-label">Certificates Earned</p>
            <h3 className="stat-value">0</h3>
          </div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="section-main">
          <div className="section-header">
            <h3>Registered Certifications</h3>
          </div>
          
          <div className="cert-list">
            {(!userData?.enrolledExams || userData.enrolledExams.length === 0) ? (
              <div className="card" style={{padding: '2rem', textAlign: 'center'}}>
                <p>No exams enrolled yet.</p>
              </div>
            ) : (
              userData.enrolledExams.map((examName, idx) => {
                const submission = submissions.find(s => s.examName === examName);
                
                return (
                  <div key={idx} className="cert-card card">
                    <div className="cert-header">
                      <div className="cert-icon">
                        <FileText size={20} color="var(--primary)" />
                      </div>
                      <span className={`badge ${submission ? (submission.isPublished ? 'badge-success' : 'badge-primary') : 'badge-warning'}`}>
                        {submission ? (submission.isPublished ? 'Completed' : 'Pending Evaluation') : 'Registered'}
                      </span>
                    </div>
                    <h4>{examName}</h4>
                    <div className="cert-details">
                      <div className="detail-item">
                        <span className="label">Status:</span>
                        <span>{submission ? (submission.isPublished ? 'Published' : 'Submitted') : 'Not started'}</span>
                      </div>
                    </div>
                    
                    <div className="cert-action">
                      {!submission ? (
                        <Link to="/exam" state={{ examName }} className="btn btn-primary btn-sm w-100">
                          Take Exam
                        </Link>
                      ) : (
                        submission.isPublished ? (
                          <Link to="/results" state={{ submissionId: submission.id }} className="btn btn-success btn-sm w-100">
                            View Results
                          </Link>
                        ) : (
                          <button className="btn btn-secondary btn-sm w-100" disabled>
                            Results Pending
                          </button>
                        )
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
