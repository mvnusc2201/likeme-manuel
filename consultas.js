const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  user: 'postgres',    
  password: 'manuel2201',
  database: 'likeme',
  allowExitOnIdle: true
});

const getPosts = async () => {
  const { rows } = await pool.query('SELECT * FROM posts');
  return rows;
};

const addPost = async (titulo, img, descripcion, likes) => {
  const sql = 'INSERT INTO posts VALUES (DEFAULT, $1, $2, $3, $4)';
  const values = [titulo, img, descripcion, likes];
  await pool.query(sql, values);
  console.log('Post agregado con éxito');
};

module.exports = { getPosts, addPost };
