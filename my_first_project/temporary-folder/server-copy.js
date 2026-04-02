const express = require('express')
const fs = require('fs')
const path = require('path')
const website = express()
const PORT = 3000


const htmlPath = path.join(__dirname, '../temporary-folder');
website.use(express.static(htmlPath));

website.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../temporary-folder/forest.html'));
})

website.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})