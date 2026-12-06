// Optional Phaser runtime, loaded only when needed; legacy games remain available offline.
const loadPhaser=()=>new Promise((resolve,reject)=>{if(window.Phaser)return resolve(window.Phaser);const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/phaser@3.90.0/dist/phaser.min.js';s.onload=()=>resolve(window.Phaser);s.onerror=reject;document.head.append(s)});
