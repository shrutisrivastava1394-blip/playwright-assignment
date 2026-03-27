const { test, expect } = require('@playwright/test');
const path = require('path');
const FileHelper = require('../../utils/fileHelper');
const settings = require('../../config/settings.json');

const AUTH_RESULT_FILE = path.join(settings.testData.downloadDir, 'auth-result.json');

test.describe('API Test 3 - Auth Token', () => {
  test('should create a short-lived token and use it to fetch user info', async ({ request }) => {
    // Step 1: Exchange the permanent secret for a temporary token
    const tokenResponse = await request.post(`${settings.convertApi.baseUrl}/token/create`, {
      params: {
        Secret: settings.convertApi.secret,
        Count: '5',
        Valid: '30',
      },
    });

    console.log(`Token creation status: ${tokenResponse.status()}`);
    expect(tokenResponse.ok()).toBeTruthy();

    const tokenData = await tokenResponse.json();
    console.log('Token response:', JSON.stringify(tokenData, null, 2));

    const token = tokenData.Token ?? tokenData.token;
    expect(token).toBeTruthy();
    console.log(`Token issued: ${token.substring(0, 12)}...`);

    // Step 2: Use the token to call the user info endpoint
    const userResponse = await request.get(`${settings.convertApi.baseUrl}/user`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log(`User info status: ${userResponse.status()}`);
    expect(userResponse.ok()).toBeTruthy();

    const userData = await userResponse.json();
    console.log('User data:', JSON.stringify(userData, null, 2));

    FileHelper.writeJSON(AUTH_RESULT_FILE, {
      tokenCreated: true,
      tokenPrefix: token.substring(0, 12) + '...',
      userId: userData.Id ?? userData.UserId ?? null,
      userEmail: userData.Email ?? null,
      remainingCredits: userData.CreditsLeft ?? null,
      testedAt: new Date().toISOString(),
    });

    expect(userData).toBeDefined();
  });
});
