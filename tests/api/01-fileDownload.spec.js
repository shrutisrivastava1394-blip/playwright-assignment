const { test, expect } = require('@playwright/test');
const path = require('path');
const FileHelper = require('../../utils/fileHelper');
const settings = require('../../config/settings.json');

const DOWNLOAD_URL = 'https://jsonplaceholder.typicode.com/todos';
const DOWNLOAD_DIR = settings.testData.downloadDir;
const DOWNLOADED_FILE = path.join(DOWNLOAD_DIR, 'todos.json');
const DOWNLOAD_META_FILE = path.join(DOWNLOAD_DIR, 'download-meta.json');

test.describe('API Test 1 - File Download', () => {
  test('should download file content from URL and persist it locally', async ({ request }) => {
    const response = await request.get(DOWNLOAD_URL);

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const body = await response.text();
    const parsed = JSON.parse(body);

    expect(Array.isArray(parsed)).toBeTruthy();
    expect(parsed.length).toBeGreaterThan(0);

    // Write the downloaded content to a file
    FileHelper.writeFile(DOWNLOADED_FILE, body);
    console.log(`Saved ${parsed.length} records to ${DOWNLOADED_FILE}`);

    // Write metadata so the upload test can locate the file
    FileHelper.writeJSON(DOWNLOAD_META_FILE, {
      sourceUrl: DOWNLOAD_URL,
      localFile: path.resolve(DOWNLOADED_FILE),
      recordCount: parsed.length,
      fileSizeBytes: Buffer.byteLength(body, 'utf8'),
      downloadedAt: new Date().toISOString(),
    });

    expect(FileHelper.fileExists(DOWNLOADED_FILE)).toBeTruthy();
  });
});
