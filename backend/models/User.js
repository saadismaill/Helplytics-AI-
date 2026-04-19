const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['Need Help', 'Can Help', 'Both'], required: true },
  location: { type: String },
  skills: [{ type: String }],
  interests: [{ type: String }],
  trustScore: { type: Number, default: 100 },
  contributions: { type: Number, default: 0 },
  badges: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
