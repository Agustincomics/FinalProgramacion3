import { Router } from "express";
import {
  getCategorias,
  getCategoriaId,
  createCategoria,
  updateCategoria,
  deleteCategoria
} from "../controllers/categorias.controller.js";
const router = Router();

router.get('/', getCategorias)
router.get('/:id', getCategoriaId)
router.post('/', createCategoria)
router.put('/:id', updateCategoria)
router.delete('/:id', deleteCategoria) 

export default router;