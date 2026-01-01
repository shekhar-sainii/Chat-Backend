const BaseRepository = require("./base.repository");
const User = require("../models/User");

class UserRepository extends BaseRepository {
  constructor() {
    super(User);
  }

  findByEmail(email) {
    return User.findOne({ email });
  }

  findByPhone(phone) {
    return User.findOne({ phone });
  }
}

module.exports = new UserRepository();
