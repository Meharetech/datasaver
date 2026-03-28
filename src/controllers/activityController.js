const Activity = require('../models/Activity');
const User = require('../models/User');

exports.createActivity = async (req, res) => {
  try {
    const activity = new Activity({
      ...req.body,
      coachId: req.user._id,
      coachName: req.user.name,
    });
    await activity.save();

    await User.findByIdAndUpdate(req.user._id, { $inc: { sessions: 1, students: req.body.studentsPresent } });

    res.status(201).json(activity);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getActivities = async (req, res) => {
  try {
    const query = req.user.role === 'admin' ? {} : { coachId: req.user._id };
    const activities = await Activity.find(query).sort({ date: -1 });
    res.status(200).json(activities);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const totalActivities = await Activity.countDocuments();
    const totalCoaches = await User.countDocuments({ role: 'coach' });
    const studentsResult = await Activity.aggregate([{ $group: { _id: null, total: { $sum: '$studentsPresent' } } }]);
    
    res.status(200).json({
      totalActivities,
      totalCoaches,
      totalStudents: studentsResult[0]?.total || 0,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
