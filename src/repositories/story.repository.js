const BaseRepository = require("./base.repository");
const Story = require("../models/Story");

class StoryRepository extends BaseRepository {
  constructor() {
    super(Story);
  }

  getActiveStories(userIds) {
    return Story.find({
      userId: { $in: userIds },
      expiresAt: { $gt: new Date() }
    }).sort({ createdAt: -1 });
  }
}

module.exports = new StoryRepository();
