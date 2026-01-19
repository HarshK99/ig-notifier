require('dotenv').config();
const { sendPublicAlert } = require('./notifier/emailNotifier');

async function testEmail() {
  try {
    await sendPublicAlert('https://www.instagram.com/test-profile/');
    console.log('Test email sent successfully!');
  } catch (error) {
    console.error('Test email failed:', error.message);
  }
}

testEmail();