/**
 * Grade Calculator Service
 * Automatically calculates letter grades based on marks
 */

const gradeCalculator = {
    /**
     * Calculate grade based on marks
     * Grade Scale:
     * 90-100: A (Excellent)
     * 80-89:  B (Very Good)
     * 70-79:  C (Good)
     * 60-69:  D (Satisfactory)
     * <60:    F (Fail)
     */
    calculateGrade: (marks) => {
        marks = parseInt(marks);

        if (marks >= 90 && marks <= 100) return 'A';
        if (marks >= 80 && marks < 90) return 'B';
        if (marks >= 70 && marks < 80) return 'C';
        if (marks >= 60 && marks < 70) return 'D';
        if (marks < 60) return 'F';

        return 'N/A';
    },

    /**
     * Get grade description
     */
    getGradeDescription: (grade) => {
        const descriptions = {
            'A': 'Excellent',
            'B': 'Very Good',
            'C': 'Good',
            'D': 'Satisfactory',
            'F': 'Fail'
        };
        return descriptions[grade] || 'Not Available';
    },

    /**
     * Calculate class statistics
     */
    calculateStatistics: (students) => {
        if (!students || students.length === 0) {
            return {
                totalStudents: 0,
                averageMarks: 0,
                highestMarks: 0,
                lowestMarks: 0,
                gradeDistribution: {}
            };
        }

        const marks = students.map(s => parseInt(s.marks));
        const grades = students.map(s => s.grade);

        // Grade distribution
        const gradeDistribution = {
            'A': 0,
            'B': 0,
            'C': 0,
            'D': 0,
            'F': 0
        };

        grades.forEach(grade => {
            if (gradeDistribution.hasOwnProperty(grade)) {
                gradeDistribution[grade]++;
            }
        });

        return {
            totalStudents: students.length,
            averageMarks: Math.round(marks.reduce((a, b) => a + b, 0) / marks.length),
            highestMarks: Math.max(...marks),
            lowestMarks: Math.min(...marks),
            gradeDistribution: gradeDistribution,
            passPercentage: Math.round((students.filter(s => parseInt(s.marks) >= 60).length / students.length) * 100)
        };
    }
};

module.exports = gradeCalculator;
