const messageRepo = require("../repositories/message.repository");
const conversationRepo = require("../repositories/conversation.repository");
const ApiError = require("../utils/ApiError");

exports.sendMessage = async (userId, data) => {
    const conversation = await conversationRepo.findById(data.conversationId);
    if (!conversation) throw new ApiError(404, "Conversation not found");

    if (!conversation.participants.includes(userId)) {
        throw new ApiError(403, "Not a participant");
    }

    const receiverId = conversation.participants.find(
        id => id.toString() !== userId
    );

    // 🚫 BLOCK CHECK
    const blocked = await userBlockRepo.isBlocked(userId, receiverId);
    if (blocked) {
        throw new ApiError(403, "You are blocked by this user");
    }

    const message = await messageRepo.create({
        ...data,
        senderId: userId
    });

    conversation.lastMessage = message._id;
    conversation.lastMessageAt = new Date();
    await conversation.save();

    return message;
};

exports.getMessages = async (conversationId, userId) => {
    return messageRepo.getConversationMessages(conversationId, userId);
};

exports.editMessage = async (userId, messageId, text) => {
    const message = await messageRepo.findById(messageId);
    if (!message) throw new ApiError(404, "Message not found");

    if (message.senderId.toString() !== userId)
        throw new ApiError(403, "Not allowed");

    const diff = Date.now() - message.createdAt.getTime();
    if (diff > 15 * 60 * 1000)
        throw new ApiError(400, "Edit time expired");

    message.text = text;
    message.isEdited = true;
    message.editedAt = new Date();
    await message.save();

    return message;
};

exports.deleteMessage = async (userId, messageId, deleteType) => {
    const message = await messageRepo.findById(messageId);
    if (!message) throw new ApiError(404, "Message not found");

    if (deleteType === "me") {
        if (!message.deletedFor.includes(userId)) {
            message.deletedFor.push(userId);
        }
    }

    if (deleteType === "everyone") {
        if (message.senderId.toString() !== userId)
            throw new ApiError(403, "Only sender can delete for everyone");

        message.deletedForEveryone = true;
    }

    await message.save();
    return true;
};

exports.getPaginatedMessages = async (
  userId,
  conversationId,
  limit,
  before
) => {
  return messageRepo.getPaginatedMessages(
    conversationId,
    userId,
    limit,
    before
  );
};

exports.searchMessages = async (
  userId,
  conversationId,
  keyword
) => {
  return messageRepo.searchMessages(
    conversationId,
    userId,
    keyword
  );
};
