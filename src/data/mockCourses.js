export const mockCourses = [
  {
    id: 1,
    title: "Advanced React Patterns",
    instructor: "John Smith",
    description: "Master advanced React concepts like HOCs, Render Props, and custom Hooks.",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60",
    enrolledStudents: 124,
    rating: 4.8,
    progress: 75,
    lessons: [
      { id: 101, title: "Introduction to Custom Hooks", duration: "10:30", completed: true },
      { id: 102, title: "Compound Components Pattern", duration: "15:45", completed: true },
      { id: 103, title: "Render Props vs Hooks", duration: "12:20", completed: false },
    ],
    quizzes: [
      { id: 201, title: "React State Management Quiz", questions: 10 },
    ],
    assignments: [
      { id: 301, title: "Custom Hook Optimization", dueDate: "2024-03-01" },
    ]
  },
  {
    id: 2,
    title: "Tailwind CSS Architecture",
    instructor: "Jane Doe",
    description: "Learn how to build scalable UI systems with Tailwind CSS v4.",
    thumbnail: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&auto=format&fit=crop&q=60",
    enrolledStudents: 89,
    rating: 4.9,
    progress: 30,
    lessons: [
      { id: 104, title: "The Utility-First Workflow", duration: "08:15", completed: true },
      { id: 105, title: "Configuration Hooks", duration: "14:50", completed: false },
    ],
    quizzes: [],
    assignments: []
  },
  {
    id: 3,
    title: "Fullstack Architecture",
    instructor: "Michael Ross",
    description: "End-to-end architecture patterns for modern web applications.",
    thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=60",
    enrolledStudents: 245,
    rating: 4.7,
    progress: 0,
    lessons: [
      { id: 106, title: "Monolith vs Microservices", duration: "20:00", completed: false },
    ],
    quizzes: [],
    assignments: []
  }
];
