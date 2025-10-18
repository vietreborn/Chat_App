import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  sender: String,
  receiver: String,
  message: String,
  timestamp: { type: Date, default: Date.now },
});

const Message = mongoose.model("Data", messageSchema, "Data");

export default class MessageModel {
  constructor(sender, receiver, message) {
    this.sender = sender;
    this.receiver = receiver;
    this.message = message;
  }

  async save() {
    const msg = new Message(this);
    console.log("✅ Đã lưu vào MongoDB:", msg);
    return await msg.save();
  }

  static async getMessagesBetween(userA, userB) {
    return await Message.find({
      $or: [
        { sender: userA, receiver: userB },
        { sender: userB, receiver: userA },
      ],
    }).sort({ timestamp: 1 });
  }

  static async getTopSender() {
    const result = await Message.aggregate([
      { $group: { _id: "$sender", total: { $sum: 1 } } },
      { $sort: { total: -1 } },
      { $limit: 1 },
    ]);
    return result[0] || null;
  }
}
