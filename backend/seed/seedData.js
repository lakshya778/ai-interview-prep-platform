require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected');
};

const interviewQuestions = [
  // OS
  { questionText: 'What is a process vs thread?', category: 'CS-Fundamentals', subTopic: 'OS', difficulty: 'Easy' },
  { questionText: 'Explain deadlock and its conditions', category: 'CS-Fundamentals', subTopic: 'OS', difficulty: 'Medium' },
  { questionText: 'What is virtual memory?', category: 'CS-Fundamentals', subTopic: 'OS', difficulty: 'Medium' },
  { questionText: 'Explain paging and segmentation', category: 'CS-Fundamentals', subTopic: 'OS', difficulty: 'Medium' },
  { questionText: 'What is a semaphore?', category: 'CS-Fundamentals', subTopic: 'OS', difficulty: 'Medium' },
  { questionText: 'What is thrashing in OS?', category: 'CS-Fundamentals', subTopic: 'OS', difficulty: 'Medium' },
  { questionText: 'What is a page fault?', category: 'CS-Fundamentals', subTopic: 'OS', difficulty: 'Easy' },
  { questionText: 'Explain benefits of multithreading', category: 'CS-Fundamentals', subTopic: 'OS', difficulty: 'Medium' },
  { questionText: "What is Belady's Anomaly?", category: 'CS-Fundamentals', subTopic: 'OS', difficulty: 'Hard' },
  { questionText: 'Difference between preemptive and non-preemptive scheduling', category: 'CS-Fundamentals', subTopic: 'OS', difficulty: 'Medium' },

  // DBMS
  { questionText: 'What is normalization? Explain 1NF, 2NF, 3NF', category: 'CS-Fundamentals', subTopic: 'DBMS', difficulty: 'Medium' },
  { questionText: 'What is ACID in databases?', category: 'CS-Fundamentals', subTopic: 'DBMS', difficulty: 'Easy' },
  { questionText: 'Difference between SQL and NoSQL', category: 'CS-Fundamentals', subTopic: 'DBMS', difficulty: 'Easy' },
  { questionText: 'What are indexes and how do they work?', category: 'CS-Fundamentals', subTopic: 'DBMS', difficulty: 'Medium' },
  { questionText: 'Explain joins in SQL', category: 'CS-Fundamentals', subTopic: 'DBMS', difficulty: 'Easy' },
  { questionText: 'What are database transactions?', category: 'CS-Fundamentals', subTopic: 'DBMS', difficulty: 'Medium' },
  { questionText: 'What is denormalization and when is it used?', category: 'CS-Fundamentals', subTopic: 'DBMS', difficulty: 'Medium' },
  { questionText: 'Explain the ER model', category: 'CS-Fundamentals', subTopic: 'DBMS', difficulty: 'Easy' },
  { questionText: 'What are database triggers?', category: 'CS-Fundamentals', subTopic: 'DBMS', difficulty: 'Medium' },
  { questionText: 'What is a primary key vs foreign key?', category: 'CS-Fundamentals', subTopic: 'DBMS', difficulty: 'Easy' },

  // CN
  { questionText: 'What is TCP vs UDP?', category: 'CS-Fundamentals', subTopic: 'CN', difficulty: 'Easy' },
  { questionText: 'Explain the OSI model', category: 'CS-Fundamentals', subTopic: 'CN', difficulty: 'Medium' },
  { questionText: 'What is DNS and how does it work?', category: 'CS-Fundamentals', subTopic: 'CN', difficulty: 'Easy' },
  { questionText: 'What happens when you type a URL in browser?', category: 'CS-Fundamentals', subTopic: 'CN', difficulty: 'Medium' },
  { questionText: 'What is HTTP vs HTTPS?', category: 'CS-Fundamentals', subTopic: 'CN', difficulty: 'Easy' },
  { questionText: 'Explain the TCP three-way handshake', category: 'CS-Fundamentals', subTopic: 'CN', difficulty: 'Medium' },
  { questionText: 'What is IP addressing (IPv4 vs IPv6)?', category: 'CS-Fundamentals', subTopic: 'CN', difficulty: 'Medium' },
  { questionText: 'Difference between latency and bandwidth', category: 'CS-Fundamentals', subTopic: 'CN', difficulty: 'Easy' },
  { questionText: 'What is a firewall?', category: 'CS-Fundamentals', subTopic: 'CN', difficulty: 'Easy' },
  { questionText: 'Explain routing in computer networks', category: 'CS-Fundamentals', subTopic: 'CN', difficulty: 'Medium' },

  // OOP
  { questionText: 'Explain the 4 pillars of OOP', category: 'CS-Fundamentals', subTopic: 'OOPs', difficulty: 'Easy' },
  { questionText: 'What is polymorphism with example?', category: 'CS-Fundamentals', subTopic: 'OOPs', difficulty: 'Easy' },
  { questionText: 'Difference between abstract class and interface', category: 'CS-Fundamentals', subTopic: 'OOPs', difficulty: 'Medium' },
  { questionText: 'What is method overloading vs overriding?', category: 'CS-Fundamentals', subTopic: 'OOPs', difficulty: 'Easy' },
  { questionText: 'Explain SOLID principles', category: 'CS-Fundamentals', subTopic: 'OOPs', difficulty: 'Hard' },
  { questionText: 'What are constructors in OOP?', category: 'CS-Fundamentals', subTopic: 'OOPs', difficulty: 'Easy' },
  { questionText: 'How does exception handling work in OOP?', category: 'CS-Fundamentals', subTopic: 'OOPs', difficulty: 'Medium' },
  { questionText: 'What is encapsulation? Give an example', category: 'CS-Fundamentals', subTopic: 'OOPs', difficulty: 'Easy' },
  { questionText: 'What is static vs dynamic binding?', category: 'CS-Fundamentals', subTopic: 'OOPs', difficulty: 'Medium' },
  { questionText: 'What is composition vs inheritance?', category: 'CS-Fundamentals', subTopic: 'OOPs', difficulty: 'Medium' },

  // HR
  { questionText: 'Tell me about yourself', category: 'HR-Behavioral', subTopic: 'Self Introduction', difficulty: 'Easy' },
  { questionText: 'What are your strengths and weaknesses?', category: 'HR-Behavioral', subTopic: 'Self Awareness', difficulty: 'Easy' },
  { questionText: 'Where do you see yourself in 5 years?', category: 'HR-Behavioral', subTopic: 'Career Goals', difficulty: 'Easy' },
  { questionText: 'Why do you want to join our company?', category: 'HR-Behavioral', subTopic: 'Motivation', difficulty: 'Medium' },
  { questionText: 'Tell me about a challenge you faced and overcame', category: 'HR-Behavioral', subTopic: 'Problem Solving', difficulty: 'Medium' },
  { questionText: 'Describe a time you worked in a team', category: 'HR-Behavioral', subTopic: 'Teamwork', difficulty: 'Medium' },
  { questionText: 'How do you handle pressure and tight deadlines?', category: 'HR-Behavioral', subTopic: 'Stress Management', difficulty: 'Medium' },
  { questionText: 'What motivates you?', category: 'HR-Behavioral', subTopic: 'Motivation', difficulty: 'Easy' },
  { questionText: 'Why should we hire you?', category: 'HR-Behavioral', subTopic: 'Self Awareness', difficulty: 'Medium' },
  { questionText: 'Describe a failure and what you learned from it', category: 'HR-Behavioral', subTopic: 'Problem Solving', difficulty: 'Medium' },
];

const InterviewQuestion = require('../src/models/Question');

const seed = async () => {
  try {
    await connectDB();
    await InterviewQuestion.deleteMany({});
    await InterviewQuestion.insertMany(interviewQuestions);
    console.log(`✅ Seeded ${interviewQuestions.length} Interview questions`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
};

seed();