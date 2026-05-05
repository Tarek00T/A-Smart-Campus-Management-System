const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    studentId: { type: String, required: true, unique: true },
    department: { type: String, required: true },
    email: { type: String, required: true },
    status: { type: String, default: 'Active' }
});

module.exports = mongoose.model('Student', StudentSchema);