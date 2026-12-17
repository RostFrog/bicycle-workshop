require("dotenv").config({ path: require("path").resolve(__dirname, "../../.env") });
const readline = require("readline");
const bcrypt = require("bcryptjs");
const path = require("path");
const JsonRepository = require("../src/repositories/jsonRepository");
const { dataDir } = require("../src/config/paths");

const repository = new JsonRepository(path.join(dataDir, "admins.json"));

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  try {
    const username = (await ask("Логин администратора: ")).trim();
    const password = await ask("Пароль администратора (не менее 8 символов): ");
    if (username.length < 3) throw new Error("Логин должен содержать минимум 3 символа.");
    if (password.length < 8) throw new Error("Пароль должен содержать минимум 8 символов.");

    const admins = await repository.readAll();
    if (admins.some((admin) => admin.username === username)) {
      throw new Error("Администратор с таким логином уже существует.");
    }
    const passwordHash = await bcrypt.hash(password, 12);
    await repository.add({ username, passwordHash });
    console.log("Администратор создан. Пароль сохранён в виде bcrypt-хеша.");
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    rl.close();
  }
})();
