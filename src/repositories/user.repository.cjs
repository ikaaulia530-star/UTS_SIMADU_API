
const users = [];

function findAllUsers() {
    return users;
}

function findUserById(id) {
    return users.find(user => user.id === id);
}

function findUserByEmail(email) {
    return users.find(
        user => user.email.toLowerCase() === email.toLowerCase()
    );
}

function createUser(userData) {
    users.push(userData);
    return userData;
}

module.exports = {
    users,
    findAllUsers,
    findUserById,
    findUserByEmail,
    createUser
};
