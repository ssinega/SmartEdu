export const mockQuizzes = [
    {
        id: 201,
        courseId: 1,
        title: "React State Management Quiz",
        questions: [
            {
                id: 1,
                question: "What is the primary purpose of the useMemo hook?",
                options: [
                    "To create a reference to a DOM element",
                    "To memoize expensive calculations",
                    "To handle side effects in components",
                    "To manage global state"
                ],
                correctAnswer: 1
            },
            {
                id: 2,
                question: "Which hook should be used for simple state management in a component?",
                options: [
                    "useEffect",
                    "useContext",
                    "useState",
                    "useReducer"
                ],
                correctAnswer: 2
            }
        ]
    }
];
