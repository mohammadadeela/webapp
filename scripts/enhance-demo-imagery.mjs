import fs from 'node:fs';

const chatPath = 'src/pages/demos/ChatbotDemo.tsx';
let chat = fs.readFileSync(chatPath, 'utf8');
chat = chat.replace(
  "backgroundImage: 'radial-gradient(#00f5ff55 1px, transparent 1px)', backgroundSize: '35px 35px'",
  "backgroundImage: `radial-gradient(#00f5ff55 1px, transparent 1px), linear-gradient(#050b1466,#050b14cc), url(${CHAT_PHOTO})`, backgroundSize: '35px 35px, cover, cover', backgroundPosition: 'center'",
);
fs.writeFileSync(chatPath, chat);

const saasPath = 'src/pages/demos/SaasDemo.tsx';
let saas = fs.readFileSync(saasPath, 'utf8');
saas = saas.replace(
  "const COLOR = '#7c3aed';",
  "const COLOR = '#7c3aed';\nconst A = (n: number) => `${import.meta.env.BASE_URL}assets/showcase/saas-${n}.png`;",
);
saas = saas.replace(
  'className="rounded-3xl border border-white/15 bg-[#15062c]/80 p-6 shadow-2xl backdrop-blur"><div className="mb-7 flex justify-between">',
  'className="overflow-hidden rounded-3xl border border-white/15 bg-[#15062c]/80 p-6 shadow-2xl backdrop-blur"><img src={A(1)} alt="" className="mb-6 h-40 w-full rounded-2xl object-cover opacity-80" /><div className="mb-7 flex justify-between">',
);
fs.writeFileSync(saasPath, saas);
