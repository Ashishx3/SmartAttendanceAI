import mongoose from "mongoose";

const classroomSessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
  },
  date: {
    type: Date,
    default: Date.now,
  },
  totalStudents: Number,
  emptySeats: Number,
  mobileDetected: Number,
  teacherPresent: Boolean,
  duration: Number,
});

export default mongoose.models.classroomSessions ||
mongoose.model("classroomSessions", classroomSessionSchema);