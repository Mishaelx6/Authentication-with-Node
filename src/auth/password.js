const { hashPassword, verifyPassword } = require('../utils/crypto');
const { users } = require('../utils/storage');

function register(email, password) {
    if (users.has(email)) {
        return{success: false, message: 'User already exists'};
    }
    const hashedPassword = hashPassword(password);
    users.set(email, { password: hashedPassword});
    return{success: true, message: 'User registered successfully'};

}

function login(email, password) {
 const user = users.get(email); 
 if(!user || !verifyPassword(password, user.password)) {
    return{success: false, message: 'Invalid credentials'};
 }
 return{success: true, message: 'Login successful'};

}

module.exports = {
    register,
    login
};