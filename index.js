const express = require('express');
const cors = require('cors');
const { getPosts, addPost } = require('./consultas');

const app = express();

app.use(cors());           
app.use(express.json());

app.listen(3000, console.log('SERVIDOR encendido en puerto 3000'));

app.get('/posts', async (req, res) => {
  try {
    const posts = await getPosts();
    res.json(posts);
  } catch (e) {
    res.status(500).json({ error: 'Error al obtener posts' });
  }
});

app.post('/posts', async (req, res) => {
  try {
    const { titulo, img, descripcion, likes } = req.body;
    await addPost(titulo, img, descripcion, likes);
    res.send('Post agregado con éxito');
  } catch (e) {
    res.status(500).json({ error: 'Error al agregar post' });
  }
});

app.put('/posts/like/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const postActualizado = await updateLikes(id);
    res.json(postActualizado);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar likes' });
  }
});

app.delete('/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const postEliminado = await deletePost(id);

    if (!postEliminado) return res.status(404).json({ error: "Post no existe" });

    res.json({ message: "Post eliminado", data: postEliminado });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar post" });
  }
});

