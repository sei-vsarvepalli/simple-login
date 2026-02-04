### Simple-Login is a Node.js project for demonstration of simple login page.

This project is basically a login page with a ./login.js function that is
used to verify username and password stored in a node.js dotenv file. The
script backend.js could be used to run the password generator.

## Setup

1. Install dependencies:
```
npm install
```

2. Create user credentials:
```
node backend.js
```
This will prompt you to create a username and password. The credentials will be securely hashed using bcrypt and stored in a `.env` file.

3. Start the server:
```
node server.js
```

4. Open a browser to http://127.0.0.1:3000/ and log in with the credentials you created.

## Security Best Practices

- Never commit your `.env` file to version control
- Use strong passwords (at least 8 characters)
- User passwords are hashed using bcrypt for secure storage

