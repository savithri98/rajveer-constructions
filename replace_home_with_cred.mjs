import fs from 'fs';
const file = 'd:/rajveer constructions/src/pages/Home.jsx';
let content = fs.readFileSync(file, 'utf8');

if (!content.includes("import CredHero")) {
    content = content.replace("import { useRef } from 'react';", "import { useRef } from 'react';\nimport CredHero from '../components/ui/CredHero';");

    let heroStart = content.indexOf('/* ─── Hero ─── */');
    let ceoStart = content.indexOf('/* ─── CEO Section ─── */');

    let before = content.slice(0, heroStart);
    let after = content.slice(ceoStart);

    let newHero = `/* ─── Hero ─── */\nconst HeroSection = () => <CredHero />;\n\n`;

    fs.writeFileSync(file, before + newHero + after);
    console.log("Injected CredHero component!");
}
