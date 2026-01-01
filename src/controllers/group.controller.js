const groupService = require("../services/group.service");
const ApiResponse = require("../utils/ApiResponse");
const catchAsync = require("../utils/catchAsync");

exports.createGroup = catchAsync(async (req, res) => {
  const group = await groupService.createGroup(req.user.id, req.body);
  res.status(201).json(new ApiResponse(group, "Group created"));
});

exports.getMyGroups = catchAsync(async (req, res) => {
  const groups = await groupService.getMyGroups(req.user.id);
  res.json(new ApiResponse(groups));
});

exports.getGroupById = catchAsync(async (req, res) => {
  const group = await groupService.getGroupById(req.params.groupId);
  res.json(new ApiResponse(group));
});

exports.addMember = catchAsync(async (req, res) => {
  const group = await groupService.addMember(
    req.user.id,
    req.body.groupId,
    req.body.userId
  );
  res.json(new ApiResponse(group, "Member added"));
});

exports.removeMember = catchAsync(async (req, res) => {
  const group = await groupService.removeMember(
    req.user.id,
    req.body.groupId,
    req.body.userId
  );
  res.json(new ApiResponse(group, "Member removed"));
});

exports.promoteAdmin = catchAsync(async (req, res) => {
  const group = await groupService.promoteAdmin(
    req.user.id,
    req.body.groupId,
    req.body.userId
  );
  res.json(new ApiResponse(group, "Admin promoted"));
});

exports.demoteAdmin = catchAsync(async (req, res) => {
  const group = await groupService.demoteAdmin(
    req.user.id,
    req.body.groupId,
    req.body.userId
  );
  res.json(new ApiResponse(group, "Admin demoted"));
});

exports.updateGroup = catchAsync(async (req, res) => {
  const group = await groupService.updateGroup(
    req.user.id,
    req.body.groupId,
    req.body
  );
  res.json(new ApiResponse(group, "Group updated"));
});
