const fs = require('fs');
const path = require('path');

const directoryPath = './my-images'; 
const outputFileName = 'products.json';

const productTypes = {
    bs: "Best Selling",
    fp: "Featured products",
    pp: "Popular products",
    na: "New Arrivals", 
    ot: "Other" 
};

const getGroupedImages = (dir) => {
    const files = fs.readdirSync(dir, { recursive: true });

    const validFiles = files.filter(file => {
        return fs.statSync(path.join(dir, file)).isFile() && /\.(jpg|jpeg|png|webp)$/i.test(file);
    }).sort();

    // 1. Group images by Product ID first
    const grouped = validFiles.reduce((acc, file) => {
        const ext = path.extname(file);
        const fileNameOnly = path.basename(file, ext);
        const relativePath = path.join(dir, file).split(path.sep).join('/');

        // Extract Product ID (everything before the 'a', 'b', 'c' index)
        const idMatch = fileNameOnly.match(/^(.*?)[a-z](?:_[a-z]{2})?$/i);
        const productId = idMatch ? idMatch[1] : fileNameOnly;

        if (!acc[productId]) {
            acc[productId] = {
                images: [],
                filename: path.basename(file),
                productType: productTypes.ot // Default to Other
            };
        }

        acc[productId].images.push(relativePath);

        // 2. Check if THIS specific file has a type suffix
        const typeMatch = fileNameOnly.match(/_([a-z]{2})$/i);
        if (typeMatch) {
            const typeCode = typeMatch[1].toLowerCase();
            if (productTypes[typeCode]) {
                // If we find a valid type, upgrade the whole product group to that type
                acc[productId].productType = productTypes[typeCode];
            }
        }

        return acc;
    }, {});

    return grouped;
};

const groupedData = getGroupedImages(directoryPath);

fs.writeFileSync(outputFileName, JSON.stringify(groupedData, null, 2));
console.log(`JSON updated! "p1" will now show "Best Selling" if any image has _bs.`);

// const fs = require('fs');
// const path = require('path');

// const directoryPath = './my-images'; 
// const outputFileName = 'products.json';

// const productTypes = {
//     bs: "Best Selling",
//     fp: "Featured products",
//     pp: "Popular products",
//     na: "New Arrivals", 
//     ot: "Other" 
// };

// const getGroupedImages = (dir) => {
//     const files = fs.readdirSync(dir, { recursive: true });

//     const validFiles = files.filter(file => {
//         return fs.statSync(path.join(dir, file)).isFile() && /\.(jpg|jpeg|png|webp)$/i.test(file);
//     }).sort();

//     return validFiles.reduce((acc, file) => {
//         const ext = path.extname(file);
//         const fileNameWithExt = path.basename(file);
//         const fileNameOnly = path.basename(file, ext);
//         const relativePath = path.join(dir, file).split(path.sep).join('/');

//         // Regex: matches productID + letter + _ + 2-letter-code
//         const match = fileNameOnly.match(/^(.*)[a-z]_([a-z]{2})$/i);

//         let productId;
//         let typeLabel;

//         if (match) {
//             productId = match[1]; // e.g., "p1"
//             const typeCode = match[2].toLowerCase();
//             // Use typeCode if it exists in our object, otherwise default to "Other"
//             typeLabel = productTypes[typeCode] || productTypes.ot;
//         } else {
//             // FALLBACK: If filename doesn't match the pattern (e.g., "p1a.jpg" or "image.png")
//             // We use the whole filename minus the last char as the ID, and set type to "Other"
//             productId = fileNameOnly.replace(/[a-z]$/i, "") || fileNameOnly;
//             typeLabel = productTypes.ot;
//         }

//         if (!acc[productId]) {
//             acc[productId] = {
//                 images: [],
//                 filename: fileNameWithExt,
//                 productType: typeLabel
//             };
//         }

//         acc[productId].images.push(relativePath);
//         return acc;
//     }, {});
// };

// const groupedData = getGroupedImages(directoryPath);

// fs.writeFileSync(outputFileName, JSON.stringify(groupedData, null, 2));
// console.log(`Done! Check ${outputFileName}`);

//////////

// const fs = require('fs');
// const path = require('path');

// const directoryPath = './my-images';
// const outputFileName = 'products.json';

// const getGroupedImages = (dir) => {
//   const files = fs.readdirSync(dir, { recursive: true });

//   // 1. Filter and extract data
//   const fileList = files
//     .filter(file => fs.statSync(path.join(dir, file)).isFile())
//     .map(file => {
//       const fileName = path.basename(file, path.extname(file)); // e.g., "p1a"
//       const relativePath = path.join(dir, file).split(path.sep).join('/');
      
//       // regex to find the product ID (everything before the trailing letter)
//       // matches "p1" from "p1a" or "product50" from "product50b"
//       const match = fileName.match(/^(.*?)[a-zA-Z]$/);
//       const productId = match ? match[1] : fileName;

//       return { productId, relativePath };
//     });

//   // 2. Group by productId using reduce
//   const grouped = fileList.reduce((acc, item) => {
//     if (!acc[item.productId]) {
//       acc[item.productId] = [];
//     }
//     acc[item.productId].push(item.relativePath);
//     return acc;
//   }, {});

//   return grouped;
// };

// const groupedData = getGroupedImages(directoryPath);

// // Write to JSON
// fs.writeFileSync(outputFileName, JSON.stringify(groupedData, null, 2));

// console.log("JSON grouped by product successfully!");

//////////////////////////////

// const fs = require('fs');
// const path = require('path');

// const directoryPath = './my-images'; // The folder to scan
// const outputFileName = 'file-locations.json';

// const getFilePaths = (dir) => {
//   // Read all files recursively
//   const files = fs.readdirSync(dir, { recursive: true });

//   return files
//     .filter(file => {
//       // Ensure we are only listing files, not directories
//       return fs.statSync(path.join(dir, file)).isFile();
//     })
//     .map(file => {
//       // 'file' is already relative to 'dir' when using { recursive: true }
//       // We normalize it to ensure cross-platform compatibility (slashes vs backslashes)
//       const relativePath = path.join(dir, file).split(path.sep).join('/');

//       return {
//         fileName: path.basename(file),
//         relativePath: '/' + relativePath,
//         extension: path.extname(file)
//       };
//     });
// };

// const fileData = getFilePaths(directoryPath);

// // Write to JSON
// fs.writeFileSync(outputFileName, JSON.stringify(fileData, null, 2));

// console.log(`Success! ${fileData.length} relative paths saved to ${outputFileName}`);

///////////////////////////////////////////////

// const fs = require('fs');
// const path = require('path');

// const directoryPath = './image';

// fs.readdir(directoryPath, (err, files) => {
//   if (err) return console.log('Unable to scan directory: ' + err);

//   files.forEach(file => {
//     // Combine directory path with file name to get the full location
//     console.log(path.join(directoryPath, file));
//   });
// });