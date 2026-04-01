// storage for users, sessions and Tokens
const users = new Map();
const sessions = new Map();
const tokens = new Map();

module.exports = {
    users,
    sessions,
    tokens
};