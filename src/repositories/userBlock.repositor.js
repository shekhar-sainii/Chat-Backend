const UserBlock = require("../models/UserBlock");

class UserBlockRepository {

  isBlocked(senderId, receiverId) {
    return UserBlock.findOne({
      blockerId: receiverId,
      blockedId: senderId
    });
  }

}

module.exports = new UserBlockRepository();
