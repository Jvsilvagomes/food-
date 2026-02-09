import express from 'express';
import * as controller from '../controllers/comidaController.js';

const router = express.Router();

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.delete('/:id', controller.remove);
router.put('/:id', controller.update);

export default router;
