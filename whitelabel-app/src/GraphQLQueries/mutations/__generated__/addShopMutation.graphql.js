/**
 * @flow
 * @relayHash dbd8002409642ba7b9006c21301f5cbb
 */

/* eslint-disable */

'use strict';

/*::
import type {ConcreteBatch} from 'relay-runtime';
export type addShopMutationVariables = {|
  input?: ?{
    name?: ?string;
    mobile?: ?string;
    location?: ?string;
  };
|};

export type addShopMutationResponse = {|
  +addShop: ?{|
    +id: string;
    +name: ?string;
    +location: ?string;
    +mobile: ?string;
  |};
|};
*/


/*
mutation addShopMutation(
  $input: shopInput
) {
  addShop(input: $input) {
    id
    name
    location
    mobile
  }
}
*/

const batch /*: ConcreteBatch*/ = {
  "fragment": {
    "argumentDefinitions": [
      {
        "kind": "LocalArgument",
        "name": "input",
        "type": "shopInput",
        "defaultValue": null
      }
    ],
    "kind": "Fragment",
    "metadata": null,
    "name": "addShopMutation",
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "args": [
          {
            "kind": "Variable",
            "name": "input",
            "variableName": "input",
            "type": "shopInput"
          }
        ],
        "concreteType": "Shop",
        "name": "addShop",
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
            "name": "name",
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "args": null,
            "name": "location",
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "args": null,
            "name": "mobile",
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
  "name": "addShopMutation",
  "query": {
    "argumentDefinitions": [
      {
        "kind": "LocalArgument",
        "name": "input",
        "type": "shopInput",
        "defaultValue": null
      }
    ],
    "kind": "Root",
    "name": "addShopMutation",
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
            "type": "shopInput"
          }
        ],
        "concreteType": "Shop",
        "name": "addShop",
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
            "name": "name",
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "args": null,
            "name": "location",
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "args": null,
            "name": "mobile",
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ]
  },
  "text": "mutation addShopMutation(\n  $input: shopInput\n) {\n  addShop(input: $input) {\n    id\n    name\n    location\n    mobile\n  }\n}\n"
};

module.exports = batch;
