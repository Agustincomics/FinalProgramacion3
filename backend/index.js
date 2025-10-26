import express from 'express';
import migrationRoutes from './routes/migration.route.js';
import usuarioRoutes from './routes/usuario.route.js';
import productosRoutes from './routes/productos.route.js';
import categoriasRoutes from './routes/categorias.route.js';



const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());



app.use('/api/migration/', migrationRoutes);
app.use('/api/usuarios/', usuarioRoutes);
app.use('/api/productos/', productosRoutes);
app.use('/api/categorias/', categoriasRoutes);


app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});