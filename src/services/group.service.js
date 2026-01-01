const groupRepo = require("../repositories/group.repository");
const ApiError = require("../utils/ApiError");

const isAdmin = (group, userId) =>
  group.admins.some(id => id.toString() === userId);

exports.createGroup = async (creatorId, data) => {
  const members = [...new Set([...data.members, creatorId])];

  return groupRepo.create({
    name: data.name,
    description: data.description,
    avatar: data.avatar,
    admins: [creatorId],
    members,
    createdBy: creatorId
  });
};

exports.getMyGroups = async (userId) => {
  return groupRepo.findUserGroups(userId);
};

exports.getGroupById = async (groupId) => {
  const group = await groupRepo.findById(groupId);
  if (!group) throw new ApiError(404, "Group not found");
  return group;
};

exports.addMember = async (adminId, groupId, userId) => {
  const group = await groupRepo.findById(groupId);
  if (!group) throw new ApiError(404, "Group not found");
  if (!isAdmin(group, adminId)) throw new ApiError(403, "Admin only");

  if (!group.members.includes(userId)) {
    group.members.push(userId);
    await group.save();
  }
  return group;
};

exports.removeMember = async (adminId, groupId, userId) => {
  const group = await groupRepo.findById(groupId);
  if (!group) throw new ApiError(404, "Group not found");
  if (!isAdmin(group, adminId)) throw new ApiError(403, "Admin only");

  group.members = group.members.filter(id => id.toString() !== userId);
  group.admins = group.admins.filter(id => id.toString() !== userId);
  await group.save();
  return group;
};

exports.promoteAdmin = async (adminId, groupId, userId) => {
  const group = await groupRepo.findById(groupId);
  if (!group) throw new ApiError(404, "Group not found");
  if (!isAdmin(group, adminId)) throw new ApiError(403, "Admin only");

  if (!group.admins.includes(userId)) {
    group.admins.push(userId);
    await group.save();
  }
  return group;
};

exports.demoteAdmin = async (adminId, groupId, userId) => {
  const group = await groupRepo.findById(groupId);
  if (!group) throw new ApiError(404, "Group not found");
  if (!isAdmin(group, adminId)) throw new ApiError(403, "Admin only");

  group.admins = group.admins.filter(id => id.toString() !== userId);
  await group.save();
  return group;
};

exports.updateGroup = async (adminId, groupId, data) => {
  const group = await groupRepo.findById(groupId);
  if (!group) throw new ApiError(404, "Group not found");
  if (!isAdmin(group, adminId)) throw new ApiError(403, "Admin only");

  Object.assign(group, data);
  await group.save();
  return group;
};
