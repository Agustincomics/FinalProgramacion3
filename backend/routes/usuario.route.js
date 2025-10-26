import { Router } from "express";
import {
  getUsuarios,
  getUsuarioId,
  createUsuario,
  updateUsuario,
  deleteUsuario
} from "../controllers/usuarios.controller.js";
const router = Router();

router.get('/', getUsuarios)
router.get('/:id', getUsuarioId)
router.post('/', createUsuario)
router.put('/:id', updateUsuario)
router.delete('/:id', deleteUsuario) 

export default router;