const fs = require('fs');
const path = require('path');

const workspace = 'c:\\Users\\huyenntm35\\huyen-anti\\testAgent';

const filesToPush = [
    'index.html',
    'css/style.css',
    'js/data.js',
    'js/app.js'
];

const filesArray = [];

for (const relPath of filesToPush) {
    const fullPath = path.join(workspace, relPath.replace(/\//g, path.sep));
    const content = fs.readFileSync(fullPath, 'utf8');
    filesArray.push({
        path: relPath,
        content: content
    });
}

const payload = {
    owner: 'huyenoys',
    repo: 'testAgent',
    branch: 'main',
    message: 'Initial commit',
    files: filesArray
};

const outputPath = path.join(workspace, 'scratch', 'push_payload.json');
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(payload, null, 2), 'utf8');

console.log('Generated payload at:', outputPath);
console.log('Total files:', filesArray.length);
console.log('Payload size (MB):', (fs.statSync(outputPath).size / (1024 * 1024)).toFixed(3));
