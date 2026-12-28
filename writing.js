// Practice questions written for this app. They are guesses at the style, not real exam questions.
// Marks: c = content, b = beyond the lectures, l = connections, d = diagram.
const WRITING = [
  { id: 'w1a', k: 1, q: 'Explain the roles and responsibilities of ARB and RIBA. Does the profession need both?',
    c: ['ARB: regulator, set up by the Architects Act 1997', 'RIBA: membership body with a Royal Charter', 'Title is protected, the work is not'], b: ['Six-standard code since September 2025', 'RIBA\'s 2026 call to repeal the Act', 'A clear view on whether both are needed'], l: ['Link to fees, liability or building safety', 'Something from your reading or experience'], d: 'ARB and RIBA side by side' },
  { id: 'w1b', k: 1, q: 'How well does the current system of regulating architects protect the public?',
    c: ['The Register and the protected title', 'ARB\'s code and what it can do to those who break it', 'RIBA\'s code sits alongside'], b: ['Unregistered people can still design', 'Change since Grenfell: competence and CPD', 'A judgement, not just a description'], l: ['Link to insurance or the Building Safety Act', 'An example from practice or your own experience'], d: 'Title fenced off, work left open' },
  { id: 'w3a', k: 3, q: 'How do architects charge for their work, and what are the risks of working for nothing?',
    c: ['Percentage, lump sum, time and value-based fees', 'Income − expenses = profit', 'The working-for-nothing loop'], b: ['Burgess v Lejonvarn, with both results', 'ARB guidance: free work still carries liability', 'Dated evidence on unpaid overtime'], l: ['Link to ARB code 4.1 or 4.3', 'Your own unpaid hours on the live project'], d: 'The loop, or the two houses' },
  { id: 'w3b', k: 3, q: 'A percentage of construction cost is a poor way to set an architect\'s fee. Discuss.',
    c: ['How a percentage fee is worked out', 'The other ways to charge', 'What drives cost: people and hours'], b: ['A worked example with numbers', 'Why fee scales ended', 'When a percentage does make sense'], l: ['Link to written terms and the ARB code', 'Link to unpaid work or practice survival'], d: 'Two houses, same hours' },
  { id: 'w2a', k: 2, q: 'What are the key challenges facing architects over the next 15 years, and how should they respond?',
    c: ['Two or three challenges from the lecture, not sixteen', 'Each one explained, not just named', 'What architects could do about each'], b: ['Dated evidence for each challenge', 'A current rule, such as the Future Homes Standard', 'How the challenges affect each other'], l: ['Link to regulation, fees or the live project', 'You, local and global scales'], d: 'You, local, global' },
  { id: 'w2b', k: 2, q: 'Will architects still be needed in 2042?',
    c: ['Technology, workload and role from the lecture', 'The myth of genius and the case for teamwork', 'What only an architect is answerable for'], b: ['RIBA\'s 2026 AI survey, more than one number', 'Building safety and competence', 'A clear yes, no, or only if'], l: ['Link to title against function', 'Your own experience of working in a team'], d: 'How the role shifts between now and 2042' },
  { id: 'w4a', k: 4, q: 'Describe the processes and outcomes of your live project. What did you learn about practice?',
    c: ['Client, brief and what you made', 'How the group worked and decided things', 'What the client got out of it'], b: ['One real problem and what you did', 'What you would change, and why', 'Your own part made clear'], l: ['Link to written terms, fees or risk', 'Link to the role of the architect'], d: 'Who talked to whom, or plan against reality' },
  { id: 'w4b', k: 4, q: 'How did working with a real client differ from a studio project?',
    c: ['The client and what they needed', 'Limits: time, money, people', 'How decisions were made'], b: ['A moment the brief changed or was unclear', 'What the client valued most', 'An honest result, good or bad'], l: ['Link to agreeing scope in writing', 'Link to communication in the ARB code'], d: 'Studio process against live process' }
];
// When to do what. The app moves these if you miss one.
const WRITE_PLAN = [['2027-01-11', 'plan', [1]], ['2027-01-13', 'plan', [3]], ['2027-01-19', 'full', [1]], ['2027-01-20', 'plan', [2]], ['2027-01-21', 'full', [3]], ['2027-01-22', 'plan', [4]], ['2027-01-23', 'full', [2, 4]]];
if (typeof module !== 'undefined') module.exports = { WRITING, WRITE_PLAN };
