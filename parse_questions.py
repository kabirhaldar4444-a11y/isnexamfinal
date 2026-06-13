import json

data = """1. What is the primary purpose of a sprint retrospective?
A. Estimate stories
B. Improve team performance
C. Prioritize backlog
D. Assign tasks
Answer: B

2. Which Agile value emphasizes collaboration?
A. Processes and tools
B. Contract negotiation
C. Customer collaboration
D. Documentation
Answer: C

3. Who owns the Product Backlog in Scrum?
A. Scrum Master
B. Product Owner
C. Team Lead
D. Sponsor
Answer: B

4. What is a User Story?
A. Technical design document
B. Requirement from user perspective
C. Test script
D. Risk register
Answer: B

5. Which Agile framework uses time-boxed iterations called Sprints?
A. Kanban
B. XP
C. Scrum
D. Lean
Answer: C

6. What is Velocity?
A. Team speed measurement
B. Defect count
C. Budget variance
D. Project duration
Answer: A

7. What is the purpose of a Daily Standup?
A. Performance review
B. Status reporting to management
C. Team synchronization
D. Sprint planning
Answer: C

8. Which document contains prioritized work items?
A. Risk Register
B. Product Backlog
C. Project Charter
D. Sprint Goal
Answer: B

9. In Agile, change is viewed as:
A. A threat
B. Expensive
C. An opportunity
D. Unacceptable
Answer: C

10. Kanban focuses on:
A. Fixed iterations
B. Limiting work in progress
C. Detailed planning
D. Contracts
Answer: B

11. What does MVP stand for?
A. Most Valuable Product
B. Minimum Viable Product
C. Managed Value Process
D. Maximum Value Plan
Answer: B

12. Who facilitates Scrum events?
A. Product Owner
B. Team Lead
C. Scrum Master
D. Stakeholder
Answer: C

13. The Agile Manifesto values:
A. Documentation over collaboration
B. Individuals and interactions
C. Contracts over customers
D. Plans over adaptability
Answer: B

14. What is Technical Debt?
A. Financial debt
B. Delayed maintenance and improvements
C. Licensing fees
D. Budget shortfall
Answer: B

15. A Burndown Chart tracks:
A. Team morale
B. Remaining work
C. Budget usage
D. Defects
Answer: B

16. Which XP practice improves code quality?
A. Pair Programming
B. Waterfall Planning
C. Gate Reviews
D. Sign-offs
Answer: A

17. Definition of Done helps ensure:
A. Scope expansion
B. Consistent quality
C. Budget approval
D. Team hierarchy
Answer: B

18. What is Refactoring?
A. Rewriting requirements
B. Improving code without changing behavior
C. Creating reports
D. Planning releases
Answer: B

19. Agile teams are ideally:
A. Large and specialized
B. Cross-functional
C. Department-based
D. Manager-led
Answer: B

20. What is a Spike?
A. Defect
B. Research activity to reduce uncertainty
C. Sprint cancellation
D. Risk response
Answer: B

21. The Product Owner is responsible for:
A. Coding
B. Prioritizing value delivery
C. Testing
D. Budget approval
Answer: B

22. What is Continuous Integration?
A. Monthly deployment
B. Frequent code integration and testing
C. Vendor integration
D. Team onboarding
Answer: B

23. What is the purpose of Sprint Planning?
A. Review performance
B. Define sprint work
C. Conduct testing
D. Approve budget
Answer: B

24. Lean emphasizes elimination of:
A. Stakeholders
B. Waste
C. Quality checks
D. Documentation
Answer: B

25. A Scrum Team should be:
A. Self-organizing
B. Command-driven
C. Department-controlled
D. Vendor-managed
Answer: A

26. Which metric measures customer satisfaction?
A. NPS (Net Promoter Score)
B. CPI
C. SPI
D. VAC
Answer: A

27. Backlog Grooming involves:
A. Prioritizing and refining backlog items
B. Team evaluation
C. Testing software
D. Closing projects
Answer: A

28. Agile planning is:
A. Continuous
B. One-time activity
C. Annual process
D. Fixed
Answer: A

29. Which principle promotes sustainable development?
A. Overtime work
B. Constant pressure
C. Maintain a constant pace indefinitely
D. Reduce testing
Answer: C

30. Pair Programming involves:
A. Two developers working together
B. Two projects combined
C. Two sprints merged
D. Two teams reporting
Answer: A

31. What is an Increment?
A. Approved budget increase
B. Potentially releasable product output
C. Team promotion
D. Scope increase
Answer: B

32. Servant leadership is commonly associated with:
A. Scrum Master
B. CFO
C. Sponsor
D. Auditor
Answer: A

33. The purpose of Sprint Review is to:
A. Improve team process
B. Inspect product increment with stakeholders
C. Approve salaries
D. Estimate stories
Answer: B

34. Which estimation technique uses story points?
A. Agile estimation
B. Critical Path
C. EVM
D. CPM
Answer: A

35. What is Work In Progress (WIP)?
A. Completed work
B. Work currently being developed
C. Future backlog
D. Archived work
Answer: B

36. Which Agile concept focuses on delivering value early?
A. Big Bang Delivery
B. Incremental Delivery
C. Waterfall Release
D. Stage Gates
Answer: B

37. A team discovers a defect during development. Agile recommends:
A. Ignore it until release
B. Fix as early as possible
C. Escalate immediately to sponsor
D. Delay testing
Answer: B

38. What is a Release Plan?
A. Plan for delivering product increments
B. Budget approval document
C. Team charter
D. Risk register
Answer: A

39. The Agile Manifesto contains:
A. 4 Values and 12 Principles
B. 5 Values and 10 Principles
C. 7 Values and 7 Principles
D. 10 Values and 4 Principles
Answer: A

40. The ultimate measure of progress in Agile is:
A. Documentation completed
B. Budget spent
C. Working software
D. Meetings conducted
Answer: C"""

blocks = data.strip().split('\n\n')
questions = []

for block in blocks:
    lines = block.strip().split('\n')
    if not lines: continue
    q_text = lines[0].split('.', 1)[1].strip()
    options = []
    for line in lines[1:5]:
        options.append(line[2:].strip())
    ans_letter = lines[5].split(':')[1].strip()
    ans_idx = ord(ans_letter) - ord('A')
    questions.append({
        "id": len(questions) + 1,
        "question": q_text,
        "options": options,
        "correct": ans_idx
    })

output = "export const EXAM_QUESTIONS = [\n"
for q in questions:
    output += "  {\n"
    output += f"    id: {q['id']},\n"
    output += f"    question: {json.dumps(q['question'])},\n"
    output += f"    options: {json.dumps(q['options'])},\n"
    output += f"    correct: {q['correct']}\n"
    output += "  },\n"
output += "];\n"

print(output)
