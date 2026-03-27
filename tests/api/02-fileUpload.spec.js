const { test, expect } = require('@playwright/test');
const path = require('path');
const FileHelper = require('../../utils/fileHelper');
const settings = require('../../config/settings.json');

const DOWNLOAD_DIR = settings.testData.downloadDir;
const DOWNLOADED_FILE = path.join(DOWNLOAD_DIR, 'todos.json');
const DOWNLOAD_META_FILE = path.join(DOWNLOAD_DIR, 'download-meta.json');
const UPLOAD_RESULT_FILE = path.join(DOWNLOAD_DIR, 'upload-result.json');

test.describe('API Test 2 - File Upload', () => {
  test('should upload the file from download test to ConvertAPI', async ({ request }) => {
    // Use the file written by the download test
    const meta = FileHelper.readJSON(DOWNLOAD_META_FILE);
    if (meta) {
      console.log(`Uploading file from API Test 1: ${meta.localFile}`);
    }

    expect(
      FileHelper.fileExists(DOWNLOADED_FILE),
      'Downloaded file must exist before upload. Run API Test 1 first.'
    ).toBeTruthy();

    const fileBuffer = FileHelper.readFile(DOWNLOADED_FILE);

    const response = await request.post(`${settings.convertApi.baseUrl}/upload`, {
      headers: {
        Authorization: `Bearer ${settings.convertApi.secret}`,
      },
      multipart: {
        file: {
          name: 'todos.json',
          mimeType: 'application/json',
          buffer: fileBuffer,
        },
      },
    });

    console.log(`Upload response status: ${response.status()}`);
    expect(response.ok()).toBeTruthy();

    const responseBody = await response.json();
    console.log('Upload response body:', JSON.stringify(responseBody, null, 2));

    FileHelper.writeJSON(UPLOAD_RESULT_FILE, {
      uploadedFile: path.resolve(DOWNLOADED_FILE),
      fileId: responseBody.FileId ?? null,
      fileName: responseBody.FileName ?? null,
      fileSize: responseBody.FileSize ?? null,
      url: responseBody.Url ?? null,
      uploadedAt: new Date().toISOString(),
      rawResponse: responseBody,
    });

    expect(responseBody).toBeDefined();
  });
});
