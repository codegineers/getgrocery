import {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLInt,
  GraphQLString,
  GraphQLBoolean,
  GraphQLList
} from 'graphql';

import userInput from './inputs/userInput';
import UserType from '../types/user';

import UserAuth from './resolvers/userAuthentication';
const userAuth = new UserAuth();

export const createUser = {
  name: 'createUser',
  type: UserType,
  args: {
    input: {type: userInput}
  },
  resolve(parent, args, req) {
    const input = args.input;
    return userAuth.createUser(input, req);
  }
}

export const createDemoUser = {
  name: 'createDemoUser',
  type: UserType,
  args: {
    input: {type: userInput}
  },
  async resolve(parent, args, req) {
    return await userAuth.createDemoUser();
  }
}

export const userLogin = {
  name: 'userLogin',
  type: UserType,
  args: {
    input: {type: userInput}
  },
  resolve(parent, args, req) {
    const input = args.input;
    return userAuth.login(input, req);
  }
}

export const setNotificationId = {
  name: 'notificationId',
  type: GraphQLString,
  args: {
    input: {type: userInput}
  },
  async resolve(parent, args) {
    await userAuth.setNotificationId(args.input);
    return "Done";
  }
}

export const userLogout = {
  name: "userLogout",
  type: UserType,
  resolve(parentValue, args, req) {
    const { user  } = req;
    req.logout()
    return user
  }
}
