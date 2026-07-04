import fs from 'fs';
import path from 'path';

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Replace primary button classes to use white background and black text
  content = content.replace(/bg-primary-600 hover:bg-primary-500 text-white/g, 'bg-white hover:bg-gray-200 text-black');
  content = content.replace(/bg-primary-600\/90/g, 'bg-white/90 text-black');
  
  // Replace explicit amber and orange colors in gradients
  content = content.replace(/amber-/g, 'zinc-');
  content = content.replace(/orange-/g, 'zinc-');
  
  // Replace hardcoded RGBA primary/amber glows to white/silver glows
  content = content.replace(/rgba\(245,158,11/g, 'rgba(255,255,255');
  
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
console.log('Color tokens replaced successfully in all JSX files.');
