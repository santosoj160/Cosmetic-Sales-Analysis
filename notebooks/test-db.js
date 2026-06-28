const { Client } = require('pg');

// Konfigurasi koneksi database
const connectionString = 'postgresql://postgres:password_kamu@localhost:5432/nama_database_kamu';

// Atau bisa menggunakan objek konfigurasi seperti ini:
/*
const client = new Client({
  user: 'postgres',
  host: 'localhost',
  database: 'Project Co.Ltd',
  password: 'Ilovejoko2',
  port: 5433,
});
*/

const client = new Client({ connectionString });

async function checkConnection() {
  try {
    // Membuka koneksi
    await client.connect();
    console.log('---');
    console.log('✅ Koneksi ke PostgreSQL Berhasil!');
    
    // Test query sederhana untuk mengambil waktu server saat ini
    const res = await client.query('SELECT NOW() as current_time');
    console.log(`🕒 Waktu Server DB: ${res.rows[0].current_time}`);
    console.log('---');
    
  } catch (err) {
    console.error('❌ Koneksi Gagal:', err.stack);
  } finally {
    // Menutup koneksi setelah selesai
    await client.end();
  }
}

checkConnection();

