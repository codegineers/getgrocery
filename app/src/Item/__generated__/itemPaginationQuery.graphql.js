/**
 * @flow
 * @relayHash e55be0450d533ee129dd9843f9b9815a
 */

/* eslint-disable */

'use strict';

/*::
import type {ConcreteBatch} from 'relay-runtime';
export type itemPaginationQueryResponse = {|
  +viewer: ?{| |};
|};
*/


/*
query itemPaginationQuery(
  $first: Int
  $after: Int
  $ShopId: ID
  $SubCategoryId: ID
) {
  viewer {
    ...item_viewer
    id
  }
}

fragment item_viewer on viewer {
  id
  shopItems(first: $first, after: $after, ShopId: $ShopId, SubCategoryId: $SubCategoryId) {
    edges {
      node {
        __typename
        id
        name
        price
        imageUrl
      }
      cursor
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
*/

const batch /*: ConcreteBatch*/ = {
  "fragment": {
    "argumentDefinitions": [
      {
        "kind": "LocalArgument",
        "name": "first",
        "type": "Int",
        "defaultValue": null
      },
      {
        "kind": "LocalArgument",
        "name": "after",
        "type": "Int",
        "defaultValue": null
      },
      {
        "kind": "LocalArgument",
        "name": "ShopId",
        "type": "ID",
        "defaultValue": null
      },
      {
        "kind": "LocalArgument",
        "name": "SubCategoryId",
        "type": "ID",
        "defaultValue": null
      }
    ],
    "kind": "Fragment",
    "metadata": null,
    "name": "itemPaginationQuery",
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
            "kind": "FragmentSpread",
            "name": "item_viewer",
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
  "name": "itemPaginationQuery",
  "query": {
    "argumentDefinitions": [
      {
        "kind": "LocalArgument",
        "name": "first",
        "type": "Int",
        "defaultValue": null
      },
      {
        "kind": "LocalArgument",
        "name": "after",
        "type": "Int",
        "defaultValue": null
      },
      {
        "kind": "LocalArgument",
        "name": "ShopId",
        "type": "ID",
        "defaultValue": null
      },
      {
        "kind": "LocalArgument",
        "name": "SubCategoryId",
        "type": "ID",
        "defaultValue": null
      }
    ],
    "kind": "Root",
    "name": "itemPaginationQuery",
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
                "name": "SubCategoryId",
                "variableName": "SubCategoryId",
                "type": "ID"
              },
              {
                "kind": "Variable",
                "name": "after",
                "variableName": "after",
                "type": "Int"
              },
              {
                "kind": "Variable",
                "name": "first",
                "variableName": "first",
                "type": "Int"
              }
            ],
            "concreteType": "Item",
            "name": "shopItems",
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
                        "name": "__typename",
                        "storageKey": null
                      },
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
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "args": null,
                    "name": "cursor",
                    "storageKey": null
                  }
                ],
                "storageKey": null
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "args": null,
                "concreteType": "PageInfo",
                "name": "pageInfo",
                "plural": false,
                "selections": [
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "args": null,
                    "name": "hasNextPage",
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "args": null,
                    "name": "endCursor",
                    "storageKey": null
                  }
                ],
                "storageKey": null
              }
            ],
            "storageKey": null
          },
          {
            "kind": "LinkedHandle",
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
                "name": "SubCategoryId",
                "variableName": "SubCategoryId",
                "type": "ID"
              },
              {
                "kind": "Variable",
                "name": "after",
                "variableName": "after",
                "type": "Int"
              },
              {
                "kind": "Variable",
                "name": "first",
                "variableName": "first",
                "type": "Int"
              }
            ],
            "handle": "connection",
            "name": "shopItems",
            "key": "item_shopItems",
            "filters": [
              "ShopId",
              "SubCategoryId"
            ]
          }
        ],
        "storageKey": null
      }
    ]
  },
  "text": "query itemPaginationQuery(\n  $first: Int\n  $after: Int\n  $ShopId: ID\n  $SubCategoryId: ID\n) {\n  viewer {\n    ...item_viewer\n    id\n  }\n}\n\nfragment item_viewer on viewer {\n  id\n  shopItems(first: $first, after: $after, ShopId: $ShopId, SubCategoryId: $SubCategoryId) {\n    edges {\n      node {\n        __typename\n        id\n        name\n        price\n        imageUrl\n      }\n      cursor\n    }\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n  }\n}\n"
};

module.exports = batch;
