const gradeCalculator = require('../services/gradeCalculator');

describe('Grade Calculator', () => {
    describe('calculateGrade', () => {
        test('should return A for marks 90-100', () => {
            expect(gradeCalculator.calculateGrade(90)).toBe('A');
            expect(gradeCalculator.calculateGrade(95)).toBe('A');
            expect(gradeCalculator.calculateGrade(100)).toBe('A');
        });

        test('should return B for marks 80-89', () => {
            expect(gradeCalculator.calculateGrade(80)).toBe('B');
            expect(gradeCalculator.calculateGrade(85)).toBe('B');
            expect(gradeCalculator.calculateGrade(89)).toBe('B');
        });

        test('should return C for marks 70-79', () => {
            expect(gradeCalculator.calculateGrade(70)).toBe('C');
            expect(gradeCalculator.calculateGrade(75)).toBe('C');
            expect(gradeCalculator.calculateGrade(79)).toBe('C');
        });

        test('should return D for marks 60-69', () => {
            expect(gradeCalculator.calculateGrade(60)).toBe('D');
            expect(gradeCalculator.calculateGrade(65)).toBe('D');
            expect(gradeCalculator.calculateGrade(69)).toBe('D');
        });

        test('should return F for marks below 60', () => {
            expect(gradeCalculator.calculateGrade(0)).toBe('F');
            expect(gradeCalculator.calculateGrade(30)).toBe('F');
            expect(gradeCalculator.calculateGrade(59)).toBe('F');
        });

        test('should handle string input', () => {
            expect(gradeCalculator.calculateGrade('85')).toBe('B');
            expect(gradeCalculator.calculateGrade('45')).toBe('F');
        });
    });

    describe('getGradeDescription', () => {
        test('should return correct description for each grade', () => {
            expect(gradeCalculator.getGradeDescription('A')).toBe('Excellent');
            expect(gradeCalculator.getGradeDescription('B')).toBe('Very Good');
            expect(gradeCalculator.getGradeDescription('C')).toBe('Good');
            expect(gradeCalculator.getGradeDescription('D')).toBe('Satisfactory');
            expect(gradeCalculator.getGradeDescription('F')).toBe('Fail');
        });

        test('should return N/A for invalid grade', () => {
            expect(gradeCalculator.getGradeDescription('X')).toBe('Not Available');
            expect(gradeCalculator.getGradeDescription('')).toBe('Not Available');
        });
    });

    describe('calculateStatistics', () => {
        test('should calculate statistics for empty array', () => {
            const stats = gradeCalculator.calculateStatistics([]);
            expect(stats.totalStudents).toBe(0);
            expect(stats.averageMarks).toBe(0);
            expect(stats.highestMarks).toBe(0);
            expect(stats.lowestMarks).toBe(0);
        });

        test('should calculate statistics correctly', () => {
            const students = [
                { roll_no: 1, name: 'Student1', marks: 90, grade: 'A' },
                { roll_no: 2, name: 'Student2', marks: 80, grade: 'B' },
                { roll_no: 3, name: 'Student3', marks: 70, grade: 'C' },
                { roll_no: 4, name: 'Student4', marks: 60, grade: 'D' },
                { roll_no: 5, name: 'Student5', marks: 50, grade: 'F' }
            ];

            const stats = gradeCalculator.calculateStatistics(students);

            expect(stats.totalStudents).toBe(5);
            expect(stats.averageMarks).toBe(70);
            expect(stats.highestMarks).toBe(90);
            expect(stats.lowestMarks).toBe(50);
            expect(stats.passPercentage).toBe(80); // 4 out of 5 passed
        });

        test('should count grade distribution correctly', () => {
            const students = [
                { roll_no: 1, name: 'Student1', marks: 95, grade: 'A' },
                { roll_no: 2, name: 'Student2', marks: 95, grade: 'A' },
                { roll_no: 3, name: 'Student3', marks: 85, grade: 'B' },
                { roll_no: 4, name: 'Student4', marks: 65, grade: 'D' },
                { roll_no: 5, name: 'Student5', marks: 45, grade: 'F' }
            ];

            const stats = gradeCalculator.calculateStatistics(students);

            expect(stats.gradeDistribution.A).toBe(2);
            expect(stats.gradeDistribution.B).toBe(1);
            expect(stats.gradeDistribution.C).toBe(0);
            expect(stats.gradeDistribution.D).toBe(1);
            expect(stats.gradeDistribution.F).toBe(1);
        });

        test('should handle null or undefined input', () => {
            const stats1 = gradeCalculator.calculateStatistics(null);
            expect(stats1.totalStudents).toBe(0);

            const stats2 = gradeCalculator.calculateStatistics(undefined);
            expect(stats2.totalStudents).toBe(0);
        });
    });

    describe('Edge Cases', () => {
        test('should handle boundary values', () => {
            expect(gradeCalculator.calculateGrade(0)).toBe('F');
            expect(gradeCalculator.calculateGrade(59)).toBe('F');
            expect(gradeCalculator.calculateGrade(60)).toBe('D');
            expect(gradeCalculator.calculateGrade(100)).toBe('A');
        });

        test('should calculate correct pass percentage', () => {
            const students = [
                { roll_no: 1, name: 'S1', marks: 60, grade: 'D' },
                { roll_no: 2, name: 'S2', marks: 59, grade: 'F' },
                { roll_no: 3, name: 'S3', marks: 61, grade: 'D' }
            ];

            const stats = gradeCalculator.calculateStatistics(students);
            expect(stats.passPercentage).toBe(67); // 2 out of 3 = 66.67 ≈ 67
        });
    });
});
