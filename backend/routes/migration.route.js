import { Router } from "express";
import {
  createDatabase,
  createTables,
  createData,
} from "../controllers/migration.controller.js";
const router = Router()

router.get('/create-db', createDatabase)
router.get('/create-tables', createTables)
router.get('/create-data', createData) 

export default router;