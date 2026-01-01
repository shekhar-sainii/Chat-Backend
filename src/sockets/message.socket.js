const Message = require("../models/Message");
const Conversation = require("../models/Conversation");

module.exports = (io, socket) => {

    // ✍️ typing start
    //   socket.on("typing", ({ conversationId }) => {
    //     socket.to(conversationId).emit("typing", {
    //       userId: socket.userId
    //     });
    //   });

    // ✍️ typing
    socket.on("typing", async ({ conversationId }) => {
        const convo = await Conversation.findById(conversationId);
        if (!convo) return;

        const receiverId = convo.participants.find(
            id => id.toString() !== socket.userId
        );

        const blocked = await UserBlock.findOne({
            blockerId: receiverId,
            blockedId: socket.userId
        });

        if (blocked) return; // 🚫 stop typing event

        socket.to(conversationId).emit("typing", {
            userId: socket.userId
        });
    });
    

    // ✍️ typing stop
    // socket.on("stop_typing", ({ conversationId }) => {
    //     socket.to(conversationId).emit("stop_typing", {
    //         userId: socket.userId
    //     });
    // });

    // 📩 new message broadcast (after API save)
    // socket.on("new_message", async ({ message }) => {
    //     const conversation = await Conversation.findById(message.conversationId);

    //     if (!conversation) return;

    //     conversation.participants.forEach(userId => {
    //         if (userId.toString() !== socket.userId) {
    //             io.to(userId.toString()).emit("message_received", message);
    //         }
    //     });
    // });

    // 📩 realtime message emit (after API save)
    socket.on("new_message", async ({ message }) => {
        const convo = await Conversation.findById(message.conversationId);
        if (!convo) return;

        convo.participants.forEach(async (userId) => {
            if (userId.toString() === socket.userId) return;

            const blocked = await UserBlock.findOne({
                blockerId: userId,
                blockedId: socket.userId
            });

            if (!blocked) {
                io.to(userId.toString()).emit("message_received", message);
            }
        });
    });

    // ✔ delivered
    // socket.on("message_delivered", async ({ messageId }) => {
    //     await Message.findByIdAndUpdate(messageId, {
    //         deliveredAt: new Date()
    //     });
    // });

    // ✔✔ seen
    socket.on("message_seen", async ({ conversationId }) => {
        await Message.updateMany(
            {
                conversationId,
                senderId: { $ne: socket.userId }
            },
            {
                $addToSet: { seenBy: socket.userId }
            }
        );

        socket.to(conversationId).emit("message_seen_update", {
            conversationId,
            userId: socket.userId
        });
    });

    socket.on("block_user", async ({ blockedUserId }) => {
        await UserBlock.create({
            blockerId: socket.userId,
            blockedId: blockedUserId
        });

        io.to(blockedUserId).emit("blocked_by_user", {
            userId: socket.userId
        });
    });

    socket.on("unblock_user", async ({ blockedUserId }) => {
        await UserBlock.deleteOne({
            blockerId: socket.userId,
            blockedId: blockedUserId
        });
    });

};
