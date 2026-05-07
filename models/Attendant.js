const mongoose = require('mongoose');

const AttendantSchema = new mongoose.Schema({
    name: { type: String, required: true },

    phoneNumber: { type: String, required: true },

    password: { type: String, required: true },

    email: { type: String, required: true, unique: true },

    staffId: { type: String, required: true, unique: true },

    role: { type: String, default: 'Attendant' }
}, { timestamps: true });

module.exports = mongoose.model("Attendant", AttendantSchema);