import { sql } from "../config/db.js";

export default class UserModel {
  constructor(username, passwordHash) {
    this.username = username;
    this.passwordHash = passwordHash;
  }

  async save() {
    const result = await sql.query(
      "INSERT INTO Users (username, password_hash) VALUES ($1, $2) RETURNING id",
      [this.username, this.passwordHash]
    );
    return result.rows[0];
  }

  static async findByUsername(username) {
    const result = await sql.query("SELECT * FROM Users WHERE username = $1", [username]);
    return result.rows[0];
  }
}
