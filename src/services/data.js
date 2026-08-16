export const courses = [
  {
    id: 'react-js',
    title: 'React.js Fundamentals',
    category: 'Frontend',
    instructor: 'Maya Chen',
    difficulty: 'Intermediate',
    duration: '6 weeks',
    description:
      'Build interactive user interfaces with reusable components, state management, and modern React patterns used by top product teams.',
    image:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80',
    lessons: [
      { id: 'react-lesson-1', title: 'Welcome to React', description: 'Understand the component model, project structure, and how React renders the UI.' },
      { id: 'react-lesson-2', title: 'State and Props', description: 'Learn how props pass data through components and how state drives updates.' },
      { id: 'react-lesson-3', title: 'Hooks in Practice', description: 'Use useState, useEffect, and custom hooks to build dynamic interfaces.' }
    ],
    curriculum: ['Component architecture', 'Props and state', 'Hooks and effects', 'Routing and rendering patterns']
  },
  {
    id: 'javascript',
    title: 'JavaScript Essentials',
    category: 'Programming',
    instructor: 'Daniel Brooks',
    difficulty: 'Beginner',
    duration: '4 weeks',
    description:
      'Master JavaScript fundamentals, async programming, and modern syntax for real-world web development.',
    image:
      'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&w=900&q=80',
    lessons: [
      { id: 'js-lesson-1', title: 'Variables and Data Types', description: 'Work with strings, numbers, objects, arrays, and primitive types.' },
      { id: 'js-lesson-2', title: 'Functions and Scope', description: 'Write reusable code and understand how scope and closures behave.' },
      { id: 'js-lesson-3', title: 'Async JavaScript', description: 'Handle promises, fetch flows, and event-driven code with confidence.' }
    ],
    curriculum: ['Variables and expressions', 'Functions and arrays', 'DOM manipulation', 'Async patterns and APIs']
  },
  {
    id: 'node-js',
    title: 'Node.js for Developers',
    category: 'Backend Basics',
    instructor: 'Priya Singh',
    difficulty: 'Intermediate',
    duration: '7 weeks',
    description:
      'Learn how Node.js powers scalable APIs, server-side logic, and event-driven application architecture.',
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
    lessons: [
      { id: 'node-lesson-1', title: 'Node Runtime', description: 'Understand the V8 engine, event loop, and server lifecycle.' },
      { id: 'node-lesson-2', title: 'Creating APIs', description: 'Build REST-style endpoints with routing and request handling.' },
      { id: 'node-lesson-3', title: 'Working with Files', description: 'Read, write, and stream file content in Node.js applications.' }
    ],
    curriculum: ['Node runtime basics', 'HTTP servers', 'Modules and package management', 'File I/O and streaming']
  },
  {
    id: 'mongodb',
    title: 'MongoDB for Modern Apps',
    category: 'Database',
    instructor: 'Ethan Ross',
    difficulty: 'Intermediate',
    duration: '5 weeks',
    description:
      'Store and query real application data using MongoDB documents, indexes, and aggregation.',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    lessons: [
      { id: 'mongo-lesson-1', title: 'Collections and Documents', description: 'Learn the document model and how MongoDB structures data.' },
      { id: 'mongo-lesson-2', title: 'CRUD Operations', description: 'Create, read, update, and delete records using Mongo shell and drivers.' },
      { id: 'mongo-lesson-3', title: 'Aggregation Basics', description: 'Group and transform data to answer business questions faster.' }
    ],
    curriculum: ['Document design', 'CRUD operations', 'Indexes and performance', 'Aggregation pipelines']
  },
  {
    id: 'html-css',
    title: 'HTML & CSS Mastery',
    category: 'Web Design',
    instructor: 'Isabella Gray',
    difficulty: 'Beginner',
    duration: '3 weeks',
    description:
      'Design responsive, polished interfaces from scratch using semantic HTML and clean CSS patterns.',
    image:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80',
    lessons: [
      { id: 'html-lesson-1', title: 'Semantic HTML', description: 'Structure accessible pages using semantic elements and content hierarchy.' },
      { id: 'html-lesson-2', title: 'Styling with CSS', description: 'Apply spacing, colors, layouts, and typography to create responsive pages.' },
      { id: 'html-lesson-3', title: 'Responsive Design', description: 'Build layouts that work across screens using flexbox and media queries.' }
    ],
    curriculum: ['Semantic markup', 'Layout systems', 'Typography and color', 'Responsive design fundamentals']
  },
  {
    id: 'python',
    title: 'Python Programming',
    category: 'Programming',
    instructor: 'Camila Torres',
    difficulty: 'Beginner',
    duration: '5 weeks',
    description:
      'Explore Python fundamentals, control flow, data structures, and writing clean scripts for automation.',
    image:
      'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=900&q=80',
    lessons: [
      { id: 'python-lesson-1', title: 'Python Basics', description: 'Learn variables, conditions, and loops with real examples.' },
      { id: 'python-lesson-2', title: 'Lists and Functions', description: 'Work with Python collections and reusable functions.' },
      { id: 'python-lesson-3', title: 'Files and Automation', description: 'Read and process real files with scripts for everyday workflows.' }
    ],
    curriculum: ['Basic syntax', 'Data structures', 'Functions and modules', 'Working with files']
  },
  {
    id: 'data-structures',
    title: 'Data Structures',
    category: 'Computer Science',
    instructor: 'Noah Patel',
    difficulty: 'Advanced',
    duration: '8 weeks',
    description:
      'Understand arrays, stacks, queues, trees, graphs, and algorithmic thinking to solve complex problems.',
    image:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80',
    lessons: [
      { id: 'ds-lesson-1', title: 'Arrays and Lists', description: 'Study linear structures and how data is stored and accessed.' },
      { id: 'ds-lesson-2', title: 'Stacks and Queues', description: 'Learn LIFO and FIFO principles with practical examples.' },
      { id: 'ds-lesson-3', title: 'Trees and Graphs', description: 'Map hierarchical and connected data structures for efficient traversal.' }
    ],
    curriculum: ['Arrays and linked lists', 'Stacks and queues', 'Trees and hashing', 'Graphs and traversal']
  },
  {
    id: 'sql',
    title: 'SQL Fundamentals',
    category: 'Data',
    instructor: 'Olivia Nguyen',
    difficulty: 'Intermediate',
    duration: '4 weeks',
    description:
      'Write efficient SQL queries, design relational schemas, and analyze data using practical database patterns.',
    image:
      'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=900&q=80',
    lessons: [
      { id: 'sql-lesson-1', title: 'Database Concepts', description: 'Understand tables, columns, keys, and relational design principles.' },
      { id: 'sql-lesson-2', title: 'Querying Data', description: 'Filter, sort, and join data to extract meaningful insights.' },
      { id: 'sql-lesson-3', title: 'Functions and Views', description: 'Use aggregates, derived tables, and reusable query objects.' }
    ],
    curriculum: ['Relational schema design', 'SELECT queries and joins', 'Aggregation', 'Views and constraints']
  }
];

export const demoUser = {
  id: 'demo-user',
  name: 'Avery Stone',
  email: 'demo@edubuddy.io',
  password: 'demo123',
  bio: 'Product-minded learner building strong frontend foundations for modern web experiences.',
  location: 'New York, USA',
  notifications: {
    email: true,
    push: true,
    weeklySummary: true
  },
  enrollments: ['react-js', 'javascript', 'python'],
  completedCourses: ['html-css'],
  progress: {
    'react-js': {
      completedLessons: ['react-lesson-1'],
      lastLesson: 'react-lesson-1'
    },
    javascript: {
      completedLessons: ['js-lesson-1', 'js-lesson-2'],
      lastLesson: 'js-lesson-2'
    },
    python: {
      completedLessons: [],
      lastLesson: 'python-lesson-1'
    },
    'html-css': {
      completedLessons: ['html-lesson-1', 'html-lesson-2', 'html-lesson-3'],
      lastLesson: 'html-lesson-3'
    }
  }
};

export const storageKeys = {
  users: 'edubuddy_users',
  currentUser: 'edubuddy_current_user',
  theme: 'edubuddy_theme'
};
