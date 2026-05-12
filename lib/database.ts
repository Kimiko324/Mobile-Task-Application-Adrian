import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase | null = null;

export const initDB = async () => {
  db = await SQLite.openDatabaseAsync('tasks.db');
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      status TEXT
    );
  `);
};

export const getTask = async () => {
  if (!db) return [];
  return await db.getAllAsync('SELECT * FROM tasks');
};

export const addTask = async (title: string, description: string, status: string) => {
  if (!db) return;
  await db.runAsync('INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)', [title, description, status]);
};

export const deleteTask = async (id: number) => {
  if (!db) return;
  await db.runAsync('DELETE FROM tasks WHERE id = ?', [id]);
};