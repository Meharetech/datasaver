const Config = require('../models/Config');

exports.getConfig = async (req, res) => {
  try {
    let config = await Config.findOne();
    if (!config) {
      config = new Config();
      await config.save();
    }
    res.status(200).json(config);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateConfig = async (req, res) => {
  try {
    const { programTypes, sessionTimes, activityOptions } = req.body;
    let config = await Config.findOne();
    if (!config) config = new Config();

    if (programTypes) config.programTypes = programTypes;
    if (sessionTimes) config.sessionTimes = sessionTimes;
    if (activityOptions) config.activityOptions = activityOptions;
    config.updatedAt = Date.now();

    await config.save();
    res.status(200).json(config);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
