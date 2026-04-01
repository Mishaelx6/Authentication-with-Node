const crypto = require('crypto');
// hashing configuration
const ITERATIONS = 10000;
const KEYLEN = 64;
const DIGEST = 'sha512';

// hashing function
function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.pbkdf2Sync(password, salt, ITERATIONS, KEYLEN, DIGEST);
    return `${salt}:${hash.toString('hex')}`;
}

// verify password
function verifyPassword(password, storedPassword) {
   const[ salt, originalHash] = storedPassword.split(':');
   // hash the password with the stored salt
   const hashToVerify = crypto.pbkdf2Sync(password, salt, ITERATIONS, KEYLEN, DIGEST);
   // compare the hashes
   return  originalHash === hashToVerify.toString('hex');
}

const SECRET = process.env.JWT_SECRET || 'your-secret-key';

function generateToken(payload) {
    const header = Buffer.from(JSON.stringify({alg: 'HS256', typ: 'JWT'})).toString('base64url');
    const body = Buffer.from(JSON.stringify({...payload, exp: Date.now() + 3600000})).toString('base64url');
    const signature = crypto.createHmac('sha256', SECRET).update(header + '.' + body).digest('base64url');
    return header + '.' + body + '.' + signature;
}

function verifyToken(token) {
    const [header, body, signature] = token.split('.');
    if (!header || !body || !signature) {
        return null;
    }
    const expectedSignature = crypto.createHmac('sha256', SECRET).update(header + '.' + body).digest('base64url');
    
    if (signature !== expectedSignature) {
        return null;
    }
    
    try {
        const payload = JSON.parse(Buffer.from(body, 'base64url').toString());
        if (payload.exp && Date.now() > payload.exp) {
            return null;
        }
        return payload;
    } catch (error) {
        return null;
    }
}

module.exports = {
    hashPassword,
    verifyPassword,
    generateToken,
    verifyToken
};