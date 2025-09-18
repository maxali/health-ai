#!/usr/bin/env node

const { exec } = require('child_process');

async function checkDatabase() {
  console.log('🔍 Checking database connection...\n');

  // Check if Docker container is running
  exec('docker-compose ps postgres', (error, stdout, stderr) => {
    if (error) {
      console.error('❌ Docker Compose not running or postgres service not found');
      console.error('Run: npm run db:up');
      process.exit(1);
    }

    const isHealthy = stdout.includes('Up') && stdout.includes('healthy');

    if (isHealthy) {
      console.log('✅ PostgreSQL container is running and healthy');

      // Test Prisma connection
      exec('npx prisma db execute --stdin < /dev/null', (error, stdout, stderr) => {
        if (error) {
          console.log('⚠️  Database connection issue');
          console.log('Try: npm run db:migrate');
        } else {
          console.log('✅ Prisma can connect to database');
          console.log('\n📊 Database Status:');
          console.log('  • Container: Running');
          console.log('  • Health: OK');
          console.log('  • Connection: OK');
          console.log('\n🚀 Ready to develop!');
        }
      });
    } else {
      console.log('❌ PostgreSQL container is not healthy');
      console.log('Run: npm run db:up');
    }
  });
}

checkDatabase();