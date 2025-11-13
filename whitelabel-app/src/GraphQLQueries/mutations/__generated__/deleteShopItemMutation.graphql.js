/**
 * @flow
 * @relayHash ed5079b87abe5cd549263997de15cfca
 */

/* eslint-disable */

'use strict';

/*::
import type {ConcreteBatch} from 'relay-runtime';
export type deleteShopItemMutationVariables = {|
  input?: ?{
    item?: ?{
      id?: ?string;
      name?: ?string;
      price?: ?number;
    };
    ShopId?: ?string;
    SubCategoryId?: ?string;
  };
|};

export type deleteShopItemMutationResponse = {|
  +deleteShopItem: ?{|
    +deletedId: ?string;
  |};
|};
*/


/*
mutation deleteShopItemMutation(
  $input: itemInput
) {
  deleteShopItem(input: $input) {
    deletedId
  }
}
*/

const batch /*: ConcreteBatch*/ = {
  "fragment": {
    "argumentDefinitions": [
      {
        "kind": "LocalArgument",
        "name": "input",
        "type": "itemInput",
        "defaultValue": null
      }
    ],
    "kind": "Fragment",
    "metadata": null,
    "name": "deleteShopItemMutation",
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "args": [
          {
            "kind": "Variable",
            "name": "input",
            "variableName": "input",
            "type": "itemInput"
          }
        ],
        "concreteType": "Item",
        "name": "deleteShopItem",
        "plural": false,
        "selections": [
          {
            "kind": "ScalarField",
            "alias": null,
            "args": null,
            "name": "deletedId",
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
  "name": "deleteShopItemMutation",
  "query": {
    "argumentDefinitions": [
      {
        "kind": "LocalArgument",
        "name": "input",
        "type": "itemInput",
        "defaultValue": null
      }
    ],
    "kind": "Root",
    "name": "deleteShopItemMutation",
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
            "type": "itemInput"
          }
        ],
        "concreteType": "Item",
        "name": "deleteShopItem",
        "plural": false,
        "selections": [
          {
            "kind": "ScalarField",
            "alias": null,
            "args": null,
            "name": "deletedId",
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ]
  },
  "text": "mutation deleteShopItemMutation(\n  $input: itemInput\n) {\n  deleteShopItem(input: $input) {\n    deletedId\n  }\n}\n"
};

module.exports = batch;
