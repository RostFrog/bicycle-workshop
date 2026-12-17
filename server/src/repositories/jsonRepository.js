const fs = require("fs/promises");
const path = require("path");

// Для каждого файла создаётся своя очередь операций записи и изменения.
const operationQueues = new Map();

class JsonRepository {
  constructor(fileName, initialValue = []) {
    this.filePath = path.resolve(fileName);
    this.initialValue = initialValue;
  }

  async ensureFile() {
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    try {
      await fs.access(this.filePath);
    } catch {
      await fs.writeFile(this.filePath, JSON.stringify(this.initialValue, null, 2), "utf8");
    }
  }

  async readAll() {
    await this.ensureFile();
    const raw = await fs.readFile(this.filePath, "utf8");
    try {
      return JSON.parse(raw);
    } catch {
      throw new Error(`Файл данных повреждён: ${path.basename(this.filePath)}`);
    }
  }

  enqueue(operation) {
    const previous = operationQueues.get(this.filePath) || Promise.resolve();
    const current = previous.catch(() => {}).then(operation);
    operationQueues.set(this.filePath, current);
    return current;
  }

  async writeAll(data) {
    return this.enqueue(async () => {
      await this.ensureFile();
      const tempPath = `${this.filePath}.tmp`;
      await fs.writeFile(tempPath, JSON.stringify(data, null, 2), "utf8");
      await fs.rename(tempPath, this.filePath);
    });
  }

  async add(item) {
    return this.enqueue(async () => {
      const items = await this.readAll();
      items.push(item);
      await this.writeFileDirect(items);
      return item;
    });
  }

  // Создание ID внутри очереди исключает дубли при почти одновременных запросах.
  async addWithFactory(factory) {
    return this.enqueue(async () => {
      const items = await this.readAll();
      const item = factory(items);
      items.push(item);
      await this.writeFileDirect(items);
      return item;
    });
  }

  async removeById(id) {
    return this.enqueue(async () => {
      const items = await this.readAll();
      const filtered = items.filter((item) => String(item.id) !== String(id));
      await this.writeFileDirect(filtered);
      return filtered.length !== items.length;
    });
  }

  async writeFileDirect(data) {
    await this.ensureFile();
    const tempPath = `${this.filePath}.tmp`;
    await fs.writeFile(tempPath, JSON.stringify(data, null, 2), "utf8");
    await fs.rename(tempPath, this.filePath);
  }
}

module.exports = JsonRepository;
