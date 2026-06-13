import re

with open('src/store/MockData.ts', 'r') as f:
    content = f.read()

with open('parsed_questions.ts', 'r') as f:
    questions = f.read()

# find where export const EXAM_QUESTIONS is, and replace until export const ADMIN_STATS
new_content = re.sub(
    r'const baseQuestions.*?export const EXAM_QUESTIONS.*?(?=export const ADMIN_STATS)',
    questions + '\n',
    content,
    flags=re.DOTALL
)

with open('src/store/MockData.ts', 'w') as f:
    f.write(new_content)
