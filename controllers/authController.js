// 1. Import required modules
const fs = require('fs');
const path = require('path');

// 2. Path to the users.json file where we store user data
const usersFile = path.join(__dirname, '../data/users.json');

// 3. Helper function to read user data from users.json
function readUsers() {
  if (!fs.existsSync(usersFile)) return []; // If file doesn't exist, return empty array
  const data = fs.readFileSync(usersFile, 'utf-8');
  return JSON.parse(data || '[]'); // Convert JSON string to JS array
}

// 4. Helper function to write user data to users.json
function writeUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2)); // Pretty print JSON
}

// 5. Signup logic
exports.signup = (req, res) => {
  const { name, email, password } = req.body;

  let users = readUsers(); // Read existing users

  // Check if user already exists
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: 'User already exists' });
  }

  // Create new user object
  const newUser = {
    id: Date.now(), // Unique ID based on timestamp
    name,
    email,
    password
  };

  // Add new user to array and save
  users.push(newUser);
  writeUsers(users);

  // Return success response
  res.status(201).json({ message: 'Signup successful', user: newUser });
};

// 6. Login logic
exports.login = (req, res) => {
  const { email, password } = req.body;

  let users = readUsers(); // Read existing users

  // Try to find user with matching email and password
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  // Return success if found
  res.status(200).json({ message: 'Login successful', user });
};

// Login controller
exports.login = (req, res) => {
  const { email, password } = req.body;

  if (email === 'nitin@example.com' && password === '123456') {
    return res.status(200).json({
      message: 'Login successful',
      user: {
        id: 1754073311317,
        name: 'Nitin',
        email: 'nitin@example.com'
      }
    });
  }

  return res.status(401).json({
    message: 'Invalid email or password'
  });
};

