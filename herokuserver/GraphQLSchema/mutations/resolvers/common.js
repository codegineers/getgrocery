import {fromGlobalId} from 'graphql-relay';

export default function(arg1, arg2, arg1Name, arg2Name) {
  let arg1Id = getFromGlobalToId(arg1);
  let arg2Id = getFromGlobalToId(arg2);
  let args = {[arg1Name]: arg1Id, [arg2Name]: arg2Id};
  return args;
}

function getFromGlobalToId(args) {
  return parseInt(fromGlobalId(args).id);
}
