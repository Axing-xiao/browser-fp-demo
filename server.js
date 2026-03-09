const express = require('express');
const app = express();
const port = 3000;

// 支持 JSON 和任意类型 body
app.use(express.json({ limit: '100kb' }));
app.use(express.text({ type: '*/*' }));

app.post('/collect', (req, res) => {
  console.log('收到无痕上报！', new Date().toLocaleString());
  console.log('原始数据：', req.body);

  let data;
  try {
    data = JSON.parse(req.body);
    console.log('解析后指纹：', data);
  } catch (e) {
    console.log('无法解析（可能是加密或二进制）：', req.body.slice(0, 200) + '...');
  }

  res.sendStatus(204); // 成功但无内容返回
});

// 托管静态文件（让浏览器能直接访问 index.html）
app.use(express.static(__dirname));

app.listen(port, () => {
  console.log(`靶机已启动！`);
  console.log(`访问测试页面： http://localhost:${port}/index.html`);
});