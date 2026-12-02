import mysql, { type Pool, type ResultSetHeader } from "mysql2/promise";

declare global {
  var __portfolioMysqlPool: Pool | undefined;
}

function createPool(): Pool {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  const useSsl = process.env.DB_SSL === "true";

  if (databaseUrl) {
    return mysql.createPool({
      uri: databaseUrl,
      waitForConnections: true,
      connectionLimit: 5,
      ...(useSsl ? { ssl: { rejectUnauthorized: true } } : {}),
    });
  }

  return mysql.createPool({
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "portfolio_messages",
    waitForConnections: true,
    connectionLimit: 5,
    ...(useSsl ? { ssl: { rejectUnauthorized: true } } : {}),
  });
}

export function getDbPool(): Pool {
  if (!globalThis.__portfolioMysqlPool) {
    globalThis.__portfolioMysqlPool = createPool();
  }
  return globalThis.__portfolioMysqlPool;
}

let tableReady = false;

export async function ensureMessagesTable(): Promise<void> {
  if (tableReady) return;
  const pool = getDbPool();
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      sender_name VARCHAR(120) NOT NULL,
      sender_email VARCHAR(190) NOT NULL,
      subject VARCHAR(200) NULL,
      message TEXT NOT NULL,
      ip_address VARCHAR(64) NULL,
      email_status ENUM('sent', 'failed', 'not_configured') NOT NULL DEFAULT 'not_configured',
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_created_at (created_at),
      INDEX idx_sender_email (sender_email)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);
  tableReady = true;
}

export async function insertContactMessage(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
  ipAddress: string | null;
}): Promise<number> {
  await ensureMessagesTable();
  const pool = getDbPool();
  const [result] = await pool.execute<ResultSetHeader>(
    `INSERT INTO contact_messages (sender_name, sender_email, subject, message, ip_address)
     VALUES (?, ?, ?, ?, ?)`,
    [
      input.name,
      input.email,
      input.subject || null,
      input.message,
      input.ipAddress,
    ]
  );
  return result.insertId;
}

export async function updateMessageEmailStatus(
  id: number,
  status: "sent" | "failed" | "not_configured"
): Promise<void> {
  const pool = getDbPool();
  await pool.execute(
    `UPDATE contact_messages SET email_status = ? WHERE id = ?`,
    [status, id]
  );
}
