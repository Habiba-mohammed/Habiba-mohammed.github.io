const fs = require('fs');
let css = fs.readFileSync('css/styles.css', 'utf-8');

// Replace colors
css = css.replace(/168,\s*85,\s*247/g, '225, 29, 72');
css = css.replace(/6,\s*182,\s*212/g, '251, 191, 36');

css = css.replace(/--primary:\s*#[a-fA-F0-9]+;/g, '--primary: #e11d48;');
css = css.replace(/--primary-2:\s*#[a-fA-F0-9]+;/g, '--primary-2: #be123c;');
css = css.replace(/--accent:\s*#[a-fA-F0-9]+;/g, '--accent: #fbbf24;');
css = css.replace(/--accent-2:\s*#[a-fA-F0-9]+;/g, '--accent-2: #d97706;');

// Grid to Flex for centering few items
css = css.replace(/\.achievements-highlights\s*\{[^}]+\}/, `.achievements-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 2.4rem;
  margin-bottom: 6rem;
  justify-content: center;
}`);

css = css.replace(/\.achievement-highlight-card\s*\{/, `.achievement-highlight-card {
  width: 26rem;
  max-width: 100%;`);

css = css.replace(/\.cert-gallery\s*\{[^}]+\}/, `.cert-gallery {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
}`);

css = css.replace(/\.cert-card\s*\{/, `.cert-card {
  width: 28rem;
  max-width: 100%;`);

css = css.replace(/\.skills-logo-grid\s*\{[^}]+\}/, `.skills-logo-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
}`);

css = css.replace(/\.skill-logo-card\s*\{/, `.skill-logo-card {
  width: 13rem;`);

css = css.replace(/\.dash-grid\s*\{[^}]+\}/, `.dash-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 2.4rem;
  margin-bottom: 4rem;
  justify-content: center;
}`);

css = css.replace(/\.dash-big-card\s*\{/, `.dash-big-card {
  width: 42rem;
  max-width: 100%;`);

css = css.replace(/\.projects-grid\s*\{[^}]+\}/, `.projects-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 2.8rem;
  margin-bottom: 6rem;
  justify-content: center;
}`);

css = css.replace(/\.project-card\s*\{/, `.project-card {
  width: 36rem;
  max-width: 100%;`);

// Ensure particles are more apparent in CSS
css = css.replace(/@keyframes floatParticle\s*\{[\s\S]*?100%\s*\{[^}]+\}\s*\}/, `@keyframes floatParticle {
  0% {
    transform: translateY(100vh) scale(0);
    opacity: 0;
  }
  10% {
    opacity: 0.8;
  }
  90% {
    opacity: 0.6;
  }
  100% {
    transform: translateY(-10vh) scale(1.5);
    opacity: 0;
  }
}`);

fs.writeFileSync('css/styles.css', css);

let js = fs.readFileSync('js/script.js', 'utf-8');
// Update particles for more apparent animation
js = js.replace(/const colors = \[.*?\];/, `const colors = ['rgba(225, 29, 72, 0.9)','rgba(251, 191, 36, 0.8)','rgba(190, 18, 60, 0.8)','rgba(217, 119, 6, 0.8)'];`);
js = js.replace(/for\s*\(let i = 0; i < 45; i\+\+\)/, `for (let i = 0; i < 150; i++)`);
js = js.replace(/Math\.random\(\)\*15\+10/g, `Math.random()*5+3`); // Faster animation
js = js.replace(/Math\.random\(\)\s*\*\s*5\s*\+\s*2/, `Math.random() * 8 + 4`); // Larger particles

fs.writeFileSync('js/script.js', js);
console.log('done');
