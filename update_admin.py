import re

with open('src/pages/AdminDashboard.tsx', 'r') as f:
    content = f.read()

# Replace everything from `// Toggle forms` to the end of `handleCreateExam`
new_logic = """
  // UI State
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  // Data State
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [examCount, setExamCount] = useState(0);

  useEffect(() => {
    // Listen for candidates
    const q = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedCandidates: Candidate[] = [];
      snapshot.forEach(doc => {
        const data = doc.data();
        fetchedCandidates.push({
          id: doc.id,
          candidateId: data.candidateId,
          name: data.name,
          email: data.email,
          enrolledExam: data.enrolledExam || 'N/A',
          status: data.status || 'Registered'
        });
      });
      setCandidates(fetchedCandidates);
    });

    // Fetch exams count
    const fetchExams = async () => {
      const querySnapshot = await getDocs(collection(db, 'exams'));
      setExamCount(querySnapshot.size);
    };
    fetchExams();

    return () => unsubscribe();
  }, []);

  const generateCandidateId = () => {
    return 'CAND-' + Math.floor(1000000 + Math.random() * 9000000);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setError('');
    setSuccess('');

    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      
      // Expected columns: Name, Email, Password, Course
      const json: any[] = XLSX.utils.sheet_to_json(worksheet);
      
      let successCount = 0;
      let errorCount = 0;

      for (const row of json) {
        const name = row['Name'] || row['name'];
        const email = row['Email'] || row['email'];
        const password = row['Password'] || row['password'];
        const course = row['Course'] || row['course'] || row['Exam'] || row['exam'];

        if (!email || !password) {
          errorCount++;
          continue;
        }

        try {
          // Create Firebase Auth user
          const userCredential = await createUserWithEmailAndPassword(auth, email, password);
          
          // Create Firestore Document
          const candId = generateCandidateId();
          await addDoc(collection(db, 'users'), {
            uid: userCredential.user.uid,
            candidateId: candId,
            name: name || 'Unknown',
            email: email,
            enrolledExam: course || 'Unassigned',
            status: 'Registered',
            createdAt: new Date().toISOString()
          });

          // Check if course exists in exams, if not, add a dummy one
          if (course) {
            const examsSnapshot = await getDocs(query(collection(db, 'exams')));
            let courseExists = false;
            examsSnapshot.forEach(doc => {
              if (doc.data().title === course) courseExists = true;
            });
            if (!courseExists) {
              await addDoc(collection(db, 'exams'), {
                title: course,
                durationMinutes: 120,
                createdAt: new Date().toISOString()
              });
              setExamCount(prev => prev + 1);
            }
          }

          successCount++;
        } catch (err: any) {
          console.error(`Error processing ${email}:`, err);
          errorCount++;
        }
      }

      // Sign out the last created user so admin stays logged in
      await signOut(auth);

      setSuccess(`Upload Complete: ${successCount} successful, ${errorCount} failed.`);
      
    } catch (err: any) {
      setError('Failed to parse Excel file: ' + err.message);
    } finally {
      setIsUploading(false);
      if (e.target) {
        e.target.value = '';
      }
    }
  };
"""

content = re.sub(r'  // Toggle forms.*?const handleCreateExam.*?\n  };\n', new_logic, content, flags=re.DOTALL)

# Replace the quick-actions div
new_ui = """
          <div className="admin-card card bg-primary-light">
            <div className="quick-actions">
              <h3>Bulk Upload Data</h3>
              <p style={{fontSize: '0.85rem', marginBottom: '15px', color: 'var(--text-light)'}}>
                Upload an Excel (.xlsx) file with columns: <strong>Name, Email, Password, Course</strong>
              </p>
              
              {error && <div className="admin-error-msg">{error}</div>}
              {success && <div className="admin-success-msg">{success}</div>}

              <div className="upload-container" style={{
                border: '2px dashed var(--primary)', 
                borderRadius: '8px', 
                padding: '20px', 
                textAlign: 'center',
                background: 'rgba(255,255,255,0.5)'
              }}>
                <input 
                  type="file" 
                  accept=".xlsx, .xls, .csv" 
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                  id="excel-upload"
                  disabled={isUploading}
                />
                <label htmlFor="excel-upload" className="btn btn-primary" style={{cursor: 'pointer', display: 'inline-block'}}>
                  {isUploading ? 'Uploading & Processing...' : 'Select Excel File'}
                </label>
              </div>
            </div>
          </div>
"""

content = re.sub(r'          <div className="admin-card card bg-primary-light">.*?</div>\n        </div>', new_ui + '\n        </div>', content, flags=re.DOTALL)

with open('src/pages/AdminDashboard.tsx', 'w') as f:
    f.write(content)

