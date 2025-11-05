const { AppDataSource } = require('../config/data-source');

const taskRepo = AppDataSource.getRepository('Task');

exports.createTask = async (req, res) => {
  try {
    const { title, description, dueDate, status } = req.body;
    if (!title) return res.status(400).json({ message: 'Title is required' });
    const task = taskRepo.create({
      title,
      description: description || null,
      dueDate: dueDate || null,
      status: status || 'pending',
      userId: req.user.userId,
    });
    const saved = await taskRepo.save(task);
    return res.status(201).json(saved);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.getTasks = async (req, res) => {
  try {
    const list = await taskRepo.find({ where: { userId: req.user.userId }, order: { createdAt: 'DESC' } });
    return res.json(list);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.getTaskById = async (req, res) => {
  const task = await taskRepo.findOne({ where: { id: parseInt(req.params.id), userId: req.user.userId } });
  return task ? res.json(task) : res.status(404).json({ message: 'Task not found' });
};

exports.updateTask = async (req, res) => {
  const task = await taskRepo.findOne({ where: { id: parseInt(req.params.id), userId: req.user.userId } });
  if (!task) return res.status(404).json({ message: 'Task not found' });
  taskRepo.merge(task, req.body);
  const saved = await taskRepo.save(task);
  return res.json(saved);
};

exports.deleteTask = async (req, res) => {
  const result = await taskRepo.delete({ id: parseInt(req.params.id), userId: req.user.userId });
  return res.json(result);
};


