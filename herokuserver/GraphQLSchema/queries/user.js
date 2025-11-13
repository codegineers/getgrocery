import {
  GraphQLString,
  GraphQLBoolean
} from 'graphql';

import UserType from '../types/user';

import User from '../../helpers/user';
const userHelper = new User();
import logger from '../../helpers/logger'
const log = new logger();

export default {
  name: "userlogin",
  type: UserType,
  args: {
    email: {type: GraphQLString}
  },
  async resolve(parentValue, args, req) {
    log.info("user","resolve", args);

    const user = await userHelper.getOne({email:args.email});
    await req.logIn(user.dataValues, (err) => {
      return user
    });
    log.info("user","resolve", req.user);
    return req.user;
  }
}
