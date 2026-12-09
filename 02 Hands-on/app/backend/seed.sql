INSERT INTO kategori (nama) VALUES
  ('Film'),
  ('Serial')
ON CONFLICT (nama) DO NOTHING;

INSERT INTO item (judul, kategori_id, sutradara, tahun_rilis, rating, tayang)
SELECT data.judul, kategori.id, data.sutradara, data.tahun_rilis, data.rating, data.tayang::date
FROM (VALUES
  ('Interstellar', 'Film', 'Christopher Nolan', 2014, 8.7, '2014-11-07'),
  ('Inception', 'Film', 'Christopher Nolan', 2010, 8.8, '2010-07-16'),
  ('The Dark Knight', 'Film', 'Christopher Nolan', 2008, 9.0, '2008-07-18'),
  ('Avengers: Endgame', 'Film', 'Anthony Russo dan Joe Russo', 2019, 8.4, '2019-04-26'),
  ('Parasite', 'Film', 'Bong Joon-ho', 2019, 8.5, '2019-05-30'),
  ('Stranger Things', 'Serial', 'The Duffer Brothers', 2016, 8.6, '2016-07-15'),
  ('Breaking Bad', 'Serial', 'Vince Gilligan', 2008, 9.5, '2008-01-20'),
  ('Squid Game', 'Serial', 'Hwang Dong-hyuk', 2021, 8.0, '2021-09-17'),
  ('The Last of Us', 'Serial', 'Craig Mazin dan Neil Druckmann', 2023, 8.5, '2023-01-15'),
  ('Wednesday', 'Serial', 'Tim Burton', 2022, 8.0, '2022-11-23')
) AS data(judul, nama_kategori, sutradara, tahun_rilis, rating, tayang)
JOIN kategori ON kategori.nama = data.nama_kategori
WHERE NOT EXISTS (
  SELECT 1 FROM item WHERE item.judul = data.judul
);
