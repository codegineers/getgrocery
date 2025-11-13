/**
 * @flow
 * @relayHash eeced4c88e0b670bd9113b6f4e8a7b7b
 */

/* eslint-disable */

'use strict';

/*::
import type {ConcreteBatch} from 'relay-runtime';
export type deleteCartItemMutationVariables = {|
  input?: ?{
    item?: ?{
      name?: ?string;
      quantity?: ?number;
      price?: ?number;
    };
    OrderItemId?: ?string;
    ShopId?: ?string;
    id?: ?string;
    UserId?: ?string;
  };
|};
export type deleteCartItemMutationResponse = {|
  +deleteCartItem: ?{|
    +deletedId: ?string;
  |};
|};
*/


/*
mutation deleteCartItemMutation(
  $input: cartInput
) {
  deleteCartItem(input: $input) {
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
        "type": "cartInput",
        "defaultValue": null
      }
    ],
    "kind": "Fragment",
    "metadata": null,
    "name": "deleteCartItemMutation",
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "args": [
          {
            "kind": "Variable",
            "name": "input",
            "variableName": "input",
            "type": "cartInput"
          }
        ],
        "concreteType": "Cart",
        "name": "deleteCartItem",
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
  "name": "deleteCartItemMutation",
  "query": {
    "argumentDefinitions": [
      {
        "kind": "LocalArgument",
        "name": "input",
        "type": "cartInput",
        "defaultValue": null
      }
    ],
    "kind": "Root",
    "name": "deleteCartItemMutation",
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
            "type": "cartInput"
          }
        ],
        "concreteType": "Cart",
        "name": "deleteCartItem",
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
  "text": "mutation deleteCartItemMutation(\n  $input: cartInput\n) {\n  deleteCartItem(input: $input) {\n    deletedId\n  }\n}\n"
};

module.exports = batch;
