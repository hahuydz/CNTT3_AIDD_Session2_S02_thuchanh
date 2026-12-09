const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

class UserError extends Error {}

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, tasks: [] };
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function validateTitle(rawTitle) {
  const title = (rawTitle || '').trim();
  if (title === '') {
    throw new UserError('Tên việc không được rỗng.');
  }
  return title;
}

function parseId(rawId) {
  if (!/^[1-9]\d*$/.test(rawId || '')) {
    throw new UserError(`Số việc không hợp lệ: "${rawId || ''}".`);
  }
  return Number(rawId);
}

function isValidDate(text) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text || '');
  if (!m) return false;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const dt = new Date(Date.UTC(year, month - 1, day));
  return dt.getUTCFullYear() === year && dt.getUTCMonth() === month - 1 && dt.getUTCDate() === day;
}

function addTask(args) {
  const words = [...args];
  let due = null;
  const dueIdx = words.indexOf('--due');
  if (dueIdx !== -1) {
    due = words[dueIdx + 1];
    if (due === undefined) {
      throw new UserError('Thiếu ngày sau --due (dạng YYYY-MM-DD).');
    }
    if (!isValidDate(due)) {
      throw new UserError(`Ngày hạn không hợp lệ: "${due}".`);
    }
    words.splice(dueIdx, 2);
  }
  const title = validateTitle(words.join(' '));
  const data = loadData();
  const task = { id: data.nextId, title, done: false, due };
  data.tasks.push(task);
  data.nextId += 1;
  saveData(data);
  return `Đã thêm #${task.id}: ${task.title}`;
}

function listTasks() {
  const data = loadData();
  if (data.tasks.length === 0) {
    return 'Chưa có việc nào.';
  }
  return [...data.tasks]
    .sort((a, b) => a.id - b.id)
    .map(t => `#${t.id} [${t.done ? 'x' : ' '}] ${t.title}${t.due ? ` (hạn ${t.due})` : ''}`)
    .join('\n');
}

function findTask(data, id) {
  const task = data.tasks.find(t => t.id === id);
  if (!task) {
    throw new UserError(`Không có việc #${id}.`);
  }
  return task;
}

function markDone(args) {
  const id = parseId(args[0]);
  const data = loadData();
  const task = findTask(data, id);
  task.done = true;
  saveData(data);
  return `Đã xong #${task.id}: ${task.title}`;
}

function renameTask(args) {
  const id = parseId(args[0]);
  const newTitle = validateTitle(args.slice(1).join(' '));
  const data = loadData();
  const task = findTask(data, id);
  task.title = newTitle;
  saveData(data);
  return `Đã đổi tên #${task.id}: ${task.title}`;
}

function deleteTask(args) {
  const id = parseId(args[0]);
  const data = loadData();
  const task = findTask(data, id);
  data.tasks = data.tasks.filter(t => t.id !== task.id);
  saveData(data);
  return `Đã xóa #${task.id}: ${task.title}`;
}

const commands = {
  add: addTask,
  list: listTasks,
  done: markDone,
  rename: renameTask,
  delete: deleteTask,
};

function main(argv) {
  const [command, ...args] = argv;
  const handler = commands[command];
  if (!handler) {
    throw new UserError('Cách dùng: node todo.js add "<tên việc>" [--due YYYY-MM-DD] | list | done <số> | rename <số> "<tên mới>" | delete <số>');
  }
  console.log(handler(args));
}

try {
  main(process.argv.slice(2));
} catch (err) {
  if (!(err instanceof UserError)) throw err;
  console.error(err.message);
  process.exitCode = 1;
}
