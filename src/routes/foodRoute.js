import express from 'express';
import * as controller from '../controllers/foodController.js';

const router = express.Router();

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.delete('/foods/:id', controller.remove);
router.put('/foods/:id', controller.update);

export default router;
