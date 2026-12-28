{
const FUT = 'Practice 06 future lecture', BIZ = 'Practice 05 business lecture', SAFE = 'Health and Safety lecture';
const ring = (r, f, w) => `<circle cx="160" cy="130" r="${r}" fill="${f}" stroke="#000" stroke-width="${w}"/>`;
const word = (y, t, s = 15) => `<text x="160" y="${y}" text-anchor="middle" font-size="${s}" font-weight="900">${t}</text>`;
Object.assign(DIAGRAMS, {
  scale: `<svg viewBox="0 0 320 288" role="img" aria-label="You inside local inside global, with arrows both ways">${ring(122, '#fff', 3)}${ring(80, '#fff', 5)}${ring(38, '#d4ff00', 7)}${word(136, 'YOU', 18)}${word(76, 'LOCAL')}${word(32, 'GLOBAL')}<path d="M210 130H270M262 122L270 130L262 138M218 122L210 130L218 138" fill="none" stroke="#000" stroke-width="4"/>${word(274, 'What reaches you, and what you can change', 13)}</svg>`,
  groups: `<svg viewBox="0 0 320 250" role="img" aria-label="Sixteen challenges in four groups: planet, place, people, practice">${[['PLANET', 'Climate|Energy|Transport|World economies'], ['PLACE', 'Housing|Cities in decline|Public space|London v regions'], ['PEOPLE', 'Ageing|Clients|Acceptance|Education cost'], ['PRACTICE', 'Workloads|Technology|Money and value|Architect’s role']].map(([h, t], i) => { const x = 6 + i % 2 * 156, y = 4 + (i > 1 ? 124 : 0); return box(x, y, 152, 30, h, '#000', '#d4ff00', 15) + box(x, y + 30, 152, 86, t) }).join('')}</svg>`,
  proc: `<svg viewBox="0 0 320 236" role="img" aria-label="Traditional: client appoints architect and contractor separately. Design and build: client appoints contractor, who appoints the architect">${box(4, 4, 150, 28, 'TRADITIONAL', '#000', '#d4ff00')}${box(166, 4, 150, 28, 'DESIGN + BUILD', '#000', '#d4ff00')}<path d="M79 82V108H42V136M79 108H116V136M241 82V112M241 148V176" fill="none" stroke="#000" stroke-width="4"/>${box(34, 46, 90, 36, 'Client', '#d4ff00')}${box(4, 136, 72, 36, 'Architect')}${box(82, 136, 72, 36, 'Builder')}${box(196, 46, 90, 36, 'Client', '#d4ff00')}${box(190, 112, 102, 36, 'Contractor')}${box(196, 176, 90, 36, 'Architect')}<text x="79" y="200" text-anchor="middle" font-size="12" font-weight="700">Architect works</text><text x="79" y="216" text-anchor="middle" font-size="12" font-weight="700">for the client</text><text x="241" y="230" text-anchor="middle" font-size="12" font-weight="700">Works for the contractor</text></svg>`
});
TOPICS.find(t => t.k == 2).lessons = [
  { id: '2.1', title: 'Sixteen in four boxes', steps: [
    { h: 'Sixteen is too many', p: 'The lecture lists 16 challenges. You can\'t cover them all in 750 words, and you shouldn\'t try. Sort them into four groups, then pick two or three you can argue about.', s: FUT + ', my grouping' },
    { h: 'Planet and place', p: 'Planet: climate change, energy supply, transport, and fast-growing economies abroad. Place: housing, struggling towns and cities, who owns public space, and London against the regions.', s: FUT },
    { h: 'People and practice', p: 'People: an ageing population, who your clients are, whether the public accepts architects, and the cost of studying. Practice: workloads, technology, money and value, and what an architect is for.', s: FUT },
    { id: '2.1a', t: 'match', q: 'Put each challenge in its group', pairs: [['Energy supply', 'Planet'], ['Who owns public space', 'Place'], ['Student debt', 'People'], ['Architects\' workloads', 'Practice']], why: 'Planet, place, people, practice. Four words are easier to carry than sixteen.' },
    { id: '2.1b', t: 'type', q: 'The four groups: planet, place, people and ______.', a: ['practice'], why: 'Practice covers workloads, technology, money and the role itself.' },
    { h: 'You, local, global', p: 'The lecture draws every challenge at three scales: you, your local area, and the world. A good paragraph moves between them. Climate change is global, a damp terrace is local, and the retrofit skills are yours.', s: FUT },
    { id: '2.1c', t: 'match', q: 'Climate change at three scales, plus one odd one out', pairs: [['Global', 'International targets'], ['Local', 'Retrofitting a street'], ['You', 'Learning to retrofit'], ['Not climate', 'Studying costs more']], why: 'Use the same move for any challenge you choose.' },
    { id: '2.1d', t: 'mc', q: 'Which plan would make the best 750-word answer?', o: ['Three linked challenges, argued with evidence', 'All sixteen, with one sentence on each one', 'One challenge, described with no evidence', 'A history of the profession since the 1950s'], why: 'Depth and links score better than a list.' },
    { id: '2.1e', t: 'sketch', q: 'Sketch you, local and global. Add one challenge at all three scales.', d: 'scale', marks: ['Three nested scales', 'You at the centre', 'One challenge at each scale', 'Arrows showing influence both ways'] },
    { id: '2.1f', t: 'sketch', q: 'From memory, draw the four boxes with four challenges in each.', d: 'groups', marks: ['Four group names', 'Three or more under planet', 'Three or more under place', 'Three or more under people', 'Three or more under practice'] }
  ] },
  { id: '2.2', title: 'Climate and housing', steps: [
    { h: 'Behind on carbon', p: 'The lecture mentions the Kyoto Protocol, which is dated now. The Paris Agreement of 2015 is the one to use. In 2026 the UK Green Building Council said built environment emissions had dropped 14% since 2018, when 24% was needed.', s: 'UK Green Building Council, March 2026' },
    { id: '2.2a', t: 'spot', q: 'Tap the part that is wrong', parts: ['UK built environment emissions', 'fell 14% after 2018,', 'which beat the target', 'set in the UKGBC roadmap.'], a: 2, why: 'It missed. The roadmap needed a 24% cut.' },
    { h: 'Fix what exists', p: 'Retrofit means upgrading buildings we already have. Passive measures cut the need for energy, like insulation and shading. Active ones use equipment, like heat pumps and solar panels. Keeping a building also saves the carbon already spent making it.', s: FUT },
    { id: '2.2b', t: 'match', q: 'Passive, active, or something else?', pairs: [['Thicker insulation', 'Passive retrofit'], ['Heat pump', 'Active retrofit'], ['Carbon in the bricks', 'Embodied carbon'], ['Carbon from heating', 'Operational carbon']], why: 'Knowing embodied from operational carbon lifts an answer straight away.' },
    { h: 'New rules in 2027', p: 'The Future Homes Standard starts in England on 24 March 2027. New homes will need low-carbon heating and on-site renewable electricity. Most projects already under way get until March 2028 to start under the old rules.', s: 'gov.uk building circular 01/2026' },
    { id: '2.2c', t: 'mc', q: 'What will new homes in England need under the Future Homes Standard?', o: ['Low-carbon heating and on-site renewables', 'A gas boiler with a smart meter fitted', 'A registered architect on every project', 'Walls made only from recycled material'], why: 'It takes effect two months after your exam, so it is a very current example.' },
    { h: 'Not enough homes', p: 'The government\'s target is 1.5 million homes in five years, about 300,000 a year. England added 203,690 in 2025-26, down 2%. The lecture asks who should provide housing: the market, the state, or both?', s: 'gov.uk housing statistics, November 2026, and ' + FUT },
    { id: '2.2d', t: 'num', q: 'The pace needed is 300,000 homes a year. 203,690 were added. How many short is that?', a: 96310, unit: '', why: '300,000 − 203,690 = 96,310. Almost a third short.' },
    { id: '2.2e', t: 'mc', q: 'Climate and housing pull against each other. Why?', o: ['Building more homes adds carbon', 'New homes use more heat than old', 'Retrofit is banned in most cities', 'Low-carbon homes can\'t be sold'], why: 'That tension is a great thing to argue about: reuse what is empty before building new?' },
    { id: '2.2f', t: 'type', q: 'Upgrading an existing building to use less energy is called ______.', a: ['retrofit', 'retrofitting', 'refurbishment'], why: 'Retrofit. It is also a skill practices can sell.' }
  ] },
  { id: '2.3', title: 'AI and safety', steps: [
    { h: 'AI arrived fast', p: 'The future lecture covers BIM and digital manufacture. AI only gets a mention in the business one. RIBA\'s 2026 survey found 74% of practices use AI on at least some projects, up from 41% in 2024.', s: 'RIBA AI Report 2026' },
    { id: '2.3a', t: 'mc', q: 'What share of practices did RIBA\'s 2026 survey say use AI?', o: ['About three quarters', 'About one quarter', 'About half of them', 'Nearly all of them'], why: '74%, up from 59% in 2025.' },
    { h: 'But is it any good?', p: 'In the same survey, 59% expected AI to cut jobs in the profession, but only 17% said it made their designs better. So it may be saving time more than improving buildings.', s: 'RIBA, July 2026' },
    { id: '2.3b', t: 'match', q: 'Match the survey numbers', pairs: [['74%', 'Practices using AI'], ['59%', 'Expect job cuts'], ['17%', 'Say designs are better'], ['41%', 'Used AI in 2024']], why: 'Two of these in one sentence makes a strong critical point.' },
    { id: '2.3c', t: 'mc', q: 'An AI tool gets a fire detail wrong and you issue the drawing. Who answers for it?', o: ['You, the architect who issued it', 'The company that made the tool', 'The client who approved the fee', 'Nobody, as software was used'], why: 'Skill and care are still yours. ARB\'s competence standard doesn\'t go away.' },
    { h: 'After Grenfell', p: 'The Grenfell Tower fire was in June 2017. The Hackitt review found unclear roles, poor records and patchy competence. The Building Safety Act 2022 followed, with stricter checks on people and on taller homes.', s: SAFE },
    { h: 'Higher-risk buildings', p: 'In England these are at least 18 metres or 7 storeys tall, with two or more homes, or a hospital or care home. The Building Safety Regulator must approve the design before building starts.', s: 'gov.uk building regulations guidance' },
    { id: '2.3d', t: 'num', q: 'At how many storeys does a block of flats count as higher-risk in England?', a: 7, unit: '', why: '7 storeys, or 18 metres.' },
    { id: '2.3e', t: 'order', q: 'Tap these in order, earliest first', items: ['Grenfell Tower fire', 'Hackitt final report', 'Building Safety Act', 'New ARB code'], why: '2017, 2018, 2022, 2025. A straight line from a disaster to your code of conduct.' },
    { id: '2.3f', t: 'spot', q: 'Tap the part that is wrong', parts: ['The Hackitt review found', 'unclear responsibilities,', 'excellent record keeping', 'and uneven competence.'], a: 2, why: 'Records were poor. That is why there is now so much stress on recording who decided what.' }
  ] },
  { id: '2.4', title: 'Money, school, role', steps: [
    { h: 'A dependent profession', p: 'Architects need other people\'s money, so work rises and falls with the economy. There are now more architects than there is easy work, and big practices dominate. The lecture\'s answer: collaborate, and take on other roles.', s: BIZ + ' and ' + FUT },
    { id: '2.4a', t: 'mc', q: 'Why is architecture called a dependent profession?', o: ['It relies on clients with money to build', 'It relies on RIBA to hand out projects', 'It relies on grants from the government', 'It relies on builders to get planning'], why: 'No client, no building. So downturns hit architects early.' },
    { h: 'Expensive to join', p: 'Long training and student debt put people off, so the profession may lose talent and variety. Shorter and more flexible routes are coming: ARB is ending the Part 1, 2 and 3 model it accredits.', s: FUT + ' and arb.org.uk' },
    { id: '2.4b', t: 'mc', q: 'What is the best argument that education cost matters to the public?', o: ['Architects may not reflect who they design for', 'Universities could end up with empty studios', 'Fewer students would buy drawing equipment', 'Practices would need to hold more interviews'], why: 'It turns a student complaint into a public issue. That is what critical thinking looks like.' },
    { h: 'The myth of genius', p: 'The lecture calls the lone genius a myth. Buildings are made by teams. The future architect might be the person who listens, connects specialists, and explains value to people who don\'t speak architecture.', s: FUT },
    { id: '2.4c', t: 'type', q: 'The lecture calls the lone ______ a myth.', a: ['genius'], why: 'The myth of genius. Teamwork is also what your live project was about.' },
    { id: '2.4d', t: 'match', q: 'Link the challenge to another topic', pairs: [['Undervalued work', 'Working for nothing'], ['Building safety', 'ARB competence'], ['Teamwork', 'Live project'], ['Role of the architect', 'Title v function']], why: 'These links turn four separate topics into one argument.' },
    { id: '2.4e', t: 'spot', q: 'Tap the part that is wrong', parts: ['Architects can respond', 'by collaborating more,', 'showing clients the value,', 'and cutting fees to zero.'], a: 3, why: 'That feeds the loop from the fees topic.' },
    { id: '2.4f', t: 'order', q: 'Order this into a strong paragraph', items: ['Name the challenge', 'Give evidence with a date', 'Show it at a local scale', 'Link to another challenge', 'Say what architects should do'], why: 'One of these paragraphs per challenge, three times, and you have an answer.' }
  ] }
];
const own = (id, n, q) => ({ id, t: 'own', n, q });
const note = (n, q, tip) => ({ note: n, q, tip });
TOPICS.find(t => t.k == 4).lessons = [
  { id: '4.1', title: 'What you did', steps: [
    { h: 'Your turn', p: 'This topic is about your own live project, so nothing here is made up for you. Answer a few questions in rough notes. The app then tests you on your own answers. They stay on this device.' },
    note('client', 'Who was the client, and what did they want?', 'Name them, what they do, and the problem they came with.'),
    note('made', 'What did your group make or deliver?', 'List it: drawings, model, event, report, something built.'),
    note('part', 'What was your part in it?', 'Say "I", not "we".'),
    note('process', 'How did you split the work and make decisions?', 'Meetings, roles, who had the final say, how you talked to the client.'),
    own('4.1a', 'client', 'From memory: who was the client, and what did they want?'),
    own('4.1b', 'made', 'From memory: what did your group make?'),
    own('4.1c', 'part', 'From memory: what was your own part?'),
    own('4.1d', 'process', 'From memory: how did you split the work and decide things?')
  ] },
  { id: '4.2', title: 'What went wrong', steps: [
    { h: 'Problems are gold', p: 'A question about processes and outcomes wants honesty. One real problem, what you did about it, and what you learnt is worth more than a page saying it all went well.' },
    note('wrong', 'What went wrong, or was harder than you expected?', 'Pick one real thing: time, money, the brief, the client, the group.'),
    note('fix', 'What did you do about it, and did it work?', 'What changed because of it?'),
    note('outcome', 'What was the outcome for the client?', 'Did they use it? What did they say?'),
    note('differently', 'What would you do differently next time?', 'Be specific enough that someone else could follow it.'),
    own('4.2a', 'wrong', 'From memory: what went wrong?'),
    own('4.2b', 'fix', 'From memory: what did you do about it, and did it work?'),
    own('4.2c', 'outcome', 'From memory: what was the outcome for the client?'),
    own('4.2d', 'differently', 'From memory: what would you do differently?'),
    { id: '4.2e', t: 'mc', q: 'Which of these is reflection, not just description?', o: ['We agreed no scope, so the job kept growing', 'We met every Tuesday for about six weeks', 'We made three drawings and a card model', 'We presented our work at the end of term'], why: 'It says what happened and why it mattered. The rest only list events.' }
  ] },
  { id: '4.3', title: 'Linking it up', steps: [
    { h: 'Join it to the module', p: 'Markers want your experience connected to the lectures. Four links to try: did you have written terms, what were your hours worth, who carried the risk, and how did the team decide things?' },
    note('terms', 'Was anything agreed in writing: scope, dates, who does what? What difference did that make?', 'Links to lesson 3.5 and the ARB code.'),
    note('value', 'Roughly how many hours did you put in? What would they have cost at £40 an hour?', 'Links to 3.4 and working for nothing.'),
    note('role', 'What did it teach you about what an architect does?', 'Links to 2.4 and the myth of genius.'),
    note('diagram', 'What one diagram would explain your project? Describe it.', 'For example: who talked to whom, or what you planned against what happened.'),
    own('4.3a', 'terms', 'From memory: what was agreed in writing, and what difference did it make?'),
    own('4.3b', 'value', 'From memory: your hours, and what they were worth?'),
    own('4.3c', 'role', 'From memory: what did it teach you about the role?'),
    own('4.3d', 'diagram', 'Sketch your project diagram on paper, then check it against your description.'),
    { id: '4.3e', t: 'order', q: 'Order these into a strong answer', items: ['The client and the brief', 'How the group worked', 'What went wrong and why', 'What the client got', 'What you would change'], why: 'Process, then outcome, then reflection. Add a lecture link in each part.' }
  ] }
];
TOPICS.push({ k: 5, name: 'Extras', opt: true, lessons: [
  { id: '5.1', title: 'Who works for whom', steps: [
    { h: 'Traditional', p: 'The client appoints the architect, who designs it. Then builders tender for the work. The architect looks after quality for the client, but cost and time can move.', s: 'Procurement lecture' },
    { h: 'Design and build', p: 'The client appoints one contractor, who takes on design and construction. Cost and time are more certain. The architect often ends up working for the contractor, with less control.', s: 'Procurement lecture' },
    { id: '5.1a', t: 'match', q: 'Match the priority to the route', pairs: [['Quality comes first', 'Traditional'], ['Fixed price and date', 'Design and build'], ['Client to architect', 'Appointment'], ['Client to builder', 'Building contract']], why: 'Procurement decides who carries the risk.' },
    { id: '5.1b', t: 'mc', q: 'What does an architect usually lose under design and build?', o: ['Control over quality', 'Their registration', 'All of their fee', 'The right to design'], why: 'They also take on less liability on site, so it isn\'t all bad.' },
    { id: '5.1c', t: 'sketch', q: 'Sketch both routes. Show who appoints whom.', d: 'proc', marks: ['Client at the top of both', 'Architect and builder separate in traditional', 'Contractor in the middle in design and build', 'Architect under the contractor'] }
  ] },
  { id: '5.2', title: 'Types of practice', steps: [
    { h: 'On your own or together', p: 'Sole practitioner: all the control and all the liability. Partnership: two or more people who share profit and share liability, with private accounts.', s: 'Practice 01 lecture' },
    { h: 'Limited', p: 'A limited company is separate from its owners, so their own money is safer, but its accounts are public. An LLP (limited liability partnership) mixes the two: run by partners, with limited liability.', s: 'Practice 01 lecture' },
    { id: '5.2a', t: 'match', q: 'Match the practice to its feature', pairs: [['Sole practitioner', 'All the risk is yours'], ['Partnership', 'Partners share liability'], ['Limited company', 'Directors and shareholders'], ['LLP', 'Partners, limited liability']], why: 'The more you limit liability, the more paperwork you publish.' },
    { id: '5.2b', t: 'mc', q: 'Two friends want to share the work but protect their own homes from claims. What suits them?', o: ['An LLP', 'A partnership', 'Two sole practices', 'No formal set-up'], why: 'Or a limited company. An ordinary partnership leaves them personally liable.' },
    { id: '5.2c', t: 'type', q: 'LLP stands for limited ______ partnership.', a: ['liability'], why: 'Limited liability partnership, possible since an Act in 2000.' }
  ] },
  { id: '5.3', title: 'Health and safety', steps: [
    { h: 'CDM 2015', p: 'The Construction (Design and Management) Regulations cover all construction work. Clients, designers and contractors all have duties. Breaking them is a criminal matter, so insurance won\'t save you from prosecution.', s: 'Health and Safety lecture' },
    { h: 'Two principals', p: 'If a job has more than one contractor, the client must appoint a principal designer and a principal contractor. One plans safety in the design, the other on site.', s: 'Health and Safety lecture' },
    { id: '5.3a', t: 'num', q: 'A principal designer is needed when there will be more than how many contractors?', a: 1, unit: '', why: 'More than one. A builder and an electrician is already two.' },
    { id: '5.3b', t: 'order', q: 'Put the risk process in order', items: ['Identify the risk', 'Score likelihood and impact', 'Reduce it', 'Give it an owner', 'Track its status'], why: 'The lecture\'s risk register, in five steps.' },
    { id: '5.3c', t: 'mc', q: 'Who does CDM mainly protect, compared with the Building Safety Act?', o: ['CDM: workers. The Act: people who use the building', 'CDM: people who use the building. The Act: workers', 'Both of them protect only the client who is paying', 'Both of them protect only the architect\'s practice'], why: 'A neat way to separate two laws that people mix up.' }
  ] },
  { id: '5.4', title: 'Winning work', steps: [
    { h: 'Be findable', p: 'Clients shop around. Work comes from reputation, repeat clients, word of mouth and being visible. Know what makes you different, and say it without jargon: architects talk too much and use confusing language.', s: 'Practice 05 business lecture' },
    { id: '5.4a', t: 'type', q: 'The one thing that makes you different is your USP: unique ______ point.', a: ['selling'], why: 'Unique selling point. For example, being the local retrofit specialist.' },
    { id: '5.4b', t: 'mc', q: 'What is the lecture\'s worry about chasing awards?', o: ['They mostly impress other architects', 'They cost more than most buildings', 'They are only open to big practices', 'They are banned by the ARB code'], why: 'It calls prizes something for the bubble. Clients care more that you have done their kind of job before.' },
    { id: '5.4c', t: 'match', q: 'Weigh up each way to win work', pairs: [['Competition', 'Risk of free work'], ['Repeat client', 'Trust already there'], ['Website', 'People can find you'], ['Specialism', 'Clear reason to pick you']], why: 'Competitions link straight back to topic 3.' }
  ] }
] });
}
