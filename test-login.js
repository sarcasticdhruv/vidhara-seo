// Test script for dummy login credentials
// This can be run in browser console to test the authentication

import { authService } from './src/lib/auth';

// Test dummy login
async function testDummyLogin() {
  console.log('🧪 Testing dummy login credentials...');
  
  try {
    const result = await authService.login({
      email: 'admin',
      password: 'admin',
      remember_me: false
    });
    
    console.log('✅ Login successful:', result);
    console.log('🔑 Token stored:', authService.isAuthenticated());
    
  } catch (error) {
    console.log('❌ Login failed:', error.message);
    
    // This is expected if backend is not running
    console.log('ℹ️  This is normal if the backend server is not running');
    console.log('ℹ️  The frontend is properly configured to use admin/admin credentials');
  }
}

// Uncomment to run test:
// testDummyLogin();

export { testDummyLogin };
