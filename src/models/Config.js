const mongoose = require('mongoose');

const configSchema = new mongoose.Schema({
  programTypes: [{ type: String, default: ['School Fitness Program', 'Excellence Sports Program', 'School Fitness / Excellence Sports'] }],
  sessionTimes: [{ type: String, default: ['Morning', 'Evening', 'Morning / Evening'] }],
  activityOptions: [{ type: String, default: ['Physical Training', 'Football Training', 'Yoga Training'] }],
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Config', configSchema);
