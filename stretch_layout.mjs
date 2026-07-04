import fs from 'fs';

const files = [
    'd:/rajveer constructions/src/pages/Home.jsx',
    'd:/rajveer constructions/src/pages/Contact.jsx',
    'd:/rajveer constructions/src/pages/Designs.jsx',
    'd:/rajveer constructions/src/components/layout/Footer.jsx',
    'd:/rajveer constructions/src/components/layout/Navbar.jsx',
]

for (const file of files) {
    if (!fs.existsSync(file)) continue;
    let content = fs.readFileSync(file, 'utf8');

    // Replace strict container layouts with flexible full-width layouts spanning the viewport
    content = content.replace(/container mx-auto max-w-7xl/g, 'w-full px-6 md:px-12 lg:px-20');
    content = content.replace(/container mx-auto px-6 max-w-7xl/g, 'w-full px-6 md:px-12 lg:px-20');
    content = content.replace(/container mx-auto px-6 max-w-5xl/g, 'w-full px-6 md:px-20 lg:px-44');

    fs.writeFileSync(file, content);
}
console.log('Layout stretched to full width across all pages.');
