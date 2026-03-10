import express from 'express';
import {
  getAllMessages,
  getMessageById,
  createMessage
} from '../controllers/messageController.js';

const router = express.Router();

router.get('/', getAllMessages);
router.get('/:id', getMessageById);
router.post('/', createMessage);

export default router;
