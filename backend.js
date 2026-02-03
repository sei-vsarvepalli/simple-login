const bcrypt = require("bcrypt");
const inquirer = require("inquirer");
process.loadEnvFile();
console.log(process.env.USERS_JSON);
const users = JSON.parse(process.env.USERS_JSON);

async function encrypt(password) {
    const hash = await bcrypt.hash(password, 10);
    return hash;
};

async function askCredentials() {

const questions = [
  {
    type: "input",
    name: "username",
    message: "Enter your username:",
  },
  {
    type: "password",
    name: "password",
    message: "Enter your password:",
    mask: '*', // Optional: displays asterisks as the user types
  },
];

inquirer.prompt(questions).then((answers) => {
  console.log("Answers:", answers);
  console.log("Username:", answers.username);
  console.log("Password:", answers.password);
});

}
askCredentials();




