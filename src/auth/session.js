const crypto = require('crypto');
const { sessions, users } = require('../utils/storage');

function createSession(username) {
  const sessionId = crypto.randomBytes(16).toString('hex');
  const expires = Date.now() + (30 * 60 * 1000); // 30 minutes from now
  
  sessions.set(sessionId, { username, expires });
  return sessionId;
}

function getSession(sessionId) {
  const session = sessions.get(sessionId);
  if (!session) return null;
  
  if (Date.now() > session.expires) {
    sessions.delete(sessionId);
    return null;
  }
  return session;
}

function destroySession(sessionId) {
  return sessions.delete(sessionId);
}

module.exports = { createSession, getSession, destroySession };