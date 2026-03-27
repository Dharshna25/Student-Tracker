// Input validation utilities
const validate = {
    // Validate student data
    student: (data) => {
        const errors = [];

        if (!data.roll_no) {
            errors.push('Roll number is required');
        }

        if (!data.name || data.name.trim().length === 0) {
            errors.push('Name is required and cannot be empty');
        }

        if (data.name && data.name.length > 100) {
            errors.push('Name cannot exceed 100 characters');
        }

        if (!data.marks) {
            errors.push('Marks are required');
        }

        if (data.marks) {
            const marksNum = parseInt(data.marks);
            if (isNaN(marksNum) || marksNum < 0 || marksNum > 100) {
                errors.push('Marks must be a number between 0 and 100');
            }
        }

        if (data.address && data.address.length > 255) {
            errors.push('Address cannot exceed 255 characters');
        }

        return {
            isValid: errors.length === 0,
            errors: errors
        };
    },

    // Validate authentication credentials
    credentials: (username, password) => {
        const errors = [];

        if (!username || username.trim().length === 0) {
            errors.push('Username is required');
        }

        if (username && username.length < 3) {
            errors.push('Username must be at least 3 characters');
        }

        if (!password || password.length === 0) {
            errors.push('Password is required');
        }

        if (password && password.length < 6) {
            errors.push('Password must be at least 6 characters');
        }

        return {
            isValid: errors.length === 0,
            errors: errors
        };
    },

    // Validate roll number
    rollNumber: (roll) => {
        const errors = [];

        if (!roll || roll.toString().trim().length === 0) {
            errors.push('Roll number is required');
        }

        if (roll && isNaN(parseInt(roll))) {
            errors.push('Roll number must be a valid number');
        }

        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }
};

module.exports = validate;
