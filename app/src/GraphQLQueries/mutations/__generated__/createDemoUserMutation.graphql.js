/**
 * @flow
 * @relayHash fcc12d9cb2962d60bb25ff49dc2b12ce
 */

/* eslint-disable */

'use strict';

/*::
import type {ConcreteBatch} from 'relay-runtime';
export type createDemoUserMutationVariables = {|
  input?: ?{
    UserId?: ?string;
    email?: ?string;
    password?: ?string;
    mobile?: ?string;
    notificationId?: ?string;
  };
|};
export type createDemoUserMutationResponse = {|
  +createDemoUser: ?{|
    +id: string;
    +email: ?string;
    +mobile: ?string;
    +notificationId: ?string;
  |};
|};
*/


/*
mutation createDemoUserMutation(
  $input: userInput
) {
  createDemoUser(input: $input) {
    id
    email
    mobile
    notificationId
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
    "name": "createDemoUserMutation",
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
        "name": "createDemoUser",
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
            "name": "notificationId",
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
  "name": "createDemoUserMutation",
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
    "name": "createDemoUserMutation",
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
        "name": "createDemoUser",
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
            "name": "notificationId",
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ]
  },
  "text": "mutation createDemoUserMutation(\n  $input: userInput\n) {\n  createDemoUser(input: $input) {\n    id\n    email\n    mobile\n    notificationId\n  }\n}\n"
};

module.exports = batch;
