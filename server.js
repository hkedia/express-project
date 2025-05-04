const express = require('express');

const friendsRouter = require('./routes/friends.router');

const app = express();
const PORT = 3000;

app.use((req, res, next) => {
  console.log(`${req.method} ${req.baseUrl}${req.url}`);
  next();
})

app.use(express.json());

app.use('/friends', friendsRouter);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
})