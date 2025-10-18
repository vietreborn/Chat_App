import MessageModel from "../models/MessageModel.js";
import UserModel from "../models/UserModel.js";

export default class MessageController {
  static async send(req, res) {
    try {
      const { sender, receiver, message } = req.body;
      if (!sender || !receiver || !message)
        return res.status(400).json({ error: "Thiếu thông tin tin nhắn" });

      const senderUser = await UserModel.findByUsername(sender);
      const receiverUser = await UserModel.findByUsername(receiver);

      if (!senderUser || !receiverUser)
        return res.status(404).json({ error: "Người gửi hoặc người nhận không tồn tại" });

      const msg = new MessageModel(sender, receiver, message);
      await msg.save();

      res.json({ success: true, message: "Gửi tin nhắn thành công!" });
    } catch (err) {
      console.error("❌ Send Error:", err.message);
      res.status(500).json({ error: "Lỗi máy chủ" });
    }
  }

  static async getMessages(req, res) {
    try {
      const { userA, userB } = req.params;
      const messages = await MessageModel.getMessagesBetween(userA, userB);
      res.json(messages);
    } catch (err) {
      console.error("❌ Get Messages Error:", err.message);
      res.status(500).json({ error: "Lỗi máy chủ" });
    }
  }

  static async getTopSender(req, res) {
    try {
      const top = await MessageModel.getTopSender();
      res.json(top || { message: "Chưa có dữ liệu" });
    } catch (err) {
      console.error("❌ Top Sender Error:", err.message);
      res.status(500).json({ error: "Lỗi máy chủ" });
    }
  }
}
