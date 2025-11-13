import models from '../models/index';

class Entity {

  constructor(name) {
    this.name = name;
    this.model = models[name];
  }

  async create(args) {
    try {
      let createRequest = await this.model.create(args);
      return createRequest.dataValues;
    }
    catch(err) {
      return err
    }
  }

  async update(filters={}, fields) {
    try {
      let updateRequest = await this.model.update(fields,{
        where: filters
      });
      return updateRequest[0];
    }
    catch(err){
      return err;
    }
  }

  async delete(filters={}){
    try{
      let deleteRequest = await this.model.destroy({
        where: filters
      });
      return deleteRequest;
    }
    catch(err){
      return err;
    }
  }

  async getAll(filters = {}, include=[], order=[]) {
    try {
      let getAllRequest = await this.model.findAll({
        where: filters,
        order: order,
        include: include,
        // raw:true
      });
      return getAllRequest;
    }
    catch(err){
      return err;
    }
  }

  async getOne(filters={}, order=[], include=[]) {
    try {
      let getOneRequest = await this.model.findOne({
        where: filters,
        order: order,
        include: include
      });
      return getOneRequest;
    }
    catch(err){
      return err;
    }
  }

  async getById(id){
    try {
      let getRequest = await this.model.findById(id);

      return getRequest;
    }
    catch(err){
      return err;
    }
  }

}

export default Entity;
