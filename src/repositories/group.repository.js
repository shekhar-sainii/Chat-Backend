const BaseRepository = require("./base.repository");
const Group = require("../models/Group");

class GroupRepository extends BaseRepository {
  constructor() {
    super(Group);
  }

  findUserGroups(userId) {
    return Group.find({ members: userId });
  }
}

module.exports = new GroupRepository();
