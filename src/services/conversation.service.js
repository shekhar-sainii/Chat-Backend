const conversationRepository = require("../repositories/conversation.repository");
const ApiError = require("../utils/ApiError");

exports.createPrivateConversation = async (currentUserId, otherUserId) => {
  if (currentUserId === otherUserId) {
    throw new ApiError(400, "Cannot chat with yourself");
  }

  // check existing conversation
  const existing = await conversationRepository.findPrivateConversation(
    currentUserId,
    otherUserId
  );

  if (existing) return existing;

  return conversationRepository.create({
    type: "private",
    participants: [currentUserId, otherUserId]
  });
};

exports.getMyConversations = async (userId) => {
  return conversationRepository.findUserConversations(userId);
};

exports.clearChat = async (userId, conversationId) => {
  const conversation = await conversationRepository.findById(conversationId);
  if (!conversation) throw new ApiError(404, "Conversation not found");

  const alreadyCleared = conversation.clearedBy.find(
    c => c.userId.toString() === userId
  );

  if (alreadyCleared) {
    alreadyCleared.clearedAt = new Date();
  } else {
    conversation.clearedBy.push({
      userId,
      clearedAt: new Date()
    });
  }

  await conversation.save();
  return true;
};

exports.muteConversation = async (userId, conversationId, durationInHours) => {
  const convo = await conversationRepo.findById(conversationId);
  if (!convo) throw new ApiError(404, "Conversation not found");

  const mutedUntil = durationInHours
    ? new Date(Date.now() + durationInHours * 60 * 60 * 1000)
    : null;

  const existing = convo.mutedBy.find(
    m => m.userId.toString() === userId
  );

  if (existing) {
    existing.mutedUntil = mutedUntil;
  } else {
    convo.mutedBy.push({ userId, mutedUntil });
  }

  await convo.save();
};

exports.unmuteConversation = async (userId, conversationId) => {
  const convo = await conversationRepo.findById(conversationId);

  convo.mutedBy = convo.mutedBy.filter(
    m => m.userId.toString() !== userId
  );

  await convo.save();
};

