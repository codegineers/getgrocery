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

export const userLogout = {
  name: "userLogout",
  type: UserType,
  resolve(parentValue, args, req) {
    const { user  } = req;
    req.logout()
    return user
  }
}
