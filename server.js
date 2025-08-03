
const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json({ limit: '10mb' }));
app.use(express.static('public'));

app.post('/upload', (req, res) => {
  const image = req.body.image;
  const fileName = `snapshot_${Date.now()}.jpg`;
  const filePath = path.join(__dirname, 'public', fileName);

  fs.writeFile(filePath, Buffer.from(image, 'base64'), (err) => {
    if (err) {
      console.error('Failed to save image:', err);
      return res.status(500).send('Failed to save image');
    }
    console.log('Image saved:', fileName);
    res.send('Image received');
  });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
