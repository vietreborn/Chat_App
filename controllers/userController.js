import UserModel from "../models/UserModel.js";
import { hashPassword, comparePassword } from "../utils/bcryptHelper.js";

export default class UserController {
  static async register(req, res) {
    try {
      const { username, password } = req.body;
      if (!username || !password)
        return res.status(400).json({ error: "Thiếu username hoặc password" });

      const existing = await UserModel.findByUsername(username);
      if (existing)
        return res.status(409).json({ error: "Tên người dùng đã tồn tại" });

      const passwordHash = await hashPassword(password);
      const user = new UserModel(username, passwordHash);
      const savedUser = await user.save();

      res.json({ success: true, userId: savedUser.id });
    } catch (err) {
      console.error("❌ Register Error:", err.message);
      res.status(500).json({ error: "Lỗi máy chủ" });
    }
  }

  static async login(req, res) {
    try {
      const { username, password } = req.body;
      const user = await UserModel.findByUsername(username);
      if (!user)
        return res.status(404).json({ error: "User không tồn tại" });

      const valid = await comparePassword(password, user.password_hash);
      if (!valid)
        return res.status(401).json({ error: "Sai mật khẩu" });

      res.json({ success: true, message: "Đăng nhập thành công", userId: user.id });
    } catch (err) {
      console.error("❌ Login Error:", err.message);
      res.status(500).json({ error: "Lỗi máy chủ" });
    }
  }
}
