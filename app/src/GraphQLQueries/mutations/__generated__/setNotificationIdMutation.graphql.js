/**
 * @flow
 * @relayHash d9ee164556ec5705e81bed1eb1a78a07
 */

/* eslint-disable */

'use strict';

/*::
import type {ConcreteBatch} from 'relay-runtime';
export type setNotificationIdMutationVariables = {|
  input?: ?{
    UserId?: ?string;
    email?: ?string;
    password?: ?string;
    mobile?: ?string;
    notificationId?: ?string;
  };
|};
export type setNotificationIdMutationResponse = {|
  +setNotificationId: ?string;
|};
*/


/*
mutation setNotificationIdMutation(
  $input: userInput
) {
  setNotificationId(input: $input)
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
    "name": "setNotificationIdMutation",
    "selections": [
      {
        "kind": "ScalarField",
        "alias": null,
        "args": [
          {
            "kind": "Variable",
            "name": "input",
            "variableName": "input",
            "type": "userInput"
          }
        ],
        "name": "setNotificationId",
        "storageKey": null
      }
    ],
    "type": "Mutation"
  },
  "id": null,
  "kind": "Batch",
  "metadata": {},
  "name": "setNotificationIdMutation",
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
    "name": "setNotificationIdMutation",
    "operation": "mutation",
    "selections": [
      {
        "kind": "ScalarField",
        "alias": null,
        "args": [
          {
            "kind": "Variable",
            "name": "input",
            "variableName": "input",
            "type": "userInput"
          }
        ],
        "name": "setNotificationId",
        "storageKey": null
      }
    ]
  },
  "text": "mutation setNotificationIdMutation(\n  $input: userInput\n) {\n  setNotificationId(input: $input)\n}\n"
};

module.exports = batch;
