const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// 提供靜態資源（如 form.html、script.js、style.css）
app.use(express.static(__dirname + '/www'));

// 處理 JSON 格式的請求（如果用 fetch 或 axios）
app.use(express.json());

// 處理表單格式（jQuery.post 預設格式）
app.use(express.urlencoded({ extended: true }));

// 匯入路由邏輯
require('./routes/homeroute.js').route(app, path);

// 啟動伺服器
app.listen(port, () => {
  console.log(` Server running at http://localhost:${port}`);
});
