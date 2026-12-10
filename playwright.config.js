const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://127.0.0.1:8080' },
  webServer: { command: '"' + process.execPath + '" node_modules/http-server/bin/http-server public -a 127.0.0.1 -p 8080 -c-1', url: 'http://127.0.0.1:8080' },
});
