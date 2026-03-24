export const mockUsers = [
    {
        id: 1,
        name: "Alex Johnson",
        email: "student@educore.com",
        role: "student",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
        stats: {
            enrolledCourses: 5,
            completedLessons: 24,
            avgQuizScore: 88,
        }
    },
    {
        id: 2,
        name: "Prof. Sarah Miller",
        email: "teacher@educore.com",
        role: "teacher",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
        stats: {
            coursesCreated: 4,
            totalStudents: 450,
            rating: 4.9,
        }
    },
    {
        id: 3,
        name: "Admin User",
        email: "admin@educore.com",
        role: "admin",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin",
        stats: {
            totalUsers: 1250,
            activeCourses: 45,
            systemHealth: "Good",
        }
    }
];
