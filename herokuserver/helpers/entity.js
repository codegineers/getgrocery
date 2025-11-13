import models from '../models/index';
import logger from './logger';
import redis from 'redis';
import cacher from 'sequelize-redis-cache';
const log = new logger();
const rc = redis.createClient(6379, '127.0.0.1');

class Entity {

  constructor(name) {
    log.info("Entity", "constructor");
    this.name = name;
    this.model = models[name];
    this.cacheObj = cacher(models.sequelize, rc).model(name).ttl(5);
  }

  async create(args) {
    try {
      log.debug("Entity", "create");
      let createRequest = await this.model.create(args);
      return createRequest.dataValues;
    }
    catch(err) {
      log.debug("Entity", "create|error" | err);
      return err
    }
  }

  async update(filters={}, fields) {
    try {
      log.debug("entity", "update", filters);
      let updateRequest = await this.model.update(fields,{
        where: filters
      });
      return updateRequest[0];
    }
    catch(err){
      log.debug("Entity", "update|error" | err);
      return err;
    }
  }

  async delete(filters={}){
    try{
      log.debug("entity", "delete", filters);
      let deleteRequest = await this.model.destroy({
        where: filters
      });
      return deleteRequest;
    }
    catch(err){
      log.debug("Entity", "delete|error" | err);
      return err;
    }
  }

  async getAll(filters = {}, include=[], order=[]) {
    try {
      log.debug("entity", "getAll", filters);
      let getAllRequest = await this.cacheObj.findAll({
        where: filters,
        order: order,
        include: include,
        // raw:true
      });
      // log.info(getAllRequest)
      return getAllRequest;
    }
    catch(err){
      log.debug("Entity", "getAll|error" | err);
      return err;
    }
  }

  async getOne(filters={}, order=[], include=[]) {
    try {
      log.debug("entity", "getOne", filters);
      let getOneRequest = await this.model.findOne({
        where: filters,
        order: order,
        include: include
      });
      return getOneRequest;
    }
    catch(err){
      log.debug("Entity", "getOne|error" | err);
      return err;
    }
  }

  async getById(id){
    try {
      log.debug("entity", "getById", id);
      let getRequest = await this.model.findById(id);

      return getRequest;
    }
    catch(err){
      log.debug("Entity", "getById|error" | err);
      return err;
    }
  }

}

export default Entity;
