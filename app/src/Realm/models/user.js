const UserSchema = {
  name: 'User',
  properties: {
    id: 'int',
    email: 'string',
    mobile: 'string',
    area: 'string',
    street: 'string',
    notificationId: 'string',
    shopSelected: 'bool',
    cartTotal: 'int',
    minOrder: 'int'
  }
}

export default UserSchema;
