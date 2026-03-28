const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  coachId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  coachName: { type: String, required: true },
  programType: { type: String, required: true },
  sessionTime: { type: String, required: true },
  locations: [{ type: String, required: true }],
  studentsPresent: { type: Number, required: true },
  activities: [{ type: String, required: true }],
  notes: { type: String },
  date: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Activity', activitySchema);
