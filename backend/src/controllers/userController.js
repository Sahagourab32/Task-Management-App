const { AppDataSource } = require('../config/data-source');
const User = require('../entity/User');

const userRepo = AppDataSource.getRepository('User');

exports.createUser = async (req, res) => {
  try {
    const user = userRepo.create(req.body);
    const result = await userRepo.save(user);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getUsers = async (req, res) => {
  const users = await userRepo.find();
  res.json(users);
};

exports.getUserById = async (req, res) => {
  const user = await userRepo.findOneBy({ id: parseInt(req.params.id) });
  user ? res.json(user) : res.status(404).json({ message: 'User not found' });
};

exports.updateUser = async (req, res) => {
  const user = await userRepo.findOneBy({ id: parseInt(req.params.id) });
  if (!user) return res.status(404).json({ message: 'User not found' });

  userRepo.merge(user, req.body);
  const result = await userRepo.save(user);
  res.json(result);
};

exports.deleteUser = async (req, res) => {
  const result = await userRepo.delete(req.params.id);
  res.json(result);
};
