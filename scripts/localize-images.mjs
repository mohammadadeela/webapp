import fs from 'node:fs';
import path from 'node:path';

const demos = {
  'StoreDemo.tsx': 'store',
  'RestaurantDemo.tsx': 'restaurant',
  'SchoolDemo.tsx': 'school',
  'ClinicDemo.tsx': 'clinic',
  'StadiumDemo.tsx': 'stadium',
  'RealEstateDemo.tsx': 'realestate',
  'PosDemo.tsx': 'posproducts',
  'ChatbotDemo.tsx': 'chatbot',
  'WarehouseDemo.tsx': 'warehouse',
  'SaasDemo.tsx': 'saas',
  'SportsDemo.tsx': 'sports',
  'AiVideoDemo.tsx': 'aivideo',
  'AqariDemo.tsx': 'aqari',
  'BarberDemo.tsx': 'barber',
};

const root = path.resolve('src/pages/demos');

for (const [file, slug] of Object.entries(demos)) {
  const target = path.join(root, file);
  let text = fs.readFileSync(target, 'utf8');
  let index = 0;
  const next = () => (index++ % 4) + 1;
  const helper = `const A = (n: number) => \`\${import.meta.env.BASE_URL}assets/showcase/${slug}-\${n}.png\`;`;

  text = text.replace("const U = 'https://images.unsplash.com/';", helper);
  text = text.replace(/`url\(\$\{U\}[^`]+\)`/g, () => `\`url(\${A(${next()})})\``);
  text = text.replace(/`\$\{U\}[^`]+`/g, () => `A(${next()})`);
  text = text.replace(/`https:\/\/images\.unsplash\.com\/\$\{[^}]+\}[^`]*`/g, () => `A(${next()})`);
  text = text.replace(/https:\/\/images\.unsplash\.com\/[^'"`\s)]+/g, () => `/assets/showcase/${slug}-${next()}.png`);

  fs.writeFileSync(target, text);
}
