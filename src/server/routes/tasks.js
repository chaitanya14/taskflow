const { Router } = require('express');
const taskService = require('../services/taskService');
const { requireAuth } = require('../middleware/auth');
const { envelope, ERROR_CODE } = require('../../shared/constants');

const router = Router();

// All task routes require authentication
router.use(requireAuth);

// ---------- GET /api/tasks ----------
router.get('/', async (req, res, next) => {
  try {
    const { board_id, status, assignee_id, page, per_page } = req.query;
    const result = await taskService.list({
      boardId: board_id,
      status,
      assigneeId: assignee_id,
      page: parseInt(page, 10) || 1,
      perPage: parseInt(per_page, 10) || 50,
    });
    res.json(envelope(result.results, null, { total: result.total }));
  } catch (err) {
    next(err);
  }
});

// ---------- POST /api/tasks ----------
router.post('/', async (req, res, next) => {
  try {
    const { title, description, status, board_id, assignee_id, position } = req.body;
    if (!title || !board_id) {
      return res.status(400).json(envelope(null, {
        code: ERROR_CODE.VALIDATION,
        message: 'title and board_id are required',
      }));
    }
    const task = await taskService.create({
      title, description, status, board_id, assignee_id, position,
    });
    res.status(201).json(envelope(task));
  } catch (err) {
    next(err);
  }
});

// ---------- PATCH /api/tasks/:id ----------
router.patch('/:id', async (req, res, next) => {
  try {
    const task = await taskService.update(req.params.id, req.body);
    if (!task) {
      return res.status(404).json(envelope(null, {
        code: ERROR_CODE.NOT_FOUND,
        message: 'Task not found',
      }));
    }
    res.json(envelope(task));
  } catch (err) {
    next(err);
  }
});

// ---------- DELETE /api/tasks/:id ----------
router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await taskService.remove(req.params.id);
    if (!deleted) {
      return res.status(404).json(envelope(null, {
        code: ERROR_CODE.NOT_FOUND,
        message: 'Task not found',
      }));
    }
    res.json(envelope({ deleted: true }));
  } catch (err) {
    next(err);
  }
});

module.exports = router;
