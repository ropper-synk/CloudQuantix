const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

// Manually parse .env file to load the environment variables
const envPath = path.join(__dirname, '../.env');
if (fs.existsSync(envPath)) {
  console.log('Loading .env file from:', envPath);
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split(/\r?\n/).forEach(line => {
    // Skip comments and empty lines
    if (line.trim().startsWith('#') || !line.trim()) return;
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      const key = match[1];
      let value = match[2] || '';
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.substring(1, value.length - 1);
      } else if (value.startsWith("'") && value.endsWith("'")) {
        value = value.substring(1, value.length - 1);
      }
      process.env[key] = value.trim();
    }
  });
} else {
  console.log('.env file not found at:', envPath);
}

const config = {
  host: process.env.DB_HOST || '91.108.105.168',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Saurabh@2000',
  database: process.env.DB_NAME || 'CloudQuantix',
};

async function main() {
  console.log('Connecting to database:', {
    host: config.host,
    port: config.port,
    user: config.user,
    database: config.database
  });

  let connection;
  try {
    connection = await mysql.createConnection(config);
    console.log('✓ Database connection successful.');

    // Ensure admins table exists
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS admins (
        id BIGINT PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        name VARCHAR(255) NOT NULL,
        role ENUM('admin') DEFAULT 'admin',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✓ Admins table check/creation successful.');

    const email = 'shindesaurabh0321@gmail.com';
    const password = 'Saurabh@2000';
    const name = 'Administrator';

    // Check if the user exists
    const [rows] = await connection.query(
      'SELECT id FROM admins WHERE LOWER(email) = LOWER(?) LIMIT 1',
      [email]
    );

    if (rows.length > 0) {
      // Update existing admin password and role
      const adminId = rows[0].id;
      await connection.execute(
        'UPDATE admins SET password = ?, role = "admin", name = ? WHERE id = ?',
        [password, name, adminId]
      );
      console.log(`✓ Admin user "${email}" updated successfully with password "${password}".`);
    } else {
      // Insert new admin
      const id = Math.floor(Date.now() / 1000) + Math.floor(Math.random() * 100000);
      await connection.execute(
        'INSERT INTO admins (id, email, password, name, role) VALUES (?, ?, ?, ?, "admin")',
        [id, email, password, name]
      );
      console.log(`✓ Admin user "${email}" inserted successfully with password "${password}".`);
    }

    // Verify row
    const [verifyRows] = await connection.query(
      'SELECT id, email, password, name, role FROM admins WHERE LOWER(email) = LOWER(?) LIMIT 1',
      [email]
    );
    console.log('Current admin record in DB:', verifyRows[0]);

  } catch (error) {
    console.error('✗ Error occurred:', error);
  } finally {
    if (connection) {
      await connection.end();
      console.log('Database connection closed.');
    }
  }
}

main();
