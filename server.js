const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

server.use(jsonServer.bodyParser);
server.use(middlewares);

// Кастомный endpoint для авторизации
server.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const db = router.db;
  
  // Симуляция задержки сети
  setTimeout(() => {
    // Проверка обязательных полей
    if (!email || !password) {
      return res.status(400).json({
        error: 'VALIDATION_ERROR',
        message: 'Email и пароль обязательны',
        fields: {
          email: !email ? 'Введите email' : null,
          password: !password ? 'Введите пароль' : null,
        }
      });
    }

    // Проверка формата email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: 'INVALID_EMAIL',
        message: 'Некорректный формат email',
        fields: { email: 'Введите корректный email' }
      });
    }

    // Поиск пользователя
    const user = db.get('users').find({ email }).value();

    if (!user) {
      return res.status(404).json({
        error: 'USER_NOT_FOUND',
        message: 'Пользователь с таким email не найден',
        fields: { email: 'Пользователь не найден' }
      });
    }

    if (user.password !== password) {
      return res.status(401).json({
        error: 'INVALID_PASSWORD',
        message: 'Неверный пароль',
        fields: { password: 'Неверный пароль' }
      });
    }

    // Симуляция различных ошибок (для тестирования)
    // Раскомментируйте нужную ошибку для проверки
    
    // return res.status(500).json({
    //   error: 'SERVER_ERROR',
    //   message: 'Внутренняя ошибка сервера. Попробуйте позже.'
    // });

    // return res.status(503).json({
    //   error: 'SERVICE_UNAVAILABLE',
    //   message: 'Сервис временно недоступен'
    // });

    // return res.status(429).json({
    //   error: 'TOO_MANY_REQUESTS',
    //   message: 'Слишком много попыток входа. Попробуйте через 5 минут.'
    // });

    // Успешная авторизация
    const { password: _, ...userWithoutPassword } = user;
    
    res.status(200).json({
      success: true,
      message: 'Успешная авторизация',
      data: {
        user: userWithoutPassword,
        token: user.token,
      }
    });
  }, 1000);
});

// Проверка токена
server.get('/api/auth/me', (req, res) => {
  const authHeader = req.headers.authorization;
  const db = router.db;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'UNAUTHORIZED',
      message: 'Токен отсутствует или некорректен'
    });
  }

  const token = authHeader.substring(7);
  const user = db.get('users').find({ token }).value();

  if (!user) {
    return res.status(401).json({
      error: 'INVALID_TOKEN',
      message: 'Недействительный токен'
    });
  }

  const { password: _, ...userWithoutPassword } = user;
  res.status(200).json({
    success: true,
    data: { user: userWithoutPassword }
  });
});

server.use('/api', router);

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`🚀 JSON Server запущен на http://localhost:${PORT}`);
  console.log(`📝 API: http://localhost:${PORT}/api`);
  console.log(`🔐 Login: POST http://localhost:${PORT}/api/auth/login`);
});

