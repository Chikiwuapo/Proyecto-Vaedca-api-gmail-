import os
import sqlite3
from pathlib import Path

DB_PATH = os.getenv('CONTACT_DB_PATH', str(Path(__file__).with_name('contact.db')))
DB_PATH = str(Path(DB_PATH))  # normaliza
_db_parent = Path(DB_PATH).parent
try:
    _db_parent.mkdir(parents=True, exist_ok=True)
except Exception:
    # si falla crear directorio, se intentará conectar igualmente y SQLite fallará de forma explícita
    pass


def get_connection():
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_connection()
    try:
        conn.execute(
            '''CREATE TABLE IF NOT EXISTS contacts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )'''
        )
        conn.commit()
    finally:
        conn.close()


def insert_contact(name: str, email: str, message: str) -> int:
    conn = get_connection()
    try:
        cur = conn.execute(
            'INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)',
            (name, email, message)
        )
        conn.commit()
        return cur.lastrowid
    finally:
        conn.close()

