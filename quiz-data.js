// 15 Spirit Animals (indices 0-14)
const SPIRIT_ANIMALS = [
  { name: 'Wolf', tagline: 'The Loyal Pack Leader', icon: '🐺', description: 'You are fiercely loyal and value your tribe above all. You lead with intuition and protect those you love. Your strength lies in connection and trust.', traits: ['Loyal', 'Intuitive', 'Protective', 'Pack-oriented', 'Resilient'] },
  { name: 'Owl', tagline: 'The Wise Observer', icon: '🦉', description: 'You see what others miss. Wisdom and patience guide you. You thrive in the quiet hours and find truth in stillness.', traits: ['Wise', 'Observant', 'Patient', 'Night-oriented', 'Perceptive'] },
  { name: 'Dolphin', tagline: 'The Joyful Communicator', icon: '🐬', description: 'Playful and deeply social, you bring light to every room. Your intelligence and empathy make you a natural healer and connector.', traits: ['Playful', 'Intelligent', 'Empathetic', 'Social', 'Adaptable'] },
  { name: 'Eagle', tagline: 'The Visionary Soarer', icon: '🦅', description: 'You see the big picture when others see only details. Freedom and high vision define you. You inspire others to rise.', traits: ['Visionary', 'Free-spirited', 'Bold', 'Inspiring', 'Independent'] },
  { name: 'Bear', tagline: 'The Grounded Guardian', icon: '🐻', description: 'Strength and gentleness live together in you. You protect what matters and know when to rest. Your presence is calming and powerful.', traits: ['Strong', 'Protective', 'Gentle', 'Introspective', 'Steady'] },
  { name: 'Fox', tagline: 'The Clever Adaptor', icon: '🦊', description: 'Quick-witted and adaptable, you thrive in change. Your cleverness is your superpower, and you find paths others overlook.', traits: ['Clever', 'Adaptable', 'Quick-thinking', 'Resourceful', 'Charming'] },
  { name: 'Butterfly', tagline: 'The Transformative Soul', icon: '🦋', description: 'You believe in transformation and beauty. Your journey has shaped you into someone who embraces change and brings grace to the world.', traits: ['Transformative', 'Graceful', 'Free', 'Colorful', 'Resilient'] },
  { name: 'Lion', tagline: 'The Confident Sovereign', icon: '🦁', description: 'Natural confidence and courage define you. You lead without apology and stand up for what is right. Your roar is heard.', traits: ['Confident', 'Courageous', 'Leader', 'Bold', 'Noble'] },
  { name: 'Turtle', tagline: 'The Patient Sage', icon: '🐢', description: 'Slow and steady wins your race. You carry wisdom in your pace and know that lasting things take time. Your calm is contagious.', traits: ['Patient', 'Steady', 'Wise', 'Grounded', 'Persistent'] },
  { name: 'Elephant', tagline: 'The Empathetic Giant', icon: '🐘', description: 'You never forget and you never abandon your herd. Your emotional depth and loyalty make you a pillar for those around you.', traits: ['Loyal', 'Empathetic', 'Strong memory', 'Gentle', 'Family-oriented'] },
  { name: 'Hawk', tagline: 'The Focused Hunter', icon: '🦅', description: 'You zero in on what matters. Precision and focus are your gifts. When you set a goal, you strike with clarity.', traits: ['Focused', 'Sharp', 'Precise', 'Determined', 'Observant'] },
  { name: 'Deer', tagline: 'The Gentle Spirit', icon: '🦌', description: 'Gentleness is your strength. You move through the world with sensitivity and grace, and you notice the beauty others rush past.', traits: ['Gentle', 'Sensitive', 'Graceful', 'Intuitive', 'Peaceful'] },
  { name: 'Phoenix', tagline: 'The Resilient Rebirth', icon: '🔥', description: 'You have risen from ashes more than once. Your resilience and passion light the way for others. You are proof that we can always begin again.', traits: ['Resilient', 'Passionate', 'Transformative', 'Rising', 'Inspiring'] },
  { name: 'Raven', tagline: 'The Mysterious Mind', icon: '🦅', description: 'Mystery and intelligence surround you. You are drawn to the symbolic and the deep. Your mind sees patterns others cannot.', traits: ['Mysterious', 'Intelligent', 'Symbolic', 'Curious', 'Independent'] },
  { name: 'Rabbit', tagline: 'The Alert Nurturer', icon: '🐰', description: 'Quick, alert, and deeply nurturing. You sense danger and opportunity alike. Your care for others runs deep and quiet.', traits: ['Alert', 'Nurturing', 'Quick', 'Sensitive', 'Fertile creativity'] }
];

// 15 sections, 10 questions each - each option gives points to one animal (0-14)
// Animals are assigned in rotation for balance
const SECTIONS = [
  {
    title: 'Social Energy',
    description: 'How do you recharge and interact with the world?',
    questions: [
      { q: 'After a long week, you prefer to:', options: [{ text: 'Gather with close friends or family', animal: 0 }, { text: 'Spend time alone reading or reflecting', animal: 1 }, { text: 'Go to a party or social event', animal: 2 }, { text: 'Take a solo adventure outdoors', animal: 3 }, { text: 'Stay home and recharge quietly', animal: 4 }] },
      { q: 'In a crowded room, you usually:', options: [{ text: 'Stick with a few people you trust', animal: 0 }, { text: 'Observe from the sidelines first', animal: 1 }, { text: 'Work the room and meet everyone', animal: 2 }, { text: 'Find the most interesting person and go deep', animal: 3 }, { text: 'Feel overwhelmed and need breaks', animal: 11 }] },
      { q: 'Your ideal weekend involves:', options: [{ text: 'Quality time with your pack', animal: 0 }, { text: 'Quiet contemplation or learning', animal: 1 }, { text: 'Something fun and spontaneous with others', animal: 2 }, { text: 'A challenge or adventure', animal: 3 }, { text: 'Rest and simple pleasures', animal: 8 }] },
      { q: 'When meeting someone new, you:', options: [{ text: 'Take time to build trust', animal: 0 }, { text: 'Listen more than you talk', animal: 1 }, { text: 'Get excited and share openly', animal: 2 }, { text: 'Assess them quickly', animal: 10 }, { text: 'Stay warm but guarded', animal: 4 }] },
      { q: 'Your energy level in groups is:', options: [{ text: 'High with people I care about', animal: 0 }, { text: 'Conserved—I prefer depth over breadth', animal: 1 }, { text: 'High—I feed off the crowd', animal: 2 }, { text: 'Variable—I need space to recharge', animal: 3 }, { text: 'Steady and calm', animal: 8 }] },
      { q: 'You feel most like yourself when:', options: [{ text: 'Protecting or supporting my people', animal: 0 }, { text: 'Alone with my thoughts', animal: 1 }, { text: 'Making others laugh or smile', animal: 2 }, { text: 'Pushing my limits', animal: 3 }, { text: 'In nature or a quiet place', animal: 11 }] },
      { q: 'Small talk makes you:', options: [{ text: 'Prefer to skip to real conversation', animal: 0 }, { text: 'Uncomfortable—I like substance', animal: 1 }, { text: 'Happy—I can chat with anyone', animal: 2 }, { text: 'Impatient', animal: 10 }, { text: 'Okay if it leads somewhere', animal: 5 }] },
      { q: 'Your social circle is best described as:', options: [{ text: 'Small and fiercely loyal', animal: 0 }, { text: 'A few deep connections', animal: 1 }, { text: 'Wide and diverse', animal: 2 }, { text: 'Select—only the best', animal: 7 }, { text: 'Ever-changing', animal: 6 }] },
      { q: 'When you need support, you:', options: [{ text: 'Turn to my inner circle', animal: 0 }, { text: 'Think it through alone first', animal: 1 }, { text: 'Reach out to many people', animal: 2 }, { text: 'Handle it myself', animal: 3 }, { text: 'Seek one trusted person', animal: 9 }] },
      { q: 'Balance for you means:', options: [{ text: 'Time with tribe and time to lead', animal: 0 }, { text: 'Solitude and selective connection', animal: 1 }, { text: 'Fun and meaningful connection', animal: 2 }, { text: 'Freedom and achievement', animal: 3 }, { text: 'Rest and gentle activity', animal: 14 }] }
    ]
  },
  {
    title: 'Decision Making',
    description: 'How do you approach choices and crossroads?',
    questions: [
      { q: 'When facing a big decision, you:', options: [{ text: 'Consult my trusted ones first', animal: 0 }, { text: 'Research and weigh options carefully', animal: 1 }, { text: 'Go with my gut and adjust later', animal: 2 }, { text: 'Choose the option that offers the most freedom', animal: 3 }, { text: 'Take my time—no rush', animal: 8 }] },
      { q: 'Your decision-making style is:', options: [{ text: 'Collaborative with my pack', animal: 0 }, { text: 'Analytical and thoughtful', animal: 1 }, { text: 'Intuitive and quick', animal: 2 }, { text: 'Bold and decisive', animal: 7 }, { text: 'Consider all angles slowly', animal: 13 }] },
      { q: 'You regret most when you:', options: [{ text: 'Let down someone I care about', animal: 0 }, { text: 'Act without enough information', animal: 1 }, { text: 'Miss a chance for connection', animal: 2 }, { text: 'Play it too safe', animal: 3 }, { text: 'Rush and make a mess', animal: 8 }] },
      { q: 'Under pressure, you tend to:', options: [{ text: 'Protect the group’s interest', animal: 0 }, { text: 'Step back and observe', animal: 1 }, { text: 'Stay flexible and adapt', animal: 2 }, { text: 'Double down on your choice', animal: 7 }, { text: 'Find a creative workaround', animal: 5 }] },
      { q: 'The best decisions come from:', options: [{ text: 'Trust and loyalty', animal: 0 }, { text: 'Wisdom and patience', animal: 1 }, { text: 'Instinct and heart', animal: 2 }, { text: 'Vision and courage', animal: 3 }, { text: 'Logic and pattern', animal: 13 }] },
      { q: 'When others disagree with your choice, you:', options: [{ text: 'Listen but stand by my tribe', animal: 0 }, { text: 'Reconsider if they have a point', animal: 1 }, { text: 'Try to find common ground', animal: 2 }, { text: 'Stay firm if I believe in it', animal: 7 }, { text: 'Adapt if the new way is better', animal: 5 }] },
      { q: 'You make the best choices when:', options: [{ text: 'My people are considered', animal: 0 }, { text: 'I have quiet time to think', animal: 1 }, { text: 'I’m in a good mood', animal: 2 }, { text: 'I’m clear on my goals', animal: 10 }, { text: 'I’m not rushed', animal: 8 }] },
      { q: 'Risk-taking for you is:', options: [{ text: 'Worth it for my pack', animal: 0 }, { text: 'Calculated, not reckless', animal: 1 }, { text: 'Part of the fun', animal: 2 }, { text: 'Essential to growth', animal: 12 }, { text: 'Only when necessary', animal: 4 }] },
      { q: 'You trust your decisions when:', options: [{ text: 'They align with my values and people', animal: 0 }, { text: 'I’ve thought them through', animal: 1 }, { text: 'They feel right in my body', animal: 2 }, { text: 'They move me toward my vision', animal: 3 }, { text: 'Time has proven them', animal: 9 }] },
      { q: 'Choosing between heart and head, you:', options: [{ text: 'Heart—loyalty and love first', animal: 0 }, { text: 'Head—but heart has a voice', animal: 1 }, { text: 'Heart—connection matters most', animal: 2 }, { text: 'Depends on the stakes', animal: 10 }, { text: 'Try to align both', animal: 11 }] }
    ]
  },
  {
    title: 'Under Stress',
    description: 'How do you react when pressure builds?',
    questions: [
      { q: 'When stress hits, your first instinct is to:', options: [{ text: 'Protect and support my people', animal: 0 }, { text: 'Withdraw and analyze', animal: 1 }, { text: 'Seek connection and talk it out', animal: 2 }, { text: 'Take action and fix it', animal: 3 }, { text: 'Find a quiet place to regroup', animal: 4 }] },
      { q: 'Your stress relief looks like:', options: [{ text: 'Being with those I trust', animal: 0 }, { text: 'Solitude and reflection', animal: 1 }, { text: 'Fun, play, or laughter', animal: 2 }, { text: 'Physical activity or challenge', animal: 7 }, { text: 'Nature or slow movement', animal: 11 }] },
      { q: 'In a crisis, you are the one who:', options: [{ text: 'Holds the group together', animal: 0 }, { text: 'Stays calm and thinks clearly', animal: 1 }, { text: 'Lightens the mood', animal: 2 }, { text: 'Takes charge', animal: 7 }, { text: 'Finds a way through', animal: 12 }] },
      { q: 'When overwhelmed, you might:', options: [{ text: 'Snap at those closest', animal: 0 }, { text: 'Shut down temporarily', animal: 1 }, { text: 'Talk it out with anyone', animal: 2 }, { text: 'Push harder', animal: 3 }, { text: 'Retreat to recharge', animal: 14 }] },
      { q: 'Stress makes you feel:', options: [{ text: 'Responsible for others', animal: 0 }, { text: 'Like you need to figure it out', animal: 1 }, { text: 'Like you need people', animal: 2 }, { text: 'Restless to act', animal: 3 }, { text: 'Like hiding until it passes', animal: 11 }] },
      { q: 'You recover from stress by:', options: [{ text: 'Reconnecting with my pack', animal: 0 }, { text: 'Understanding what happened', animal: 1 }, { text: 'Doing something fun', animal: 2 }, { text: 'Achieving something', animal: 7 }, { text: 'Rest and simplicity', animal: 8 }] },
      { q: 'Under pressure, your mind:', options: [{ text: 'Focuses on who might get hurt', animal: 0 }, { text: 'Seeks patterns and solutions', animal: 1 }, { text: 'Seeks comfort and support', animal: 2 }, { text: 'Plans the next move', animal: 10 }, { text: 'Slows down to cope', animal: 8 }] },
      { q: 'You handle deadlines by:', options: [{ text: 'Making sure the team is okay first', animal: 0 }, { text: 'Breaking it down and executing', animal: 1 }, { text: 'Working with others to get it done', animal: 2 }, { text: 'Focusing and delivering', animal: 10 }, { text: 'Steady pace, no panic', animal: 8 }] },
      { q: 'When someone else is stressed, you:', options: [{ text: 'Stand by them no matter what', animal: 0 }, { text: 'Offer perspective or advice', animal: 1 }, { text: 'Listen and try to cheer them up', animal: 2 }, { text: 'Help them take action', animal: 7 }, { text: 'Give them space or gentle support', animal: 11 }] },
      { q: 'Your relationship with stress is:', options: [{ text: 'I carry it for my people', animal: 0 }, { text: 'I manage it with logic', animal: 1 }, { text: 'I diffuse it with connection', animal: 2 }, { text: 'I use it as fuel', animal: 12 }, { text: 'I avoid it when possible', animal: 14 }] }
    ]
  },
  {
    title: 'In Leadership',
    description: 'How do you lead or influence others?',
    questions: [
      { q: 'Your leadership style is:', options: [{ text: 'Leading the pack from within', animal: 0 }, { text: 'Guiding with wisdom, not force', animal: 1 }, { text: 'Inspiring through joy and connection', animal: 2 }, { text: 'Setting the vision and soaring ahead', animal: 3 }, { text: 'Leading by example and strength', animal: 7 }] },
      { q: 'You prefer to lead by:', options: [{ text: 'Loyalty and trust', animal: 0 }, { text: 'Knowledge and insight', animal: 1 }, { text: 'Enthusiasm and inclusion', animal: 2 }, { text: 'Courage and bold moves', animal: 7 }, { text: 'Patience and consistency', animal: 8 }] },
      { q: 'When your team struggles, you:', options: [{ text: 'Protect and support them', animal: 0 }, { text: 'Analyze and advise', animal: 1 }, { text: 'Boost morale and connect', animal: 2 }, { text: 'Push them to rise', animal: 3 }, { text: 'Stay calm and steady', animal: 8 }] },
      { q: 'You earn respect through:', options: [{ text: 'Being there for your people', animal: 0 }, { text: 'Being right when it matters', animal: 1 }, { text: 'Making people feel valued', animal: 2 }, { text: 'Bold action and vision', animal: 7 }, { text: 'Quiet reliability', animal: 9 }] },
      { q: 'The best leader is one who:', options: [{ text: 'Puts the pack first', animal: 0 }, { text: 'Sees what others miss', animal: 1 }, { text: 'Brings out the best in people', animal: 2 }, { text: 'Inspires others to fly', animal: 3 }, { text: 'Stands firm in storms', animal: 12 }] },
      { q: 'You delegate by:', options: [{ text: 'Trusting your inner circle', animal: 0 }, { text: 'Matching task to strength', animal: 1 }, { text: 'Keeping everyone involved', animal: 2 }, { text: 'Setting clear goals', animal: 10 }, { text: 'Giving space and support', animal: 11 }] },
      { q: 'Conflict in your team makes you:', options: [{ text: 'Step in to protect harmony', animal: 0 }, { text: 'Listen to all sides', animal: 1 }, { text: 'Mediate and reconnect', animal: 2 }, { text: 'Make the final call', animal: 7 }, { text: 'Seek a fair solution', animal: 9 }] },
      { q: 'Your team would describe you as:', options: [{ text: 'The one who has our back', animal: 0 }, { text: 'The one with the plan', animal: 1 }, { text: 'The one who makes it fun', animal: 2 }, { text: 'The one who pushes us', animal: 3 }, { text: 'The one who stays calm', animal: 8 }] },
      { q: 'You motivate others by:', options: [{ text: 'Showing loyalty and commitment', animal: 0 }, { text: 'Sharing insight and clarity', animal: 1 }, { text: 'Celebrating and connecting', animal: 2 }, { text: 'Setting a high bar', animal: 7 }, { text: 'Being steady and dependable', animal: 9 }] },
      { q: 'Leadership to you means:', options: [{ text: 'Responsibility for my pack', animal: 0 }, { text: 'Seeing further and guiding', animal: 1 }, { text: 'Lifting others up', animal: 2 }, { text: 'Freedom to shape the future', animal: 3 }, { text: 'Rising again after failure', animal: 12 }] }
    ]
  },
  {
    title: 'Creativity & Expression',
    description: 'How do you create and share your inner world?',
    questions: [
      { q: 'You express yourself best through:', options: [{ text: 'Actions that protect or provide', animal: 0 }, { text: 'Writing, art, or deep thought', animal: 1 }, { text: 'Music, play, or connection', animal: 2 }, { text: 'Bold projects or adventures', animal: 3 }, { text: 'Transformation and reinvention', animal: 6 }] },
      { q: 'Your creativity is sparked by:', options: [{ text: 'My people and their needs', animal: 0 }, { text: 'Quiet observation', animal: 1 }, { text: 'Other people and joy', animal: 2 }, { text: 'Challenge and freedom', animal: 3 }, { text: 'Change and possibility', animal: 12 }] },
      { q: 'When creating, you prefer:', options: [{ text: 'Collaborating with my tribe', animal: 0 }, { text: 'Solitude and focus', animal: 1 }, { text: 'Play and experimentation', animal: 2 }, { text: 'Big, ambitious ideas', animal: 7 }, { text: 'Slow, meaningful progress', animal: 8 }] },
      { q: 'You see creativity as:', options: [{ text: 'A way to serve and connect', animal: 0 }, { text: 'A path to truth', animal: 1 }, { text: 'A source of joy and connection', animal: 2 }, { text: 'A way to stand out', animal: 7 }, { text: 'Rebirth and new forms', animal: 12 }] },
      { q: 'Your style is best described as:', options: [{ text: 'Grounded and loyal', animal: 0 }, { text: 'Subtle and thoughtful', animal: 1 }, { text: 'Vibrant and social', animal: 2 }, { text: 'Bold and unmistakable', animal: 7 }, { text: 'Evolving and graceful', animal: 6 }] },
      { q: 'You share your work when:', options: [{ text: 'It serves my people', animal: 0 }, { text: 'It feels complete and right', animal: 1 }, { text: 'It can bring others joy', animal: 2 }, { text: 'It makes an impact', animal: 3 }, { text: 'I’ve transformed it enough', animal: 6 }] },
      { q: 'Creative block for you is solved by:', options: [{ text: 'Connecting with my pack', animal: 0 }, { text: 'Stepping back and observing', animal: 1 }, { text: 'Playing or trying something new', animal: 2 }, { text: 'Taking a risk', animal: 12 }, { text: 'Patience and small steps', animal: 8 }] },
      { q: 'You are most proud of work that:', options: [{ text: 'Helps or honors my people', animal: 0 }, { text: 'Reveals something true', animal: 1 }, { text: 'Brings people together', animal: 2 }, { text: 'Pushes boundaries', animal: 3 }, { text: 'Shows growth and change', animal: 6 }] },
      { q: 'Your inner world is:', options: [{ text: 'Centered on my tribe', animal: 0 }, { text: 'Rich with observation', animal: 1 }, { text: 'Full of connection and feeling', animal: 2 }, { text: 'Focused on vision', animal: 3 }, { text: 'Mysterious and layered', animal: 13 }] },
      { q: 'Expression for you is:', options: [{ text: 'Loyalty in action', animal: 0 }, { text: 'Wisdom shared', animal: 1 }, { text: 'Joy multiplied', animal: 2 }, { text: 'Freedom claimed', animal: 3 }, { text: 'Many ideas, quick output', animal: 14 }] }
    ]
  },
  {
    title: 'In Relationships',
    description: 'How do you love and connect with others?',
    questions: [
      { q: 'In love, you are:', options: [{ text: 'Fiercely loyal and protective', animal: 0 }, { text: 'Deep and selective', animal: 1 }, { text: 'Warm, playful, and open', animal: 2 }, { text: 'Passionate and bold', animal: 7 }, { text: 'Steady and devoted', animal: 9 }] },
      { q: 'You show love by:', options: [{ text: 'Being there through everything', animal: 0 }, { text: 'Understanding deeply', animal: 1 }, { text: 'Making them laugh and feel seen', animal: 2 }, { text: 'Challenging them to grow', animal: 3 }, { text: 'Remembering and caring for details', animal: 9 }] },
      { q: 'Your ideal partner is someone who:', options: [{ text: 'Is part of my pack for life', animal: 0 }, { text: 'Gets my mind and soul', animal: 1 }, { text: 'Brings joy and connection', animal: 2 }, { text: 'Shares my vision and courage', animal: 3 }, { text: 'Is gentle and patient', animal: 11 }] },
      { q: 'When conflict arises with a partner, you:', options: [{ text: 'Protect the relationship first', animal: 0 }, { text: 'Need space to process', animal: 1 }, { text: 'Want to talk it out quickly', animal: 2 }, { text: 'Stand your ground if needed', animal: 7 }, { text: 'Seek peace and understanding', animal: 11 }] },
      { q: 'Trust for you is built through:', options: [{ text: 'Time and proven loyalty', animal: 0 }, { text: 'Honest, deep conversation', animal: 1 }, { text: 'Shared joy and vulnerability', animal: 2 }, { text: 'Respect and strength', animal: 7 }, { text: 'Consistency and care', animal: 9 }] },
      { q: 'You need from a relationship:', options: [{ text: 'To be their person, no matter what', animal: 0 }, { text: 'Depth and intellectual connection', animal: 1 }, { text: 'Fun, affection, and connection', animal: 2 }, { text: 'Freedom and growth', animal: 3 }, { text: 'Safety and gentleness', animal: 11 }] },
      { q: 'Your attachment style leans:', options: [{ text: 'Loyal and committed', animal: 0 }, { text: 'Cautious until sure', animal: 1 }, { text: 'Warm and attached', animal: 2 }, { text: 'Independent but devoted', animal: 3 }, { text: 'Nurturing and steady', animal: 14 }] },
      { q: 'You feel most loved when:', options: [{ text: 'They have my back like family', animal: 0 }, { text: 'They understand my inner world', animal: 1 }, { text: 'We’re having fun together', animal: 2 }, { text: 'They respect my strength', animal: 7 }, { text: 'They remember and care for me', animal: 9 }] },
      { q: 'Romance to you is:', options: [{ text: 'Loyalty and shared life', animal: 0 }, { text: 'Soul-deep connection', animal: 1 }, { text: 'Playfulness and joy', animal: 2 }, { text: 'Passion and adventure', animal: 7 }, { text: 'Gentle, steady care', animal: 11 }] },
      { q: 'You struggle in relationships when:', options: [{ text: 'Loyalty is questioned', animal: 0 }, { text: 'There’s no depth', animal: 1 }, { text: 'There’s no fun or connection', animal: 2 }, { text: 'I feel trapped', animal: 3 }, { text: 'There’s too much drama', animal: 8 }] }
    ]
  },
  {
    title: 'Learning Style',
    description: 'How do you absorb and use new information?',
    questions: [
      { q: 'You learn best by:', options: [{ text: 'Doing with people I trust', animal: 0 }, { text: 'Reading, observing, and thinking', animal: 1 }, { text: 'Trying things with others', animal: 2 }, { text: 'Doing it myself, hands-on', animal: 3 }, { text: 'Taking my time and repeating', animal: 8 }] },
      { q: 'When learning something new, you:', options: [{ text: 'Ask my circle for guidance', animal: 0 }, { text: 'Research thoroughly first', animal: 1 }, { text: 'Jump in and learn as you go', animal: 2 }, { text: 'Focus until you get it', animal: 10 }, { text: 'Look for patterns', animal: 13 }] },
      { q: 'Your ideal teacher is:', options: [{ text: 'Someone who has earned my trust', animal: 0 }, { text: 'Wise and clear', animal: 1 }, { text: 'Fun and engaging', animal: 2 }, { text: 'Challenging and bold', animal: 7 }, { text: 'Patient and steady', animal: 8 }] },
      { q: 'You retain information when:', options: [{ text: 'It matters to my people', animal: 0 }, { text: 'It connects to what I know', animal: 1 }, { text: 'It’s tied to an experience', animal: 2 }, { text: 'I use it immediately', animal: 10 }, { text: 'I revisit it over time', animal: 9 }] },
      { q: 'Mistakes in learning make you:', options: [{ text: 'Worry about letting others down', animal: 0 }, { text: 'Analyze what went wrong', animal: 1 }, { text: 'Laugh and try again', animal: 2 }, { text: 'More determined', animal: 12 }, { text: 'Cautious next time', animal: 14 }] },
      { q: 'You are drawn to learning about:', options: [{ text: 'People and relationships', animal: 0 }, { text: 'Hidden truths and systems', animal: 1 }, { text: 'Emotions and connection', animal: 2 }, { text: 'Success and achievement', animal: 7 }, { text: 'Nature and cycles', animal: 6 }] },
      { q: 'In a classroom or course, you:', options: [{ text: 'Connect with a few and learn together', animal: 0 }, { text: 'Listen and take notes', animal: 1 }, { text: 'Participate and discuss', animal: 2 }, { text: 'Focus on the goal', animal: 10 }, { text: 'Need to go at my own pace', animal: 8 }] },
      { q: 'Curiosity for you is:', options: [{ text: 'Driven by my pack’s needs', animal: 0 }, { text: 'Endless and deep', animal: 1 }, { text: 'Social and playful', animal: 2 }, { text: 'Directed toward mastery', animal: 10 }, { text: 'Broad and quick', animal: 13 }] },
      { q: 'You explain things to others by:', options: [{ text: 'Showing and doing together', animal: 0 }, { text: 'Breaking it down clearly', animal: 1 }, { text: 'Making it fun and relatable', animal: 2 }, { text: 'Getting to the point', animal: 10 }, { text: 'Using stories and symbols', animal: 13 }] },
      { q: 'Learning feels complete when:', options: [{ text: 'I can use it for my people', animal: 0 }, { text: 'I understand the full picture', animal: 1 }, { text: 'I can share it with others', animal: 2 }, { text: 'I’ve mastered it', animal: 7 }, { text: 'It’s part of who I am', animal: 9 }] }
    ]
  },
  {
    title: 'Conflict Resolution',
    description: 'How do you handle disagreement and tension?',
    questions: [
      { q: 'When conflict arises, you first:', options: [{ text: 'Protect my people from harm', animal: 0 }, { text: 'Observe and understand', animal: 1 }, { text: 'Try to find common ground', animal: 2 }, { text: 'Address it directly', animal: 7 }, { text: 'Step back to calm down', animal: 11 }] },
      { q: 'Your go-to conflict style is:', options: [{ text: 'Stand with my pack', animal: 0 }, { text: 'Logic and fairness', animal: 1 }, { text: 'Mediation and connection', animal: 2 }, { text: 'Firm and clear', animal: 7 }, { text: 'Avoid or deflect', animal: 5 }] },
      { q: 'You find it hardest to conflict with:', options: [{ text: 'Family or close friends', animal: 0 }, { text: 'People I respect', animal: 1 }, { text: 'Anyone—I hate tension', animal: 2 }, { text: 'People who block my goals', animal: 10 }, { text: 'Those who are fragile', animal: 11 }] },
      { q: 'After a disagreement, you:', options: [{ text: 'Need to restore the bond', animal: 0 }, { text: 'Need time to process', animal: 1 }, { text: 'Want to reconnect quickly', animal: 2 }, { text: 'Move on if resolved', animal: 7 }, { text: 'Hope for peace', animal: 8 }] },
      { q: 'You believe conflict is best resolved by:', options: [{ text: 'Remembering we’re on the same side', animal: 0 }, { text: 'Understanding all perspectives', animal: 1 }, { text: 'Talking and listening', animal: 2 }, { text: 'Clear boundaries and respect', animal: 7 }, { text: 'Time and patience', animal: 8 }] },
      { q: 'When someone attacks your loved one, you:', options: [{ text: 'Step in immediately', animal: 0 }, { text: 'Assess before acting', animal: 1 }, { text: 'Try to de-escalate', animal: 2 }, { text: 'Confront firmly', animal: 7 }, { text: 'Shield and protect', animal: 4 }] },
      { q: 'You avoid conflict when:', options: [{ text: 'It would split my pack', animal: 0 }, { text: 'Emotions are too high', animal: 1 }, { text: 'It would hurt the relationship', animal: 2 }, { text: 'It’s not worth my energy', animal: 10 }, { text: 'I can find another way', animal: 5 }] },
      { q: 'In a heated argument, you:', options: [{ text: 'Focus on protecting what matters', animal: 0 }, { text: 'Try to bring in facts', animal: 1 }, { text: 'Try to calm and connect', animal: 2 }, { text: 'Hold your position', animal: 7 }, { text: 'Retreat to avoid saying something bad', animal: 11 }] },
      { q: 'You forgive when:', options: [{ text: 'My person shows they’re still loyal', animal: 0 }, { text: 'I understand why it happened', animal: 1 }, { text: 'We’ve reconnected', animal: 2 }, { text: 'They’ve earned respect again', animal: 7 }, { text: 'Time has passed and they’ve shown care', animal: 9 }] },
      { q: 'The goal of conflict for you is:', options: [{ text: 'Keeping the pack together', animal: 0 }, { text: 'Truth and resolution', animal: 1 }, { text: 'Restored connection', animal: 2 }, { text: 'Clear outcome', animal: 10 }, { text: 'Peace and balance', animal: 11 }] }
    ]
  },
  {
    title: 'Life Goals & Purpose',
    description: 'What drives you and what do you seek?',
    questions: [
      { q: 'Your biggest life goal is:', options: [{ text: 'To protect and provide for my people', animal: 0 }, { text: 'To understand and share wisdom', animal: 1 }, { text: 'To spread joy and connection', animal: 2 }, { text: 'To achieve something great', animal: 3 }, { text: 'To leave a legacy of care', animal: 9 }] },
      { q: 'You feel purposeful when:', options: [{ text: 'My pack is safe and happy', animal: 0 }, { text: 'I’ve gained or shared insight', animal: 1 }, { text: 'I’ve made someone’s day better', animal: 2 }, { text: 'I’ve broken a limit', animal: 12 }, { text: 'I’ve been steady and true', animal: 8 }] },
      { q: 'Success to you means:', options: [{ text: 'Loyal relationships that last', animal: 0 }, { text: 'Wisdom and clarity', animal: 1 }, { text: 'Love and connection', animal: 2 }, { text: 'Freedom and impact', animal: 3 }, { text: 'Growth and transformation', animal: 6 }] },
      { q: 'You would sacrifice for:', options: [{ text: 'My family and closest friends', animal: 0 }, { text: 'Truth and knowledge', animal: 1 }, { text: 'The people I love', animal: 2 }, { text: 'My vision and mission', animal: 7 }, { text: 'A better future', animal: 12 }] },
      { q: 'Your dream life includes:', options: [{ text: 'My people around me, thriving', animal: 0 }, { text: 'Quiet wisdom and impact', animal: 1 }, { text: 'Fun, love, and adventure', animal: 2 }, { text: 'Achievement and recognition', animal: 7 }, { text: 'Peace and simple beauty', animal: 11 }] },
      { q: 'You are motivated by:', options: [{ text: 'Loyalty and responsibility', animal: 0 }, { text: 'Curiosity and truth', animal: 1 }, { text: 'Connection and joy', animal: 2 }, { text: 'Challenge and growth', animal: 3 }, { text: 'Resilience and rebirth', animal: 12 }] },
      { q: 'When you imagine your future, you see:', options: [{ text: 'My pack, strong and together', animal: 0 }, { text: 'A life of learning and teaching', animal: 1 }, { text: 'Laughter and love', animal: 2 }, { text: 'Peaks and horizons', animal: 3 }, { text: 'Steady progress and peace', animal: 8 }] },
      { q: 'You want to be remembered as:', options: [{ text: 'Someone who was always there', animal: 0 }, { text: 'Someone who saw clearly', animal: 1 }, { text: 'Someone who brought joy', animal: 2 }, { text: 'Someone who dared', animal: 7 }, { text: 'Someone who rose again', animal: 12 }] },
      { q: 'Your purpose is tied to:', options: [{ text: 'My people and community', animal: 0 }, { text: 'Knowledge and insight', animal: 1 }, { text: 'Love and connection', animal: 2 }, { text: 'Achievement and freedom', animal: 3 }, { text: 'Transformation', animal: 6 }] },
      { q: 'You feel you’re on the right path when:', options: [{ text: 'My tribe is with me', animal: 0 }, { text: 'I’m learning and growing', animal: 1 }, { text: 'I’m making real connections', animal: 2 }, { text: 'I’m moving toward my vision', animal: 3 }, { text: 'I’m at peace with my choices', animal: 11 }] }
    ]
  },
  {
    title: 'Connection to Nature',
    description: 'How do you relate to the natural world?',
    questions: [
      { q: 'You feel most at peace in:', options: [{ text: 'The woods or wild places', animal: 0 }, { text: 'Night or twilight', animal: 1 }, { text: 'Water—ocean, lake, or river', animal: 2 }, { text: 'High places—mountains, peaks', animal: 3 }, { text: 'Forests and quiet green', animal: 4 }] },
      { q: 'Your ideal nature experience is:', options: [{ text: 'Exploring with my people', animal: 0 }, { text: 'Sitting still and observing', animal: 1 }, { text: 'Swimming or playing in nature', animal: 2 }, { text: 'Climbing or reaching a summit', animal: 3 }, { text: 'A slow walk, no rush', animal: 8 }] },
      { q: 'Animals you’re drawn to:', options: [{ text: 'Pack animals—wolves, dogs', animal: 0 }, { text: 'Night creatures—owls, bats', animal: 1 }, { text: 'Social, playful ones', animal: 2 }, { text: 'Birds of prey, eagles', animal: 3 }, { text: 'Gentle giants', animal: 9 }] },
      { q: 'Weather that matches your mood is:', options: [{ text: 'Stormy but strong', animal: 0 }, { text: 'Clear night sky', animal: 1 }, { text: 'Sunny and warm', animal: 2 }, { text: 'Wind and open sky', animal: 3 }, { text: 'Soft rain or calm', animal: 11 }] },
      { q: 'You connect to nature by:', options: [{ text: 'Being part of a group outdoors', animal: 0 }, { text: 'Watching and listening', animal: 1 }, { text: 'Playing and feeling it', animal: 2 }, { text: 'Challenging myself in it', animal: 3 }, { text: 'Moving slowly through it', animal: 8 }] },
      { q: 'The natural world teaches you:', options: [{ text: 'Strength in numbers', animal: 0 }, { text: 'Patience and cycles', animal: 1 }, { text: 'Joy and flow', animal: 2 }, { text: 'Freedom and perspective', animal: 3 }, { text: 'Renewal and change', animal: 6 }] },
      { q: 'You’d rather be in nature:', options: [{ text: 'With my pack', animal: 0 }, { text: 'Alone at night', animal: 1 }, { text: 'With friends, having fun', animal: 2 }, { text: 'Pushing limits', animal: 7 }, { text: 'Quiet and undisturbed', animal: 11 }] },
      { q: 'Your spirit feels most free when:', options: [{ text: 'Running with my tribe', animal: 0 }, { text: 'Under the stars', animal: 1 }, { text: 'In or near water', animal: 2 }, { text: 'Above the world', animal: 3 }, { text: 'In a garden or forest', animal: 14 }] },
      { q: 'Nature reminds you that:', options: [{ text: 'We need each other', animal: 0 }, { text: 'There are deeper rhythms', animal: 1 }, { text: 'Life is meant to be lived', animal: 2 }, { text: 'We can soar', animal: 3 }, { text: 'Everything transforms', animal: 12 }] },
      { q: 'You protect the environment because:', options: [{ text: 'It’s home for all of us', animal: 0 }, { text: 'It holds wisdom', animal: 1 }, { text: 'It brings joy and life', animal: 2 }, { text: 'We need wild places', animal: 3 }, { text: 'Future generations matter', animal: 9 }] }
    ]
  },
  {
    title: 'Communication Style',
    description: 'How do you express yourself and listen?',
    questions: [
      { q: 'You prefer to communicate by:', options: [{ text: 'Actions and loyalty', animal: 0 }, { text: 'Written or careful words', animal: 1 }, { text: 'Tone, humor, and warmth', animal: 2 }, { text: 'Direct and clear', animal: 7 }, { text: 'Stories and symbols', animal: 13 }] },
      { q: 'When you speak, you tend to:', options: [{ text: 'Speak for my pack when needed', animal: 0 }, { text: 'Choose words carefully', animal: 1 }, { text: 'Keep it light and engaging', animal: 2 }, { text: 'Get to the point', animal: 10 }, { text: 'Weave in meaning', animal: 13 }] },
      { q: 'You listen best when:', options: [{ text: 'It’s someone I care about', animal: 0 }, { text: 'There’s substance to absorb', animal: 1 }, { text: 'The vibe is open and warm', animal: 2 }, { text: 'The goal is clear', animal: 10 }, { text: 'There’s a story or depth', animal: 13 }] },
      { q: 'You find it hard to communicate when:', options: [{ text: 'Trust is broken', animal: 0 }, { text: 'Emotions override logic', animal: 1 }, { text: 'There’s no connection', animal: 2 }, { text: 'People are vague', animal: 10 }, { text: 'I’m not heard', animal: 11 }] },
      { q: 'Your messages are often:', options: [{ text: 'Loyal and supportive', animal: 0 }, { text: 'Thoughtful and precise', animal: 1 }, { text: 'Warm and playful', animal: 2 }, { text: 'Bold and clear', animal: 7 }, { text: 'Layered and symbolic', animal: 13 }] },
      { q: 'You use humor to:', options: [{ text: 'Ease tension for my people', animal: 0 }, { text: 'Make a point subtly', animal: 1 }, { text: 'Connect and spread joy', animal: 2 }, { text: 'Assert myself', animal: 7 }, { text: 'Stay light', animal: 5 }] },
      { q: 'In difficult conversations, you:', options: [{ text: 'Focus on protecting the relationship', animal: 0 }, { text: 'Stay calm and logical', animal: 1 }, { text: 'Try to keep warmth', animal: 2 }, { text: 'Say what needs to be said', animal: 7 }, { text: 'Choose words with care', animal: 11 }] },
      { q: 'You express love through:', options: [{ text: 'Being there and showing up', animal: 0 }, { text: 'Understanding and depth', animal: 1 }, { text: 'Words and affection', animal: 2 }, { text: 'Support and challenge', animal: 7 }, { text: 'Small, consistent acts', animal: 9 }] },
      { q: 'Your communication strength is:', options: [{ text: 'Loyalty and consistency', animal: 0 }, { text: 'Clarity and insight', animal: 1 }, { text: 'Warmth and connection', animal: 2 }, { text: 'Directness and impact', animal: 10 }, { text: 'Mystery and depth', animal: 13 }] },
      { q: 'You wish others would:', options: [{ text: 'Trust my intentions', animal: 0 }, { text: 'Listen to the full picture', animal: 1 }, { text: 'Feel the connection', animal: 2 }, { text: 'Respect my view', animal: 7 }, { text: 'Read between the lines', animal: 13 }] }
    ]
  },
  {
    title: 'At Work',
    description: 'How do you operate in professional settings?',
    questions: [
      { q: 'Your work style is:', options: [{ text: 'Team-first and loyal', animal: 0 }, { text: 'Thorough and strategic', animal: 1 }, { text: 'Collaborative and positive', animal: 2 }, { text: 'Goal-focused and driven', animal: 10 }, { text: 'Steady and reliable', animal: 8 }] },
      { q: 'You thrive in workplaces that:', options: [{ text: 'Value loyalty and trust', animal: 0 }, { text: 'Allow deep focus', animal: 1 }, { text: 'Encourage connection', animal: 2 }, { text: 'Reward bold results', animal: 7 }, { text: 'Allow flexible pace', animal: 8 }] },
      { q: 'Your ideal role involves:', options: [{ text: 'Leading or protecting a team', animal: 0 }, { text: 'Analysis and strategy', animal: 1 }, { text: 'People and culture', animal: 2 }, { text: 'Vision and execution', animal: 3 }, { text: 'Long-term projects', animal: 9 }] },
      { q: 'When the project gets tough, you:', options: [{ text: 'Rally the team', animal: 0 }, { text: 'Find the root cause', animal: 1 }, { text: 'Keep morale up', animal: 2 }, { text: 'Push through', animal: 12 }, { text: 'Stay calm and persistent', animal: 8 }] },
      { q: 'You prefer feedback that is:', options: [{ text: 'Direct but respectful', animal: 0 }, { text: 'Detailed and clear', animal: 1 }, { text: 'Constructive and kind', animal: 2 }, { text: 'Honest and bold', animal: 7 }, { text: 'Specific and fair', animal: 10 }] },
      { q: 'Your colleagues would say you are:', options: [{ text: 'The one who has our back', animal: 0 }, { text: 'The one who thinks ahead', animal: 1 }, { text: 'The one who lifts the mood', animal: 2 }, { text: 'The one who gets it done', animal: 10 }, { text: 'The one who never quits', animal: 12 }] },
      { q: 'You balance work and life by:', options: [{ text: 'Making time for my people', animal: 0 }, { text: 'Protecting quiet time', animal: 1 }, { text: 'Keeping fun in the mix', animal: 2 }, { text: 'Setting clear boundaries', animal: 7 }, { text: 'Pacing myself', animal: 8 }] },
      { q: 'Success at work means:', options: [{ text: 'My team wins together', animal: 0 }, { text: 'Quality and impact', animal: 1 }, { text: 'Positive relationships', animal: 2 }, { text: 'Recognition and growth', animal: 7 }, { text: 'Consistent delivery', animal: 9 }] },
      { q: 'You lead meetings by:', options: [{ text: 'Making sure everyone is heard', animal: 0 }, { text: 'Keeping focus on the goal', animal: 1 }, { text: 'Keeping energy up', animal: 2 }, { text: 'Driving decisions', animal: 10 }, { text: 'Staying organized', animal: 8 }] },
      { q: 'Your dream job has:', options: [{ text: 'A team I believe in', animal: 0 }, { text: 'Depth and challenge', animal: 1 }, { text: 'People and purpose', animal: 2 }, { text: 'Freedom and impact', animal: 3 }, { text: 'Stability and meaning', animal: 9 }] }
    ]
  },
  {
    title: 'With Friends',
    description: 'How do you show up in friendship?',
    questions: [
      { q: 'You are the friend who:', options: [{ text: 'Is there at 3 a.m. no questions', animal: 0 }, { text: 'Gives the best advice', animal: 1 }, { text: 'Makes every hangout fun', animal: 2 }, { text: 'Pushes them to go for it', animal: 3 }, { text: 'Remembers every detail', animal: 9 }] },
      { q: 'Your friendship style is:', options: [{ text: 'Loyal for life', animal: 0 }, { text: 'Selective but deep', animal: 1 }, { text: 'Warm and inclusive', animal: 2 }, { text: 'Real and direct', animal: 7 }, { text: 'Steady and caring', animal: 14 }] },
      { q: 'You show up for friends by:', options: [{ text: 'Being there through everything', animal: 0 }, { text: 'Listening and advising', animal: 1 }, { text: 'Bringing joy and support', animal: 2 }, { text: 'Challenging them when needed', animal: 7 }, { text: 'Small, consistent gestures', animal: 11 }] },
      { q: 'Your friend group is:', options: [{ text: 'Small and bonded', animal: 0 }, { text: 'A few true friends', animal: 1 }, { text: 'Wide and diverse', animal: 2 }, { text: 'Quality over quantity', animal: 7 }, { text: 'Ever-evolving', animal: 6 }] },
      { q: 'When a friend is in trouble, you:', options: [{ text: 'Drop everything', animal: 0 }, { text: 'Help them think it through', animal: 1 }, { text: 'Be there and lift their spirits', animal: 2 }, { text: 'Help them take action', animal: 7 }, { text: 'Offer gentle support', animal: 11 }] },
      { q: 'You bond with friends over:', options: [{ text: 'Shared loyalty and history', animal: 0 }, { text: 'Deep conversations', animal: 1 }, { text: 'Laughter and experiences', animal: 2 }, { text: 'Adventures and goals', animal: 3 }, { text: 'Quiet understanding', animal: 11 }] },
      { q: 'You find it hard to be friends with:', options: [{ text: 'Anyone who betrays trust', animal: 0 }, { text: 'People who don’t think', animal: 1 }, { text: 'People who are cold', animal: 2 }, { text: 'People who hold back', animal: 7 }, { text: 'Drama and chaos', animal: 8 }] },
      { q: 'Your friends would say you’re:', options: [{ text: 'The most loyal', animal: 0 }, { text: 'The wisest', animal: 1 }, { text: 'The most fun', animal: 2 }, { text: 'The most real', animal: 7 }, { text: 'The most nurturing', animal: 14 }] },
      { q: 'You make new friends by:', options: [{ text: 'Letting them in slowly', animal: 0 }, { text: 'Connecting on depth', animal: 1 }, { text: 'Being open and warm', animal: 2 }, { text: 'Being yourself boldly', animal: 7 }, { text: 'Showing care over time', animal: 9 }] },
      { q: 'Friendship to you is:', options: [{ text: 'Family you choose', animal: 0 }, { text: 'Soul-level connection', animal: 1 }, { text: 'Joy and support', animal: 2 }, { text: 'Mutual respect and growth', animal: 7 }, { text: 'Safe, gentle space', animal: 11 }] }
    ]
  },
  {
    title: 'Facing Change',
    description: 'How do you respond to life’s shifts?',
    questions: [
      { q: 'When life suddenly changes, you:', options: [{ text: 'First check on my people', animal: 0 }, { text: 'Pause and assess', animal: 1 }, { text: 'Lean on my support system', animal: 2 }, { text: 'Adapt and find a new path', animal: 5 }, { text: 'Rise to the challenge', animal: 12 }] },
      { q: 'Change makes you feel:', options: [{ text: 'Worried about my pack', animal: 0 }, { text: 'Curious and cautious', animal: 1 }, { text: 'Open to new connections', animal: 2 }, { text: 'Energized', animal: 6 }, { text: 'Resilient', animal: 12 }] },
      { q: 'You embrace change when:', options: [{ text: 'It’s best for my people', animal: 0 }, { text: 'I understand the why', animal: 1 }, { text: 'It brings growth', animal: 2 }, { text: 'It means more freedom', animal: 3 }, { text: 'I’ve transformed with it', animal: 6 }] },
      { q: 'Your approach to uncertainty is:', options: [{ text: 'Stick with my tribe', animal: 0 }, { text: 'Gather information', animal: 1 }, { text: 'Stay flexible', animal: 2 }, { text: 'Take calculated risks', animal: 5 }, { text: 'Trust I’ll rise again', animal: 12 }] },
      { q: 'When a chapter ends, you:', options: [{ text: 'Hold onto my people', animal: 0 }, { text: 'Reflect and learn', animal: 1 }, { text: 'Look for new connections', animal: 2 }, { text: 'Start the next chapter', animal: 3 }, { text: 'Allow time to heal', animal: 12 }] },
      { q: 'You resist change when:', options: [{ text: 'It threatens my pack', animal: 0 }, { text: 'It doesn’t make sense', animal: 1 }, { text: 'It hurts connections', animal: 2 }, { text: 'It feels like a trap', animal: 3 }, { text: 'I’m not ready', animal: 8 }] },
      { q: 'You prepare for change by:', options: [{ text: 'Making sure my people are okay', animal: 0 }, { text: 'Planning and learning', animal: 1 }, { text: 'Staying connected', animal: 2 }, { text: 'Staying adaptable', animal: 5 }, { text: 'Building resilience', animal: 12 }] },
      { q: 'The biggest change you’ve faced:', options: [{ text: 'Something that affected my whole family', animal: 0 }, { text: 'A shift in understanding', animal: 1 }, { text: 'A relationship or loss', animal: 2 }, { text: 'A bold new direction', animal: 3 }, { text: 'A rebirth after hardship', animal: 12 }] },
      { q: 'You help others through change by:', options: [{ text: 'Being their constant', animal: 0 }, { text: 'Offering perspective', animal: 1 }, { text: 'Bringing light and support', animal: 2 }, { text: 'Showing them they can adapt', animal: 5 }, { text: 'Sharing your own comeback story', animal: 12 }] },
      { q: 'Change ultimately teaches you:', options: [{ text: 'Who your real pack is', animal: 0 }, { text: 'Deeper wisdom', animal: 1 }, { text: 'The value of connection', animal: 2 }, { text: 'That you can fly', animal: 3 }, { text: 'That you can rise again', animal: 12 }] }
    ]
  },
  {
    title: 'Inner World & Reflection',
    description: 'How do you relate to your own mind and soul?',
    questions: [
      { q: 'Your inner world is:', options: [{ text: 'Centered on my people', animal: 0 }, { text: 'Rich with thoughts and symbols', animal: 1 }, { text: 'Full of feelings and connections', animal: 2 }, { text: 'Focused on vision and goals', animal: 3 }, { text: 'Mysterious and deep', animal: 13 }] },
      { q: 'You reflect best when:', options: [{ text: 'I’ve done right by my pack', animal: 0 }, { text: 'I’m alone and quiet', animal: 1 }, { text: 'I’ve had good connection', animal: 2 }, { text: 'I’ve achieved something', animal: 7 }, { text: 'In nature or at night', animal: 13 }] },
      { q: 'Your dreams tend to be:', options: [{ text: 'About family or pack', animal: 0 }, { text: 'Symbolic and vivid', animal: 1 }, { text: 'Social or emotional', animal: 2 }, { text: 'Adventurous', animal: 3 }, { text: 'Strange and meaningful', animal: 13 }] },
      { q: 'You know yourself through:', options: [{ text: 'My loyalty and relationships', animal: 0 }, { text: 'Quiet observation of my mind', animal: 1 }, { text: 'My connections and feelings', animal: 2 }, { text: 'My actions and wins', animal: 7 }, { text: 'Patterns and symbols', animal: 13 }] },
      { q: 'Self-doubt for you shows up as:', options: [{ text: 'Am I enough for my people?', animal: 0 }, { text: 'Do I really understand?', animal: 1 }, { text: 'Do people really like me?', animal: 2 }, { text: 'Am I strong enough?', animal: 7 }, { text: 'What does it all mean?', animal: 13 }] },
      { q: 'You find meaning in:', options: [{ text: 'Love and loyalty', animal: 0 }, { text: 'Truth and wisdom', animal: 1 }, { text: 'Connection and joy', animal: 2 }, { text: 'Freedom and achievement', animal: 3 }, { text: 'Mystery and depth', animal: 13 }] },
      { q: 'Your spiritual or reflective side:', options: [{ text: 'Tied to my people and land', animal: 0 }, { text: 'Quiet and contemplative', animal: 1 }, { text: 'Experienced through connection', animal: 2 }, { text: 'Felt in challenge and triumph', animal: 12 }, { text: 'Drawn to symbols and mystery', animal: 13 }] },
      { q: 'You recharge your soul by:', options: [{ text: 'Being with my tribe', animal: 0 }, { text: 'Solitude and reflection', animal: 1 }, { text: 'Joy and connection', animal: 2 }, { text: 'Achievement or adventure', animal: 3 }, { text: 'Exploring the unknown', animal: 13 }] },
      { q: 'Your inner critic says:', options: [{ text: 'You let your people down', animal: 0 }, { text: 'You didn’t think it through', animal: 1 }, { text: 'You weren’t there enough', animal: 2 }, { text: 'You played it safe', animal: 7 }, { text: 'You missed the deeper meaning', animal: 13 }] },
      { q: 'You feel most at peace with yourself when:', options: [{ text: 'My people are okay', animal: 0 }, { text: 'I’ve understood something', animal: 1 }, { text: 'I’ve connected deeply', animal: 2 }, { text: 'I’ve been true to my path', animal: 3 }, { text: 'I’ve embraced the mystery', animal: 13 }] }
    ]
  }
];
