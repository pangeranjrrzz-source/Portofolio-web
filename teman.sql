CREATE DATABASE db_teman;
USE db_teman;
CREATE TABLE teman (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(10) NOT NULL,
    email VARCHAR(50) NOT NULL UNIQUE,
    nomor_telepon VARCHAR(50) NOT NULL UNIQUE,
    alamat TEXT
);
INSERT INTO teman (nama, email, nomor_telepon, alamat) VALUES
('Andi', 'andi@example.com', '08123456789', 'Jl. Merdeka No. 123'),
('Budi', 'budi@example.com', '08123456780', 'Jl. Sudirman No. 456'),
('Citra', 'citra@example.com', '08123456781', 'Jl. Diponegoro No. 789'),
('Dewi', 'dewi@example.com', '08123456782', 'Jl. Gatot Subroto No. 1012'),
('Eka', 'eka@example.com', '08123456783', 'Jl. Jenderal Sudirman No. 1014'),
('Fajar', 'fajar@example.com', '08123456784', 'Jl. Ir. H. Juanda No. 1016'),
('Gita', 'gita@example.com', '08123456785', 'Jl. Hasanuddin No. 1018'),
('Hadi', 'hadi@example.com', '08123456786', 'Jl. Diponegoro No. 1020'),
('Intan', 'intan@example.com', '08123456787', 'Jl. Sudirman No. 1022'),
('Joko', 'joko@example.com', '08123456788', 'Jl. Merdeka No. 1024')
;
SELECT * FROM teman;
SELECT * FROM teman WHERE nama = 'Joko';
CREATE TABLE hobi (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_teman INT,
    nama_hobi VARCHAR(50) NOT NULL,
    FOREIGN KEY (id_teman) REFERENCES teman(id)
);
INSERT INTO hobi (id_teman, nama_hobi) VALUES
(1, 'Bermain Bola'),
(2, 'Membaca Buku'),
(3, 'Berenang'),
(4, 'Memasak'),
(5, 'Bermain Gitar'),
(6, 'Menulis Cerita'),
(7, 'Fotografi'),
(8, 'Bersepeda'),
(9, 'Melukis'),
(10, 'Menonton Film');
SELECT * FROM hobi;
SELECT teman.nama, hobi.nama_hobi FROM teman JOIN hobi ON teman.id = hobi.id_teman;