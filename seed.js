require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');
const Config = require('./src/models/Config');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // 1. Create Default Config
    const configExists = await Config.findOne();
    if (!configExists) {
      const defaultConfig = new Config({
        programTypes: ['School Fitness Program', 'Excellence Sports Program', 'School Fitness / Excellence Sports'],
        sessionTimes: ['Morning', 'Evening', 'Morning / Evening'],
        activityOptions: ['Physical Training', 'Football Training', 'Yoga Training']
      });
      await defaultConfig.save();
      console.log('✅ Default configuration seeded.');
    }

    // 2. Create Admin User
    const adminExists = await User.findOne({ email: 'admin@coach.com' });
    if (!adminExists) {
      const admin = new User({
        name: 'System Admin',
        email: 'admin@coach.com',
        password: 'admin123',
        role: 'admin'
      });
      await admin.save();
      console.log('✅ Admin user created: admin@coach.com / admin123');
    }

    // 3. Create a Demo Coach
    const coachExists = await User.findOne({ email: 'rahul@coach.com' });
    if (!coachExists) {
        const coach = new User({
          name: 'Rahul Sharma',
          email: 'rahul@coach.com',
          password: 'coach123',
          role: 'coach'
        });
        await coach.save();
        console.log('✅ Coach user created: rahul@coach.com / coach123');
      }

    console.log('Seeding complete!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seed();
