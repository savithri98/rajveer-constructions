import fs from 'fs';
import path from 'path';

function replaceInFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');

    // Replace dark black and neutral backgrounds with Deep Navy tones
    content = content.replace(/#050505/g, '#040b16');
    content = content.replace(/#0a0a0a/g, '#061325');
    content = content.replace(/#111111/g, '#0b1d3a');
    content = content.replace(/#18181b/g, '#0f264a');
    content = content.replace(/neutral-900/g, 'slate-900');

    // Restore primary button classes
    content = content.replace(/bg-white hover:bg-gray-200 text-black/g, 'bg-primary-600 hover:bg-primary-500 text-white');
    content = content.replace(/bg-white\/90 text-black/g, 'bg-primary-600/90 text-white');

    // Swap monochromatic gradients (zinc) back to primary (gold)
    content = content.replace(/zinc-600/g, 'primary-600');
    content = content.replace(/zinc-500/g, 'primary-500');
    content = content.replace(/zinc-400/g, 'primary-400');
    content = content.replace(/zinc-300/g, 'primary-300');
    content = content.replace(/zinc-200/g, 'primary-200');

    // Specific overrides for UI contrast in a Navy theme
    // Change some rgba glows to a warm gold glow
    content = content.replace(/rgba\(255,255,255/g, 'rgba(209,160,100');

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

// Special case to hit layout and standard pages
processDirectory('d:/rajveer constructions/src');
console.log('Champagne Gold & Navy theme applied globally!');
