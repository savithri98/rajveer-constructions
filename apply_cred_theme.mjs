import fs from 'fs';
import path from 'path';

function replaceInFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');

    // Replace Deep Navy with Pure Black CRED style
    content = content.replace(/#040b16/g, '#000000');
    content = content.replace(/#061325/g, '#050505');
    content = content.replace(/#0b1d3a/g, '#0a0a0a');
    content = content.replace(/#0f264a/g, '#111111');

    // Replace Gold Glows with White/Silver glow
    content = content.replace(/rgba\(209,160,100/g, 'rgba(255,255,255');

    // Convert primary (gold) classes to pure brutalist white/black
    content = content.replace(/bg-primary-600/g, 'bg-white text-black');
    content = content.replace(/bg-primary-500/g, 'bg-white text-black');
    content = content.replace(/text-primary-300 via-primary-500 to-primary-600/g, 'from-white via-gray-300 to-gray-500');
    content = content.replace(/text-primary-500/g, 'text-white');
    content = content.replace(/text-primary-[0-9]+/g, 'text-gray-300');
    content = content.replace(/border-primary-[0-9]+\/[0-9]+/g, 'border-white/20');

    // Huge CRED fonts overriding normal flow
    content = content.replace(/font-display/g, 'font-sans font-black tracking-tighter');

    fs.writeFileSync(filePath, content);
}

function processDirectory(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            processDirectory(fullPath);
        } else if (fullPath.endsWith('.jsx')) {
            replaceInFile(fullPath);
        }
    }
}

processDirectory('d:/rajveer constructions/src');
console.log('CRED Brutalist Theme Applied!');
