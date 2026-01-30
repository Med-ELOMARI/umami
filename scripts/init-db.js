import { execSync } from 'child_process';

try {
  console.log('Running Umami DB init...');

  execSync('node scripts/build-db.js', { stdio: 'inherit' });
  execSync('node scripts/check-db.js', { stdio: 'inherit' });

  console.log('DB initialized successfully!');
} catch (err) {
  console.error('DB init failed:', err);
  process.exit(1);
}
