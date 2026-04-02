const { hashPassword, verifyPassword } = require('../utils/crypto');
const { users } = require('../utils/storage');

function register(email, password) {
    if (users.has(username)) {
        return{success: false, message: 'User already exists'};
    }
    const hashedPassword = hashPassword(password);
    users.set(username, { password: hashedPassword});
    return{success: true, message: 'User registered successfully'};

}
function login(username, password) {
 const user = users.get(username); 
 if(!user || !verifyPassword(password, user.password)) {
    return{success: false, message: 'Invalid credentials'};
 }
 return{success: true, message: 'Login successful'};

}
module.exports = {
    register,
    login
};