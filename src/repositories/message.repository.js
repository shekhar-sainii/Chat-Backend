const BaseRepository = require("./base.repository");
const Message = require("../models/Message");

class MessageRepository extends BaseRepository {
  constructor() {
    super(Message);
  }

  getConversationMessages(conversationId, userId) {
    return Message.find({
      conversationId,
      deletedForEveryone: false,
      deletedFor: { $ne: userId }
    }).sort({ createdAt: 1 });
  }

   // 🔹 PAGINATION
  getPaginatedMessages(conversationId, userId, limit, before) {
    const query = {
      conversationId,
      deletedForEveryone: false,
      deletedFor: { $ne: userId }
    };

    if (before) {
      query.createdAt = { $lt: before };
    }

    return Message.find(query)
      .sort({ createdAt: -1 }) // newest first
      .limit(limit);
  }

  // 🔹 SEARCH
  searchMessages(conversationId, userId, keyword) {
    return Message.find({
      conversationId,
      deletedForEveryone: false,
      deletedFor: { $ne: userId },
      text: { $regex: keyword, $options: "i" }
    }).sort({ createdAt: -1 });
  }
  
}

module.exports = new MessageRepository();
