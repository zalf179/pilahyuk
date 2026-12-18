CREATE TABLE IF NOT EXISTS sampah (
  id_sampah INT AUTO_INCREMENT PRIMARY KEY,
  nama_sampah VARCHAR(255) NOT NULL,
  kategori ENUM('Organik', 'Anorganik', 'B3', 'Residu') NOT NULL,
  material VARCHAR(255) NOT NULL,
  dapat_didaur_ulang TINYINT(1) NOT NULL DEFAULT 0,
  cara_pengelolaan TEXT NOT NULL,
  dampak_lingkungan TEXT NOT NULL,
  tips TEXT NOT NULL,
  deskripsi TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
