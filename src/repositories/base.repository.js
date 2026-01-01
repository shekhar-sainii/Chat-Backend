class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  create(data) {
    return this.model.create(data);
  }

  findOne(filter) {
    return this.model.findOne(filter);
  }

  findById(id) {
    return this.model.findById(id);
  }

  find(filter = {}) {
    return this.model.find(filter);
  }

  updateById(id, data) {
    return this.model.findByIdAndUpdate(id, data, { new: true });
  }

  deleteById(id) {
    return this.model.findByIdAndDelete(id);
  }
}

module.exports = BaseRepository;
