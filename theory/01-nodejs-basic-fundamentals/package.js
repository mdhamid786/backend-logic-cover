// 📦 package.json File Structure in Node.js

// The package.json file is the heart of any Node.js project.
// It stores project information, dependencies, scripts, and configuration.
// Below is the full structure with explanation:

// 1. name
// Name of your project or package.
// "name": "my-app"

// 2. version
// Project version following semantic versioning (major.minor.patch).
// "version": "1.0.0"

// 3. description
// Short information about the project.
// "description": "A simple Node.js application"

// 4. main
// Entry point file of your app (default: index.js).
// "main": "server.js"

// 5. scripts
// Custom CLI commands you can run using npm run.

// "scripts": {
//   "start": "node server.js",
//   "dev": "nodemon server.js",
//   "test": "echo \"Error: no test specified\""
// }

// 6. dependencies
// Packages required in production.

// "dependencies": {
//   "express": "^4.18.2",
//   "mongoose": "^7.0.3"
// }

// 7. devDependencies
// Packages only needed in development (e.g., nodemon).
// "devDependencies": {
//   "nodemon": "^3.0.1",
//   "eslint": "^8.0.0"
// }

// 8. keywords
// Used for search optimization in npm registry.
// "keywords": ["nodejs", "backend", "api"]
// 9. author
// Package creator name.
// "author": "Hamid Ali"

// 10. license
// Specifies how your software can be used.
// "license": "MIT"

// 11. repository
// URL of repository (GitHub, GitLab, etc.).
// "repository": {
//   "type": "git",
//   "url": "https://github.com/user/my-app.git"
// }

// 12. engines
// To specify required Node and npm version.
// "engines": {
//   "node": ">=16.0.0",
//   "npm": ">=8.0.0"
// }

// 13. type
// To enable ES modules (import/export).
// "type": "module"
// 14. files
// Defines which files to include when publishing package.
// "files": ["src", "index.js"]


// Interview-friendly One-Liner
// package.json is a JSON file that stores project metadata, scripts, dependency versions, and configuration required to 
// run and manage a Node.js application.