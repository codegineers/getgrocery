/**
 * @flow
 * @relayHash 5fc9f05fa9f4d7792a2c5b03078028ff
 */

/* eslint-disable */

'use strict';

/*::
import type {ConcreteBatch} from 'relay-runtime';
export type getSearchItemsQueryResponse = {|
  +viewer: ?{|
    +id: string;
  |};
|};
*/


/*
query getSearchItemsQuery(
  $ShopId: ID
  $searchQuery: String
) {
  viewer {
    id
    ...searchItemsBox_viewer
  }
}

fragment searchItemsBox_viewer on viewer {
  searchItems(ShopId: $ShopId, searchQuery: $searchQuery) {
    edges {
      node {
        id
        name
        price
        imageUrl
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
      },
      {
        "kind": "LocalArgument",
        "name": "searchQuery",
        "type": "String",
        "defaultValue": null
      }
    ],
    "kind": "Fragment",
    "metadata": null,
    "name": "getSearchItemsQuery",
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "args": null,
        "concreteType": "viewer",
        "name": "viewer",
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
            "kind": "FragmentSpread",
            "name": "searchItemsBox_viewer",
            "args": null
          }
        ],
        "storageKey": null
      }
    ],
    "type": "Root"
  },
  "id": null,
  "kind": "Batch",
  "metadata": {},
  "name": "getSearchItemsQuery",
  "query": {
    "argumentDefinitions": [
      {
        "kind": "LocalArgument",
        "name": "ShopId",
        "type": "ID",
        "defaultValue": null
      },
      {
        "kind": "LocalArgument",
        "name": "searchQuery",
        "type": "String",
        "defaultValue": null
      }
    ],
    "kind": "Root",
    "name": "getSearchItemsQuery",
    "operation": "query",
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "args": null,
        "concreteType": "viewer",
        "name": "viewer",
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
            "kind": "LinkedField",
            "alias": null,
            "args": [
              {
                "kind": "Variable",
                "name": "ShopId",
                "variableName": "ShopId",
                "type": "ID"
              },
              {
                "kind": "Variable",
                "name": "searchQuery",
                "variableName": "searchQuery",
                "type": "String"
              }
            ],
            "concreteType": "Item",
            "name": "searchItems",
            "plural": false,
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "args": null,
                "concreteType": "itemEdge",
                "name": "edges",
                "plural": true,
                "selections": [
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "args": null,
                    "concreteType": "itemNode",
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
                        "name": "name",
                        "storageKey": null
                      },
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "args": null,
                        "name": "price",
                        "storageKey": null
                      },
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "args": null,
                        "name": "imageUrl",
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
        "storageKey": null
      }
    ]
  },
  "text": "query getSearchItemsQuery(\n  $ShopId: ID\n  $searchQuery: String\n) {\n  viewer {\n    id\n    ...searchItemsBox_viewer\n  }\n}\n\nfragment searchItemsBox_viewer on viewer {\n  searchItems(ShopId: $ShopId, searchQuery: $searchQuery) {\n    edges {\n      node {\n        id\n        name\n        price\n        imageUrl\n      }\n    }\n  }\n}\n"
};

module.exports = batch;
