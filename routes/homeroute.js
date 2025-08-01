module.exports.route = (app, path) => {
  // 首頁：顯示登入頁面
  app.get('/', (req, res) => {
    const filePath = path.resolve('./www/form.html');
    res.sendFile(filePath);
  });

  // 帳號頁面
  app.get('/account', (req, res) => {
    const filePath = path.resolve('./www/account.html');
    res.sendFile(filePath);
  });

  // 模擬的帳密資料
  const users = [
    { email: 'user1@gmail.com', password: '123' },
    { email: 'user2@gmail.com', password: '456' },
    { email: 'user3@gmail.com', password: '789' }
  ];

  // 登入 API
app.post('/api/login', (req, res) => {
  try {
    const { email, password } = req.body;

    console.log(" Received email:", email);
    console.log(" Received password:", password);

    const match = users.find(user => user.email === email && user.password === password);

    res.json({ valid: !!match });
  } catch (error) {
    console.error(" Error occurred:", error.message);
    res.status(500).json({ error: "Server error" });
  }
});
};
