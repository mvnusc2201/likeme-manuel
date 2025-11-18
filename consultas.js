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

const updateLikes = async (id) => {
  try {
    const consulta = "UPDATE posts SET likes = likes + 1 WHERE id = $1 RETURNING *";
    const values = [id];
    const { rows } = await pool.query(consulta, values);
    return rows[0];
  } catch (error) {
    console.error("Error en updateLikes:", error);
    throw error;
  }
};

const deletePost = async (id) => {
  try {
    const consulta = "DELETE FROM posts WHERE id = $1 RETURNING *";
    const values = [id];
    const { rows } = await pool.query(consulta, values);
    return rows[0];
  } catch (error) {
    console.error("Error en deletePost:", error);
    throw error;
  }
};

module.exports = { getPosts, addPost, updateLikes, deletePost };

