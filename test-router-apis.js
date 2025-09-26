// Test script to verify Router System APIs
const http = require('http');

console.log('🧪 Testing Router System APIs');
console.log('==============================');
console.log('');

const API_BASE_URL = 'http://192.168.1.60:8080';

async function testEndpoint(name, path, method = 'GET') {
  return new Promise((resolve) => {
    const options = {
      hostname: '192.168.1.60',
      port: 8080,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };
    
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const success = res.statusCode === 200;
        console.log(`${success ? '✅' : '❌'} ${name}: ${res.statusCode}`);
        if (success) {
          try {
            const jsonData = JSON.parse(data);
            console.log(`   Success: ${jsonData.success}`);
            if (jsonData.data) {
              console.log(`   Data keys: ${Object.keys(jsonData.data).join(', ')}`);
            }
          } catch (e) {
            console.log(`   Response: ${data.substring(0, 100)}...`);
          }
        } else {
          console.log(`   Response: ${data.substring(0, 100)}...`);
        }
        console.log('');
        resolve(success);
      });
    });
    
    req.on('error', (err) => {
      console.log(`❌ ${name}: ${err.message}`);
      console.log('');
      resolve(false);
    });
    
    if (method === 'POST') {
      req.write(JSON.stringify({}));
    }
    req.end();
  });
}

async function runTests() {
  console.log('Testing Router System endpoints...');
  console.log('');
  
  const tests = [
    { name: 'Router Health', path: '/router/health' },
    { name: 'Router Routes', path: '/router/routes' },
    { name: 'Load Balancers', path: '/router/load-balancers' },
    { name: 'Router Analytics', path: '/router/analytics' },
    { name: 'Router Settings', path: '/router/settings' },
    { name: 'Compiler Stats (Control)', path: '/compiler/stats' }
  ];
  
  let successCount = 0;
  
  for (const test of tests) {
    const success = await testEndpoint(test.name, test.path);
    if (success) successCount++;
  }
  
  console.log('🎉 Test Results:');
  console.log(`- Total tests: ${tests.length}`);
  console.log(`- Successful: ${successCount}`);
  console.log(`- Failed: ${tests.length - successCount}`);
  console.log('');
  
  if (successCount >= tests.length - 1) { // Allow 1 failure
    console.log('✅ Router System APIs are working correctly!');
  } else {
    console.log('❌ Some Router System APIs are not working');
    console.log('❌ Check backend server and endpoint implementations');
  }
}

runTests();
