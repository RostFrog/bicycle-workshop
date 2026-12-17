require("dotenv").config({ path: require("path").resolve(__dirname, "../../.env") });

const express = require("express");
const session = require("express-session");
const helmet = require("helmet");
const path = require("path");
const fs = require("fs/promises");

const publicRoutes = require("./routes/publicRoutes");
const adminRoutes = require("./routes/adminRoutes");
const JsonRepository = require("./repositories/jsonRepository");
const { dataDir, uploadsDir, clientDist } = require("./config/paths");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

async function initializeFiles() {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.mkdir(uploadsDir, { recursive: true });

  const defaults = {
    "news.json": [
      {
        "id": 1,
        "title": "Подготовка велосипеда к сезону",
        "text": "Перед первой поездкой проверьте давление в шинах, тормоза и состояние цепи. Регулярный уход помогает избежать неожиданных поломок.",
        "date": "2026-12-16T10:00:00.000Z"
      },
      {
        "id": 2,
        "title": "Почему важна настройка тормозов",
        "text": "Исправные тормоза — важная часть безопасной поездки. Если тормозной путь увеличился или появился посторонний звук, стоит проверить систему.",
        "date": "2026-12-10T10:00:00.000Z"
      }
    ],
    "gallery.json": [
      { "id": 1, "title": "Проверка и настройка велосипеда", "image": "/demo/bike-repair.svg", "category": "Ремонт" },
      { "id": 2, "title": "Уход за трансмиссией", "image": "/demo/bike-service.svg", "category": "Обслуживание" },
      { "id": 3, "title": "Подготовка к поездке", "image": "/demo/bike-road.svg", "category": "Обслуживание" }
    ],
    "messages.json": [],
    "admins.json": []
  };

  for (const [fileName, initialValue] of Object.entries(defaults)) {
    const repository = new JsonRepository(path.join(dataDir, fileName), initialValue);
    await repository.ensureFile();
  }
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.disable("x-powered-by");
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      imgSrc: ["'self'", "data:"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      connectSrc: ["'self'"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      upgradeInsecureRequests: null
    }
  }
}));
app.use(express.urlencoded({ extended: false, limit: "20kb" }));
app.use(express.json({ limit: "20kb" }));

app.use(session({
  name: "workshop.sid",
  secret: process.env.SESSION_SECRET || "development-only-change-this-secret",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 1000 * 60 * 60 * 4
  }
}));

app.use("/uploads", express.static(uploadsDir));
app.get("/admin.css", (_req, res) => res.sendFile(path.join(__dirname, "../public/admin.css")));
app.use("/demo", express.static(path.join(__dirname, "../public/demo")));

app.use("/api", publicRoutes);
app.use("/admin", adminRoutes);

if (require("fs").existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/admin") || req.path.startsWith("/api")) return next();
    res.sendFile(path.join(clientDist, "index.html"));
  });
} else {
  app.get("/", (_req, res) => {
    res.status(200).send("Сервер работает. Запустите React-клиент командой npm run dev.");
  });
}

app.use((error, req, res, _next) => {
  console.error(error);
  const message = error.message || "Внутренняя ошибка сервера";
  if (req.path.startsWith("/api")) {
    return res.status(400).json({ error: message });
  }
  res.status(400).send(message);
});

initializeFiles()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Сервер запущен: http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Не удалось подготовить файлы проекта:", error);
    process.exit(1);
  });
