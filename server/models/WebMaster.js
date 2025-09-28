import mongoose from 'mongoose';

const webMasterSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true },   // hash in prod
  role:     { type: String, default: 'superadmin' },
}, { timestamps: true });

export default mongoose.model('WebMaster', webMasterSchema);
