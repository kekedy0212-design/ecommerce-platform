// deploy.js - 确保图片被正确部署
const fs = require('fs-extra');
const path = require('path');

// 复制 public 文件夹到 dist
fs.copySync(path.join(__dirname, 'public'), path.join(__dirname, 'dist'), {
  filter: (src) => {
    // 排除不需要的文件
    return !src.includes('node_modules');
  }
});

console.log('Public files copied to dist folder');