const { Router } = require('express');
const boardService = require('../services/boardService');
const { requireAuth } = require('../middleware/auth');
const { envelope, ERROR_CODE } = require('../../shared/constants');

const router = Router();

// All board routes require authentication
router.use(requireAuth);

// ---------- GET /api/boards ----------
router.get('/', async (req, res, next) => {
  try {
    const boards = await boardService.listForUser(req.user.id);
    res.json(envelope(boards));
  } catch (err) {
    next(err);
  }
});

// ---------- GET /api/boards/:id ----------
router.get('/:id', async (req, res, next) => {
  try {
    const board = await boardService.getById(req.params.id);
    if (!board) {
      return res.status(404).json(envelope(null, {
        code: ERROR_CODE.NOT_FOUND,
        message: 'Board not found',
      }));
    }
    res.json(envelope(board));
  } catch (err) {
    next(err);
  }
});

// ---------- POST /api/boards ----------
router.post('/', async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json(envelope(null, {
        code: ERROR_CODE.VALIDATION,
        message: 'Board name is required',
      }));
    }
    const board = await boardService.create({ name, ownerId: req.user.id });
    res.status(201).json(envelope(board));
  } catch (err) {
    next(err);
  }
});

// ---------- DELETE /api/boards/:id ----------
router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await boardService.remove(req.params.id);
    if (!deleted) {
      return res.status(404).json(envelope(null, {
        code: ERROR_CODE.NOT_FOUND,
        message: 'Board not found',
      }));
    }
    res.json(envelope({ deleted: true }));
  } catch (err) {
    next(err);
  }
});

module.exports = router;
