export const CANDIDATE_DATA = {
  id: "CAND-3849102",
  name: "Sujay Kapile",
  email: "sskapile@gmail.com",
  enrollmentDate: "2025-03-10",
  stats: {
    totalExams: 3,
    passedExams: 2,
    pendingEvaluations: 1,
    certificatesEarned: 2
  }
};

export const CERTIFICATIONS = [
  {
    id: "CERT-ACP-01",
    name: "Agile Certified Practitioner (ACP)",
    status: "Completed",
    date: "2025-06-15",
    score: 88
  },
  {
    id: "CERT-PGMP-01",
    name: "Program Management Professional (PgMP)",
    status: "Completed",
    date: "2026-01-20",
    score: 92
  },
  {
    id: "CERT-PGMP-02",
    name: "Program Management Professional (PgMP) - Level 2",
    status: "Pending",
    date: "2026-06-10",
    score: null
  }
];

export const EXAM_QUESTIONS = [
  {
    id: 1,
    question: "What is the primary purpose of a sprint retrospective?",
    options: ["Estimate stories", "Improve team performance", "Prioritize backlog", "Assign tasks"],
    correct: 1
  },
  {
    id: 2,
    question: "Which Agile value emphasizes collaboration?",
    options: ["Processes and tools", "Contract negotiation", "Customer collaboration", "Documentation"],
    correct: 2
  },
  {
    id: 3,
    question: "Who owns the Product Backlog in Scrum?",
    options: ["Scrum Master", "Product Owner", "Team Lead", "Sponsor"],
    correct: 1
  },
  {
    id: 4,
    question: "What is a User Story?",
    options: ["Technical design document", "Requirement from user perspective", "Test script", "Risk register"],
    correct: 1
  },
  {
    id: 5,
    question: "Which Agile framework uses time-boxed iterations called Sprints?",
    options: ["Kanban", "XP", "Scrum", "Lean"],
    correct: 2
  },
  {
    id: 6,
    question: "What is Velocity?",
    options: ["Team speed measurement", "Defect count", "Budget variance", "Project duration"],
    correct: 0
  },
  {
    id: 7,
    question: "What is the purpose of a Daily Standup?",
    options: ["Performance review", "Status reporting to management", "Team synchronization", "Sprint planning"],
    correct: 2
  },
  {
    id: 8,
    question: "Which document contains prioritized work items?",
    options: ["Risk Register", "Product Backlog", "Project Charter", "Sprint Goal"],
    correct: 1
  },
  {
    id: 9,
    question: "In Agile, change is viewed as:",
    options: ["A threat", "Expensive", "An opportunity", "Unacceptable"],
    correct: 2
  },
  {
    id: 10,
    question: "Kanban focuses on:",
    options: ["Fixed iterations", "Limiting work in progress", "Detailed planning", "Contracts"],
    correct: 1
  },
  {
    id: 11,
    question: "What does MVP stand for?",
    options: ["Most Valuable Product", "Minimum Viable Product", "Managed Value Process", "Maximum Value Plan"],
    correct: 1
  },
  {
    id: 12,
    question: "Who facilitates Scrum events?",
    options: ["Product Owner", "Team Lead", "Scrum Master", "Stakeholder"],
    correct: 2
  },
  {
    id: 13,
    question: "The Agile Manifesto values:",
    options: ["Documentation over collaboration", "Individuals and interactions", "Contracts over customers", "Plans over adaptability"],
    correct: 1
  },
  {
    id: 14,
    question: "What is Technical Debt?",
    options: ["Financial debt", "Delayed maintenance and improvements", "Licensing fees", "Budget shortfall"],
    correct: 1
  },
  {
    id: 15,
    question: "A Burndown Chart tracks:",
    options: ["Team morale", "Remaining work", "Budget usage", "Defects"],
    correct: 1
  },
  {
    id: 16,
    question: "Which XP practice improves code quality?",
    options: ["Pair Programming", "Waterfall Planning", "Gate Reviews", "Sign-offs"],
    correct: 0
  },
  {
    id: 17,
    question: "Definition of Done helps ensure:",
    options: ["Scope expansion", "Consistent quality", "Budget approval", "Team hierarchy"],
    correct: 1
  },
  {
    id: 18,
    question: "What is Refactoring?",
    options: ["Rewriting requirements", "Improving code without changing behavior", "Creating reports", "Planning releases"],
    correct: 1
  },
  {
    id: 19,
    question: "Agile teams are ideally:",
    options: ["Large and specialized", "Cross-functional", "Department-based", "Manager-led"],
    correct: 1
  },
  {
    id: 20,
    question: "What is a Spike?",
    options: ["Defect", "Research activity to reduce uncertainty", "Sprint cancellation", "Risk response"],
    correct: 1
  },
  {
    id: 21,
    question: "The Product Owner is responsible for:",
    options: ["Coding", "Prioritizing value delivery", "Testing", "Budget approval"],
    correct: 1
  },
  {
    id: 22,
    question: "What is Continuous Integration?",
    options: ["Monthly deployment", "Frequent code integration and testing", "Vendor integration", "Team onboarding"],
    correct: 1
  },
  {
    id: 23,
    question: "What is the purpose of Sprint Planning?",
    options: ["Review performance", "Define sprint work", "Conduct testing", "Approve budget"],
    correct: 1
  },
  {
    id: 24,
    question: "Lean emphasizes elimination of:",
    options: ["Stakeholders", "Waste", "Quality checks", "Documentation"],
    correct: 1
  },
  {
    id: 25,
    question: "A Scrum Team should be:",
    options: ["Self-organizing", "Command-driven", "Department-controlled", "Vendor-managed"],
    correct: 0
  },
  {
    id: 26,
    question: "Which metric measures customer satisfaction?",
    options: ["NPS (Net Promoter Score)", "CPI", "SPI", "VAC"],
    correct: 0
  },
  {
    id: 27,
    question: "Backlog Grooming involves:",
    options: ["Prioritizing and refining backlog items", "Team evaluation", "Testing software", "Closing projects"],
    correct: 0
  },
  {
    id: 28,
    question: "Agile planning is:",
    options: ["Continuous", "One-time activity", "Annual process", "Fixed"],
    correct: 0
  },
  {
    id: 29,
    question: "Which principle promotes sustainable development?",
    options: ["Overtime work", "Constant pressure", "Maintain a constant pace indefinitely", "Reduce testing"],
    correct: 2
  },
  {
    id: 30,
    question: "Pair Programming involves:",
    options: ["Two developers working together", "Two projects combined", "Two sprints merged", "Two teams reporting"],
    correct: 0
  },
  {
    id: 31,
    question: "What is an Increment?",
    options: ["Approved budget increase", "Potentially releasable product output", "Team promotion", "Scope increase"],
    correct: 1
  },
  {
    id: 32,
    question: "Servant leadership is commonly associated with:",
    options: ["Scrum Master", "CFO", "Sponsor", "Auditor"],
    correct: 0
  },
  {
    id: 33,
    question: "The purpose of Sprint Review is to:",
    options: ["Improve team process", "Inspect product increment with stakeholders", "Approve salaries", "Estimate stories"],
    correct: 1
  },
  {
    id: 34,
    question: "Which estimation technique uses story points?",
    options: ["Agile estimation", "Critical Path", "EVM", "CPM"],
    correct: 0
  },
  {
    id: 35,
    question: "What is Work In Progress (WIP)?",
    options: ["Completed work", "Work currently being developed", "Future backlog", "Archived work"],
    correct: 1
  },
  {
    id: 36,
    question: "Which Agile concept focuses on delivering value early?",
    options: ["Big Bang Delivery", "Incremental Delivery", "Waterfall Release", "Stage Gates"],
    correct: 1
  },
  {
    id: 37,
    question: "A team discovers a defect during development. Agile recommends:",
    options: ["Ignore it until release", "Fix as early as possible", "Escalate immediately to sponsor", "Delay testing"],
    correct: 1
  },
  {
    id: 38,
    question: "What is a Release Plan?",
    options: ["Plan for delivering product increments", "Budget approval document", "Team charter", "Risk register"],
    correct: 0
  },
  {
    id: 39,
    question: "The Agile Manifesto contains:",
    options: ["4 Values and 12 Principles", "5 Values and 10 Principles", "7 Values and 7 Principles", "10 Values and 4 Principles"],
    correct: 0
  },
  {
    id: 40,
    question: "The ultimate measure of progress in Agile is:",
    options: ["Documentation completed", "Budget spent", "Working software", "Meetings conducted"],
    correct: 2
  },
];


export const LMC_EXAM_DATA = {
  "title": "LMC",
  "full Name": "Lean Management Certification",
  "data": [
    {
      "question": "What is the primary goal of Lean Management?",
      "marks": 5,
      "options": ["Eliminate waste", "Increase inventory", "Add complexity", "Increase defects"],
      "correctOption": 1
    },
    {
      "question": "Which Japanese term means continuous improvement?",
      "marks": 5,
      "options": ["Kanban", "Jidoka", "Kaizen", "Muda"],
      "correctOption": 3
    },
    {
      "question": "What does Muda refer to in Lean?",
      "marks": 5,
      "options": ["Value", "Waste", "Quality", "Flow"],
      "correctOption": 2
    },
    {
      "question": "Which tool is commonly used for workplace organization?",
      "marks": 5,
      "options": ["Pareto Chart", "Fishbone Diagram", "Control Chart", "5S"],
      "correctOption": 4
    },
    {
      "question": "What is the first step of 5S?",
      "marks": 5,
      "options": ["Sort", "Set in Order", "Shine", "Sustain"],
      "correctOption": 1
    },
    {
      "question": "What does Kanban primarily help manage?",
      "marks": 5,
      "options": ["Marketing", "Workflow", "Finance", "Recruitment"],
      "correctOption": 2
    },
    {
      "question": "Which Lean principle focuses on customer value?",
      "marks": 5,
      "options": ["Perfection", "Flow", "Value", "Pull"],
      "correctOption": 3
    },
    {
      "question": "What does JIT stand for?",
      "marks": 5,
      "options": ["Just In Time", "Joint Improvement Tool", "Job Integration Technique", "Justified Inventory Tracking"],
      "correctOption": 1
    },
    {
      "question": "What is Value Stream Mapping used for?",
      "marks": 5,
      "options": ["Budget planning", "Analyzing process flow", "Employee evaluation", "Market analysis"],
      "correctOption": 2
    },
    {
      "question": "Which Lean concept allows stopping production when a defect is detected?",
      "marks": 5,
      "options": ["Kaizen", "Kanban", "Jidoka", "Heijunka"],
      "correctOption": 3
    },
    {
      "question": "What is the seventh waste in Lean?",
      "marks": 5,
      "options": ["Overproduction", "Waiting", "Motion", "Defects"],
      "correctOption": 4
    },
    {
      "question": "Which Lean principle aims to create smooth movement of work?",
      "marks": 5,
      "options": ["Flow", "Pull", "Value", "Perfection"],
      "correctOption": 1
    },
    {
      "question": "What does Heijunka mean?",
      "marks": 5,
      "options": ["Quality control", "Production leveling", "Inventory tracking", "Root cause analysis"],
      "correctOption": 2
    },
    {
      "question": "Which Lean tool identifies root causes of problems?",
      "marks": 5,
      "options": ["Histogram", "Control Chart", "5 Whys", "Kanban"],
      "correctOption": 3
    },
    {
      "question": "What is the final S in 5S?",
      "marks": 5,
      "options": ["Sort", "Shine", "Standardize", "Sustain"],
      "correctOption": 4
    },
    {
      "question": "What does Lean define as value?",
      "marks": 5,
      "options": ["Anything the customer is willing to pay for", "Any production activity", "High inventory levels", "Complex processes"],
      "correctOption": 1
    },
    {
      "question": "Which waste involves unnecessary movement by workers?",
      "marks": 5,
      "options": ["Transportation", "Motion", "Waiting", "Defects"],
      "correctOption": 2
    },
    {
      "question": "Which methodology is closely associated with Lean for quality improvement?",
      "marks": 5,
      "options": ["Agile", "Waterfall", "Six Sigma", "Scrum"],
      "correctOption": 3
    },
    {
      "question": "What does the Pull system rely on?",
      "marks": 5,
      "options": ["Forecasting", "Large inventories", "Batch production", "Customer demand"],
      "correctOption": 4
    },
    {
      "question": "Which waste refers to producing more than needed?",
      "marks": 5,
      "options": ["Overproduction", "Waiting", "Inventory", "Motion"],
      "correctOption": 1
    },
    {
      "question": "What is the purpose of standard work?",
      "marks": 5,
      "options": ["Increase variation", "Ensure consistency", "Reduce communication", "Increase inventory"],
      "correctOption": 2
    },
    {
      "question": "Which Lean concept encourages ongoing incremental improvements?",
      "marks": 5,
      "options": ["Kanban", "Jidoka", "Kaizen", "Poka-Yoke"],
      "correctOption": 3
    },
    {
      "question": "Poka-Yoke is designed to:",
      "marks": 5,
      "options": ["Increase output", "Reduce inventory", "Improve scheduling", "Prevent errors"],
      "correctOption": 4
    },
    {
      "question": "Which waste involves excess raw materials or finished goods?",
      "marks": 5,
      "options": ["Inventory", "Transportation", "Defects", "Waiting"],
      "correctOption": 1
    },
    {
      "question": "What is takt time based on?",
      "marks": 5,
      "options": ["Production costs", "Customer demand rate", "Inventory turnover", "Machine uptime"],
      "correctOption": 2
    },
    {
      "question": "Which diagram is commonly used for cause-and-effect analysis?",
      "marks": 5,
      "options": ["Pareto Chart", "Histogram", "Fishbone Diagram", "Scatter Plot"],
      "correctOption": 3
    },
    {
      "question": "What is a key outcome of Lean implementation?",
      "marks": 5,
      "options": ["Higher waste", "Longer lead times", "Increased defects", "Improved efficiency"],
      "correctOption": 4
    },
    {
      "question": "Which waste refers to idle time in a process?",
      "marks": 5,
      "options": ["Waiting", "Motion", "Transportation", "Inventory"],
      "correctOption": 1
    },
    {
      "question": "What does Gemba mean?",
      "marks": 5,
      "options": ["Improvement plan", "Actual workplace", "Quality check", "Inventory system"],
      "correctOption": 2
    },
    {
      "question": "Which Lean principle focuses on striving for zero waste?",
      "marks": 5,
      "options": ["Flow", "Pull", "Perfection", "Value"],
      "correctOption": 3
    },
    {
      "question": "Which waste occurs when products are moved unnecessarily?",
      "marks": 5,
      "options": ["Motion", "Inventory", "Waiting", "Transportation"],
      "correctOption": 4
    },
    {
      "question": "What is the purpose of a Kaizen event?",
      "marks": 5,
      "options": ["Rapid process improvement", "Annual budgeting", "Performance appraisal", "Market research"],
      "correctOption": 1
    },
    {
      "question": "Which metric measures the time required to complete a process?",
      "marks": 5,
      "options": ["Defect rate", "Lead time", "Yield", "ROI"],
      "correctOption": 2
    },
    {
      "question": "Which waste refers to unnecessary processing steps?",
      "marks": 5,
      "options": ["Waiting", "Defects", "Overprocessing", "Inventory"],
      "correctOption": 3
    },
    {
      "question": "Lean originated from which company?",
      "marks": 5,
      "options": ["Ford", "General Motors", "Honda", "Toyota"],
      "correctOption": 4
    },
    {
      "question": "What is the purpose of visual management?",
      "marks": 5,
      "options": ["Make information easy to understand", "Increase paperwork", "Reduce transparency", "Delay decisions"],
      "correctOption": 1
    },
    {
      "question": "What does the Pareto Principle suggest?",
      "marks": 5,
      "options": ["100% quality", "80% of effects come from 20% of causes", "50% savings", "10% waste reduction"],
      "correctOption": 2
    },
    {
      "question": "Which Lean tool uses cards to signal replenishment?",
      "marks": 5,
      "options": ["5S", "Jidoka", "Kanban", "Poka-Yoke"],
      "correctOption": 3
    },
    {
      "question": "What is the main focus of Lean leadership?",
      "marks": 5,
      "options": ["Control", "Hierarchy", "Authority", "Continuous improvement culture"],
      "correctOption": 4
    },
    {
      "question": "Which Lean activity involves directly observing work processes?",
      "marks": 5,
      "options": ["Gemba Walk", "Benchmarking", "Auditing", "Forecasting"],
      "correctOption": 1
    }
  ]
};

export const ADMIN_STATS = {
  totalCandidates: 12450,
  activeExams: 432,
  passPercentage: 76.5,
  revenue: "$1.2M",
  recentActivities: [
    { id: 1, action: "Certificate Issued to CAND-9847291", time: "10 mins ago" },
    { id: 2, action: "Exam ISN-CS Started by 45 candidates", time: "1 hour ago" },
    { id: 3, action: "Results Published for ISN-DS", time: "2 hours ago" },
  ]
};
