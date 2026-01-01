const BaseRepository = require("./base.repository");
const Conversation = require("../models/Conversation");

class ConversationRepository extends BaseRepository {
  constructor() {
    super(Conversation);
  }

  findPrivateConversation(user1, user2) {
    return Conversation.findOne({
      type: "private",
      participants: { $all: [user1, user2] }
    });
  }

  findUserConversations(userId) {
    return Conversation.find({
      participants: userId
    })
      .populate("lastMessage")
      .sort({ lastMessageAt: -1 });
  }
}

module.exports = new ConversationRepository();
