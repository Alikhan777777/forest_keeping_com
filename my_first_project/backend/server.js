require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT;

// Absolute path to the public folder
const publicPath = path.join(__dirname, '../frontend/public');
const imagesPath = path.join(__dirname, '../frontend/images');

// Serve static files (style.css, script.js, images, etc.)
app.use(express.static(publicPath));
app.use('/images', express.static(imagesPath));
// Serve index.html on root
app.get('/', (req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


console.log(process.env.PORT)