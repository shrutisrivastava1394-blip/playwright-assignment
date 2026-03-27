const fs = require('fs');
const path = require('path');

class FileHelper {
  static ensureDir(dirPath) {
    const resolved = path.resolve(dirPath);
    if (!fs.existsSync(resolved)) {
      fs.mkdirSync(resolved, { recursive: true });
    }
  }

  static writeJSON(filePath, data) {
    const resolved = path.resolve(filePath);
    this.ensureDir(path.dirname(resolved));
    fs.writeFileSync(resolved, JSON.stringify(data, null, 2), 'utf8');
  }

  static readJSON(filePath) {
    const resolved = path.resolve(filePath);
    if (!fs.existsSync(resolved)) return null;
    return JSON.parse(fs.readFileSync(resolved, 'utf8'));
  }

  static writeFile(filePath, content) {
    const resolved = path.resolve(filePath);
    this.ensureDir(path.dirname(resolved));
    fs.writeFileSync(resolved, content);
  }

  static readFile(filePath) {
    const resolved = path.resolve(filePath);
    if (!fs.existsSync(resolved)) {
      throw new Error(`File not found: ${resolved}`);
    }
    return fs.readFileSync(resolved);
  }

  static fileExists(filePath) {
    return fs.existsSync(path.resolve(filePath));
  }

  static mergeJSON(filePath, newData) {
    const existing = this.readJSON(filePath) || {};
    this.writeJSON(filePath, { ...existing, ...newData });
  }
}

module.exports = FileHelper;
