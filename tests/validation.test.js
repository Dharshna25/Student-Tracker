const validate = require('../middlewares/validation');

describe('Input Validation', () => {
    describe('Student Validation', () => {
        test('should validate correct student data', () => {
            const data = {
                roll_no: 1,
                name: 'John Doe',
                address: '123 Main St',
                marks: 85
            };

            const result = validate.student(data);
            expect(result.isValid).toBe(true);
            expect(result.errors).toHaveLength(0);
        });

        test('should reject missing roll_no', () => {
            const data = {
                name: 'John Doe',
                marks: 85
            };

            const result = validate.student(data);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Roll number is required');
        });

        test('should reject missing name', () => {
            const data = {
                roll_no: 1,
                marks: 85
            };

            const result = validate.student(data);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Name is required and cannot be empty');
        });

        test('should reject empty name', () => {
            const data = {
                roll_no: 1,
                name: '   ',
                marks: 85
            };

            const result = validate.student(data);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Name is required and cannot be empty');
        });

        test('should reject missing marks', () => {
            const data = {
                roll_no: 1,
                name: 'John Doe'
            };

            const result = validate.student(data);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Marks are required');
        });

        test('should reject marks outside 0-100 range', () => {
            const data1 = {
                roll_no: 1,
                name: 'John Doe',
                marks: -10
            };

            const result1 = validate.student(data1);
            expect(result1.isValid).toBe(false);
            expect(result1.errors).toContain('Marks must be a number between 0 and 100');

            const data2 = {
                roll_no: 1,
                name: 'John Doe',
                marks: 150
            };

            const result2 = validate.student(data2);
            expect(result2.isValid).toBe(false);
            expect(result2.errors).toContain('Marks must be a number between 0 and 100');
        });

        test('should reject non-numeric marks', () => {
            const data = {
                roll_no: 1,
                name: 'John Doe',
                marks: 'abc'
            };

            const result = validate.student(data);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Marks must be a number between 0 and 100');
        });

        test('should reject name exceeding 100 characters', () => {
            const longName = 'A'.repeat(101);
            const data = {
                roll_no: 1,
                name: longName,
                marks: 85
            };

            const result = validate.student(data);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Name cannot exceed 100 characters');
        });

        test('should reject address exceeding 255 characters', () => {
            const longAddress = 'A'.repeat(256);
            const data = {
                roll_no: 1,
                name: 'John Doe',
                address: longAddress,
                marks: 85
            };

            const result = validate.student(data);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Address cannot exceed 255 characters');
        });

        test('should allow optional address field', () => {
            const data = {
                roll_no: 1,
                name: 'John Doe',
                marks: 85
            };

            const result = validate.student(data);
            expect(result.isValid).toBe(true);
            expect(result.errors).toHaveLength(0);
        });

        test('should validate boundary values', () => {
            const data1 = {
                roll_no: 1,
                name: 'John Doe',
                marks: 0
            };

            const result1 = validate.student(data1);
            expect(result1.isValid).toBe(true);

            const data2 = {
                roll_no: 1,
                name: 'John Doe',
                marks: 100
            };

            const result2 = validate.student(data2);
            expect(result2.isValid).toBe(true);
        });
    });

    describe('Credentials Validation', () => {
        test('should validate correct credentials', () => {
            const result = validate.credentials('username', 'password123');
            expect(result.isValid).toBe(true);
            expect(result.errors).toHaveLength(0);
        });

        test('should reject missing username', () => {
            const result = validate.credentials('', 'password123');
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Username is required');
        });

        test('should reject username less than 3 characters', () => {
            const result = validate.credentials('ab', 'password123');
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Username must be at least 3 characters');
        });

        test('should reject missing password', () => {
            const result = validate.credentials('username', '');
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Password is required');
        });

        test('should reject password less than 6 characters', () => {
            const result = validate.credentials('username', 'pass');
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Password must be at least 6 characters');
        });

        test('should accept 3 character username', () => {
            const result = validate.credentials('abc', 'password123');
            expect(result.isValid).toBe(true);
        });

        test('should accept 6 character password', () => {
            const result = validate.credentials('username', '123456');
            expect(result.isValid).toBe(true);
        });
    });

    describe('Roll Number Validation', () => {
        test('should validate correct roll number', () => {
            const result = validate.rollNumber(1);
            expect(result.isValid).toBe(true);
            expect(result.errors).toHaveLength(0);
        });

        test('should reject missing roll number', () => {
            const result = validate.rollNumber('');
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Roll number is required');
        });

        test('should reject non-numeric roll number', () => {
            const result = validate.rollNumber('abc');
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Roll number must be a valid number');
        });

        test('should accept string roll number that can be parsed', () => {
            const result = validate.rollNumber('123');
            expect(result.isValid).toBe(true);
        });

        test('should accept zero as roll number', () => {
            const result = validate.rollNumber(0);
            expect(result.isValid).toBe(true);
        });
    });

    describe('Multiple Validation Errors', () => {
        test('should return multiple errors', () => {
            const data = {
                roll_no: undefined,
                name: '',
                marks: 150,
                address: 'A'.repeat(256)
            };

            const result = validate.student(data);
            expect(result.isValid).toBe(false);
            expect(result.errors.length).toBeGreaterThan(2);
        });

        test('should include all error messages', () => {
            const data = {
                name: '',
                marks: 'invalid'
            };

            const result = validate.student(data);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Roll number is required');
            expect(result.errors).toContain('Name is required and cannot be empty');
            expect(result.errors).toContain('Marks must be a number between 0 and 100');
        });
    });

    describe('Edge Cases', () => {
        test('should handle null values', () => {
            const data = {
                roll_no: null,
                name: null,
                marks: null
            };

            const result = validate.student(data);
            expect(result.isValid).toBe(false);
        });

        test('should handle special characters in name', () => {
            const data = {
                roll_no: 1,
                name: 'John@#$%^&*()',
                marks: 85
            };

            const result = validate.student(data);
            expect(result.isValid).toBe(true); // Special chars allowed in name
        });

        test('should trim whitespace from name', () => {
            const data = {
                roll_no: 1,
                name: '   John Doe   ',
                marks: 85
            };

            const result = validate.student(data);
            expect(result.isValid).toBe(true);
        });

        test('should handle decimal marks', () => {
            const data = {
                roll_no: 1,
                name: 'John Doe',
                marks: 85.5
            };

            const result = validate.student(data);
            // Decimal marks should be valid as they can be parsed to integer
            expect(result.isValid).toBe(true);
        });
    });
});
