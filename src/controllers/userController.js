const User = require('../models/User');

exports.getCoaches = async (req, res) => {
  try {
    const coaches = await User.find({ role: 'coach' }).select('-password').sort({ name: 1 });
    res.status(200).json(coaches);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addCoach = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already exists' });

    const coach = new User({ name, email, password, role: 'coach' });
    await coach.save();
    res.status(201).json(coach);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.changeCoachPassword = async (req, res) => {
  try {
    const { password } = req.body;
    const { id } = req.params;
    
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: 'Coach not found' });
    
    user.password = password; // Hashing handled by pre('save') in model
    await user.save();
    
    res.status(200).json({ message: 'Password updated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteCoach = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await User.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Coach not found' });
    res.status(200).json({ message: 'Coach deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.toggleCoachStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: 'Coach not found' });
    
    user.isActive = !user.isActive;
    await user.save();
    
    res.status(200).json({ message: `Coach status changed to ${user.isActive ? 'Active' : 'Disabled'}`, isActive: user.isActive });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
