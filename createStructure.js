import fs from "fs";
import path from "path";
// const fs = require("fs");
// const path = require("path");

const sourceDir = "/var/www/gotopass/Strapi/src/api"; // Change this
const destDir = "/var/www/sanity/gotopass/schemaTypes"; // Change this

// function copyAndConvertFiles(src, dest) {
//   // Ensure destination directory exists
//   if (!fs.existsSync(dest)) {
//     fs.mkdirSync(dest, { recursive: true });
//   }

//   // Read all files and folders in source
//   const items = fs.readdirSync(src, { withFileTypes: true });

//   for (const item of items) {
//     const srcPath = path.join(src, item.name);
//     const destPath = path.join(
//       dest,
//       item.isDirectory()
//         ? item.name
//         : item.name.replace(/\.json$/, ".ts") // Replace .json → .ts
//     );

//     if (item.isDirectory()) {
//       // Recurse into subfolder
//       copyAndConvertFiles(srcPath, destPath);
//     } else if (item.isFile() && item.name.endsWith(".json")) {
//       if (!fs.existsSync(destPath)) {
//         const content = fs.readFileSync(srcPath, "utf-8");
//         fs.writeFileSync(destPath, `export default ${content};`);
//         console.log(`Created: ${destPath}`);
//       } else {
//         console.log(`Skipped (already exists): ${destPath}`);
//       }
//     }
//   }
// }

// // Run the function
// copyAndConvertFiles(sourceDir, destDir);


// import fs from 'fs';
// import path from 'path';

// Path to the Strapi schemas folder
const strapiSchemasPath = sourceDir; // <-- change this to your source
console.log("🚀 ~ strapiSchemasPath:", strapiSchemasPath)
// // Path to Sanity schemaType output folder
const sanitySchemasPath = destDir; // <-- change this to your target

// // Ensure the Sanity folder exists
// if (!fs.existsSync(sanitySchemasPath)) {
//     fs.mkdirSync(sanitySchemasPath, { recursive: true });
// }

// // Read all folders inside the Strapi schemas directory
// const folders = fs.readdirSync(strapiSchemasPath);
// console.log("🚀 ~ folders:", folders)

// folders.forEach(folder => {
//     const folderPath = `${strapiSchemasPath}/${folder}`;
//     const schemaFile = `${folderPath}/schema.json`;
//     console.log("🚀 ~ schemaFile:", schemaFile)

//     if (fs.existsSync(schemaFile)) {
//       console.log("🚀 ~ check:", schemaFile)
//         const schemaData = fs.readFileSync(schemaFile, 'utf-8');

//         const sanityFilePath = path.join(sanitySchemasPath, `${folder}.ts`);
//         const fileContent = `export default ${schemaData};\n`;

//         // Write to Sanity folder
//         fs.writeFileSync(sanityFilePath, fileContent, 'utf-8');
//         console.log(`Created schemaType for folder: ${folder}`);
//     }
// });

// Ensure Sanity folder exists
if (!fs.existsSync(sanitySchemasPath)) {
    fs.mkdirSync(sanitySchemasPath, { recursive: true });
}

// Recursive function to find all schema.json files
function findSchemas(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    entries.forEach(entry => {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            findSchemas(fullPath);
        } else if (entry.isFile() && entry.name === 'schema.json') {
            createSanitySchema(fullPath);
        }
    });
}

// Function to create the .ts file in Sanity
function createSanitySchema(schemaFilePath) {
    const schemaData = fs.readFileSync(schemaFilePath, 'utf-8');

    // The folder name containing schema.json will be the schemaType
    const folderName = path.basename(path.dirname(schemaFilePath));
    const sanityFilePath = path.join(sanitySchemasPath, `${folderName}.ts`);

    const fileContent = `export default ${schemaData};\n`;

    fs.writeFileSync(sanityFilePath, fileContent, 'utf-8');
    console.log(`Created schemaType: ${folderName}`);
}

// Start scanning from Strapi API folder
findSchemas(strapiSchemasPath);
