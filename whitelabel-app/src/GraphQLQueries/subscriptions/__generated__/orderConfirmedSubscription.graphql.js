/**
 * @flow
 * @relayHash c5b3e469b6182eadf1ba704c22eb4bf7
 */

/* eslint-disable */

'use strict';

/*::
import type {ConcreteBatch} from 'relay-runtime';
export type orderConfirmedSubscriptionVariables = {|
  ShopId?: ?string;
|};

export type orderConfirmedSubscriptionResponse = {|
  +orderConfirmed: ?{|
    +node: ?{|
      +id: ?string;
      +status: ?string;
      +orderedAt: ?string;
      +user: ?{|
        +id: ?string;
        +mobile: ?string;
        +deliveryAddress: ?string;
      |};
    |};
  |};
|};
*/


/*
subscription orderConfirmedSubscription(
  $ShopId: ID
) {
  orderConfirmed(ShopId: $ShopId) {
    node {
      id
      status
      orderedAt
      user {
        id
        mobile
        deliveryAddress
      }
    }
  }
}
*/

const batch /*: ConcreteBatch*/ = {
  "fragment": {
    "argumentDefinitions": [
      {
        "kind": "LocalArgument",
        "name": "ShopId",
        "type": "ID",
        "defaultValue": null
      }
    ],
    "kind": "Fragment",
    "metadata": null,
    "name": "orderConfirmedSubscription",
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "args": [
          {
            "kind": "Variable",
            "name": "ShopId",
            "variableName": "ShopId",
            "type": "ID"
          }
        ],
        "concreteType": "orderEdge",
        "name": "orderConfirmed",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "args": null,
            "concreteType": "orderNode",
            "name": "node",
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
                "name": "status",
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "args": null,
                "name": "orderedAt",
                "storageKey": null
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "args": null,
                "concreteType": "User",
                "name": "user",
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
                    "name": "mobile",
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "args": null,
                    "name": "deliveryAddress",
                    "storageKey": null
                  }
                ],
                "storageKey": null
              }
            ],
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ],
    "type": "Subscription"
  },
  "id": null,
  "kind": "Batch",
  "metadata": {},
  "name": "orderConfirmedSubscription",
  "query": {
    "argumentDefinitions": [
      {
        "kind": "LocalArgument",
        "name": "ShopId",
        "type": "ID",
        "defaultValue": null
      }
    ],
    "kind": "Root",
    "name": "orderConfirmedSubscription",
    "operation": "subscription",
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "args": [
          {
            "kind": "Variable",
            "name": "ShopId",
            "variableName": "ShopId",
            "type": "ID"
          }
        ],
        "concreteType": "orderEdge",
        "name": "orderConfirmed",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "args": null,
            "concreteType": "orderNode",
            "name": "node",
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
                "name": "status",
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "args": null,
                "name": "orderedAt",
                "storageKey": null
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "args": null,
                "concreteType": "User",
                "name": "user",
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
                    "name": "mobile",
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "args": null,
                    "name": "deliveryAddress",
                    "storageKey": null
                  }
                ],
                "storageKey": null
              }
            ],
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ]
  },
  "text": "subscription orderConfirmedSubscription(\n  $ShopId: ID\n) {\n  orderConfirmed(ShopId: $ShopId) {\n    node {\n      id\n      status\n      orderedAt\n      user {\n        id\n        mobile\n        deliveryAddress\n      }\n    }\n  }\n}\n"
};

module.exports = batch;
