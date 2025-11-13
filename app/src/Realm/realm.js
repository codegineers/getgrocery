import UserSchema from './models/user';
const Realm = require('realm');
const realm = new Realm({schema: [UserSchema], schemaVersion:1});
export default realm;
