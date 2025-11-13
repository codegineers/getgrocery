import {fromGlobalId} from 'graphql-relay';

export default function(args) {
  return parseInt(fromGlobalId(args).id);
}
