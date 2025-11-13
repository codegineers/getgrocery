/**
 * @flow
 * @relayHash c76966d2f1fe71ff8c8482041fa5fa96
 */

/* eslint-disable */

'use strict';

/*::
import type {ConcreteBatch} from 'relay-runtime';
export type createUserMutationVariables = {|
  input?: ?{
    UserId?: ?string;
    email?: ?string;
    password?: ?string;
    mobile?: ?string;
    notificationId?: ?string;
  };
|};
export type createUserMutationResponse = {|
  +createUser: ?{|
    +id: string;
    +email: ?string;
    +mobile: ?string;
    +password: ?string;
  |};
|};
*/


/*
mutation createUserMutation(
  $input: userInput
) {
  createUser(input: $input) {
    id
    email
    mobile
    password
  }
}
*/

const batch /*: ConcreteBatch*/ = {
  "fragment": {
    "argumentDefinitions": [
      {
        "kind": "LocalArgument",
        "name": "input",
        "type": "userInput",
        "defaultValue": null
      }
    ],
    "kind": "Fragment",
    "metadata": null,
    "name": "createUserMutation",
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "args": [
          {
            "kind": "Variable",
            "name": "input",
            "variableName": "input",
            "type": "userInput"
          }
        ],
        "concreteType": "User",
        "name": "createUser",
        "plural": false,
        "selections": [
          {
            "kind": "ScalarField",
            "alias": null,
            "args": null,
            "name": "id",
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "args": null,
            "name": "email",
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "args": null,
            "name": "mobile",
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "args": null,
            "name": "password",
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ],
    "type": "Mutation"
  },
  "id": null,
  "kind": "Batch",
  "metadata": {},
  "name": "createUserMutation",
  "query": {
    "argumentDefinitions": [
      {
        "kind": "LocalArgument",
        "name": "input",
        "type": "userInput",
        "defaultValue": null
      }
    ],
    "kind": "Root",
    "name": "createUserMutation",
    "operation": "mutation",
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "args": [
          {
            "kind": "Variable",
            "name": "input",
            "variableName": "input",
            "type": "userInput"
          }
        ],
        "concreteType": "User",
        "name": "createUser",
        "plural": false,
        "selections": [
          {
            "kind": "ScalarField",
            "alias": null,
            "args": null,
            "name": "id",
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "args": null,
            "name": "email",
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "args": null,
            "name": "mobile",
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "args": null,
            "name": "password",
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ]
  },
  "text": "mutation createUserMutation(\n  $input: userInput\n) {\n  createUser(input: $input) {\n    id\n    email\n    mobile\n    password\n  }\n}\n"
};

module.exports = batch;
