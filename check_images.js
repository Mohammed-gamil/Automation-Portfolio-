
const fs = require('fs');
const path = require('path');

function getDimensions(buffer) {
    // Very basic header parsing for PNG and GIF
    if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4E && buffer[3] === 0x47) {
        // PNG
        const width = buffer.readUInt32BE(16);
        const height = buffer.readUInt32BE(20);
        return { width, height, type: 'PNG' };
    } else if (buffer[0] === 0x47 && buffer[1] === 0x49 && buffer[2] === 0x46) {
        // GIF
        const width = buffer.readUInt16LE(6);
        const height = buffer.readUInt16LE(8);
        return { width, height, type: 'GIF' };
    }
    return { width: 0, height: 0, type: 'UNKNOWN' };
}

const dir = path.join(__dirname, 'public', 'screenshots');
const files = fs.readdirSync(dir);

files.forEach(file => {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isFile()) {
        const buffer = fs.readFileSync(filePath);
        const dim = getDimensions(buffer);
        console.log(`${file}: ${dim.width}x${dim.height} (${dim.type})`);
    }
});
