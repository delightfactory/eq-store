import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const buildDir = path.resolve(__dirname, '../build/client');

// Keywords to flag as potential secret leaks in client bundles
const SECRET_PATTERNS = [
  /service_role/i,
  /supabase_service_key/i,
  /service-role/i,
];

function scanFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  for (const pattern of SECRET_PATTERNS) {
    if (pattern.test(content)) {
      console.error(`🚨 SECRET LEAK DETECTED in ${filePath} matching pattern ${pattern}`);
      return true;
    }
  }
  return false;
}

function scanDir(dir) {
  if (!fs.existsSync(dir)) {
    console.log(`⚠️ Build directory ${dir} does not exist. Run 'pnpm build' first.`);
    return false;
  }

  let leaksFound = false;
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (scanDir(fullPath)) leaksFound = true;
    } else if (entry.isFile() && /\.(js|css|html|json)$/.test(entry.name)) {
      if (scanFile(fullPath)) leaksFound = true;
    }
  }

  return leaksFound;
}

console.log('🔍 Running security audit on client bundles...');
const leaked = scanDir(buildDir);
if (leaked) {
  console.error('❌ Security audit failed! Leaked secret found in build bundles.');
  process.exit(1);
} else {
  console.log('✅ Security audit passed. No secrets detected in built assets.');
  process.exit(0);
}
