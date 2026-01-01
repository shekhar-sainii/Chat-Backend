const Group = require("../models/Group");
const UserBlock = require("../models/UserBlock");

module.exports = (io, socket) => {

  // 🔹 join group room
  socket.on("join_group", async ({ groupId }) => {
    const group = await Group.findById(groupId);
    if (!group) return;

    // sirf members join kar sakte hain
    if (!group.members.includes(socket.userId)) return;

    socket.join(groupId);
  });

  // 🔹 leave group room
  socket.on("leave_group", ({ groupId }) => {
    socket.leave(groupId);
  });

  // 🔹 group typing
  socket.on("group_typing", async ({ groupId }) => {
    const group = await Group.findById(groupId);
    if (!group) return;

    if (!group.members.includes(socket.userId)) return;

    socket.to(groupId).emit("group_typing", {
      userId: socket.userId,
      groupId
    });
  });

  // 🔹 group stop typing
  socket.on("group_stop_typing", ({ groupId }) => {
    socket.to(groupId).emit("group_stop_typing", {
      userId: socket.userId,
      groupId
    });
  });

  // 🔹 new group message (after API save)
  socket.on("new_group_message", async ({ message }) => {
    const group = await Group.findById(message.groupId);
    if (!group) return;

    for (const memberId of group.members) {
      if (memberId.toString() === socket.userId) continue;

      // 🚫 block check (receiver ne sender ko block kiya?)
      const blocked = await UserBlock.findOne({
        blockerId: memberId,
        blockedId: socket.userId
      });

      if (!blocked) {
        io.to(memberId.toString()).emit("group_message_received", message);
      }
    }
  });

  // ✔✔ group seen
  socket.on("group_message_seen", async ({ groupId }) => {
    socket.to(groupId).emit("group_message_seen", {
      groupId,
      userId: socket.userId
    });
  });

   // =========================
  // 👤 ADD MEMBER
  // =========================
  socket.on("group_member_added", async ({ groupId, userId }) => {
    const group = await Group.findById(groupId);
    if (!group) return;

    // notify all group members
    socket.to(groupId).emit("group_member_added", {
      groupId,
      userId
    });

    // newly added member ko group room join karwao
    io.to(userId).emit("added_to_group", { groupId });
  });

  // =========================
  // 👤 REMOVE MEMBER
  // =========================
  socket.on("group_member_removed", async ({ groupId, userId }) => {
    const group = await Group.findById(groupId);
    if (!group) return;

    socket.to(groupId).emit("group_member_removed", {
      groupId,
      userId
    });

    // removed user ko group room se hatao
    io.in(userId).socketsLeave(groupId);
  });

  // =========================
  // ⭐ PROMOTE TO ADMIN
  // =========================
  socket.on("group_admin_promoted", ({ groupId, userId }) => {
    socket.to(groupId).emit("group_admin_promoted", {
      groupId,
      userId
    });
  });

  // =========================
  // ⬇️ DEMOTE ADMIN
  // =========================
  socket.on("group_admin_demoted", ({ groupId, userId }) => {
    socket.to(groupId).emit("group_admin_demoted", {
      groupId,
      userId
    });
  });

  // =========================
  // ✏️ GROUP INFO UPDATE
  // =========================
  socket.on("group_updated", ({ groupId, updates }) => {
    socket.to(groupId).emit("group_updated", {
      groupId,
      updates
    });
  });


};
