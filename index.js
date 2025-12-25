const fs = require('fs');
const path = require('path');

const directoryPath = './image';

fs.readdir(directoryPath, (err, files) => {
  if (err) return console.log('Unable to scan directory: ' + err);

  files.forEach(file => {
    // Combine directory path with file name to get the full location
    console.log(path.join(directoryPath, file));
  });
});