import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  roles: {
    type: [String],
    default: ['user'],
  },
  createdAt: { type: Date, default: Date.now },
});

userSchema.methods.hasRole = function (role) {
  return this.roles.includes(role);
};

export default mongoose.model('User', userSchema);