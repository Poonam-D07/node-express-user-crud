// email format check
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// CREATE  : Name and Email required
exports.validateCreateUser = (req, res, next) => {
    const { name, email } = req.body || {};
    const errors = [];

    if (typeof name !== 'string' || !name.trim()) {
        errors.push('name require')
    }
    if (typeof email !== 'string' || !email.trim()) {
        errors.push('email require');
    } else if (!isValidEmail(email)) {
        errors.push('enter valid email format');
    }

    if (errors.length > 0) {
        return res.status(400).json({ message: 'Validation failed', errors });
    }
    next();
};

// UPDATE : Jo field aaye , wahi check ho

exports.validateUpdateUser = (req, res, next) => {
      console.log('validateUpdateUser chala, body:', req.body);

    const { name, email } = req.body || {};
    const errors = [];

    if (name === undefined && email === undefined) {
        errors.push('Enter Name or Email ');
    }
    if (name !== undefined && (typeof name !== 'string' || !name.trim())) {
        errors.push('Name empty nhi ho satkaaaa');
    }
    if (email !== undefined && (typeof email !== 'string' || !isValidEmail(email))) {
        errors.push('Enter valid email format ');
    }

    if (errors.length > 0) {
        return res.status(400).json({ message: 'Validation failed', errors });
    }
    next();
};
