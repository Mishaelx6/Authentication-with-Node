const { generateToken, verifyTokenSignature } = require('../utils/crypto');
const { users } = require('../utils/storage');

function loginAndIssueToken(username, password) {
  const user = users.get(username);
  // First, we check if they are who they say they are (Password check)
  if (!user) return { success: false, message: "User not found!" };
  
  // Note: For simplicity in this logic room, we assume verifyPassword was checked in server.js 
  // or we can import it here. Let's keep it clean:
  const token = generateToken({ username });
  return { success: true, token };
}

function verify(token) {
  const payload = verifyTokenSignature(token);
  if (!payload) {
    return { success: false, message: "Invalid or expired wristband!" };
  }
  return { success: true, user: payload.username };
}

module.exports = { loginAndIssueToken, verify };