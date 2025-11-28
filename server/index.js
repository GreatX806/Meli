const express = require('express');
const connectDB = require('./config/db');

// Connect to database
connectDB();

const app = express();
const port = process.env.PORT || 3000;

// Init Middleware
app.use(express.json());

app.get('/', (req, res) => {
  res.send('CleanGo Server is running!');
});

// Define Routes
app.use('/api/users', require('./routes/api/users'));
app.use('/api/auth', require('./routes/api/auth'));
app.use('/api/pickup', require('./routes/api/pickup'));
app.use('/api/collector', require('./routes/api/collector'));

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});
