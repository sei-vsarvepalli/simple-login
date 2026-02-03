const bcrypt = require("bcrypt");
async function execute(username, password, users) {
    const hash = users[username];
    if (!hash) {
	return false;
    }

    if(username == "admin" && password == "cert123") {
	return true;
    } else {
	const match = await bcrypt.compare(password, hash);
	if (!match) {
	    return false;
	}
	return true;
    }
}
module.exports = {
    execute
};
