/**
 * @flow
 * @relayHash 329676ff71631197cd25bc9931116bd9
 */

/* eslint-disable */

'use strict';

/*::
import type {ConcreteBatch} from 'relay-runtime';
export type suggestedItemsQueryResponse = {|
  +viewer: ?{| |};
|};
*/


/*
query suggestedItemsQuery(
  $SubCategoryId: ID
  $ItemIds: [ID]
) {
  viewer {
    ...suggestedItems_viewer
    id
  }
}

fragment suggestedItems_viewer on viewer {
  items(SubCategoryId: $SubCategoryId, ItemIds: $ItemIds) {
    edges {
      node {
        id
        name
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
        "name": "SubCategoryId",
        "type": "ID",
        "defaultValue": null
      },
      {
        "kind": "LocalArgument",
        "name": "ItemIds",
        "type": "[ID]",
        "defaultValue": null
      }
    ],
    "kind": "Fragment",
    "metadata": null,
    "name": "suggestedItemsQuery",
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
            "name": "suggestedItems_viewer",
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
  "name": "suggestedItemsQuery",
  "query": {
    "argumentDefinitions": [
      {
        "kind": "LocalArgument",
        "name": "SubCategoryId",
        "type": "ID",
        "defaultValue": null
      },
      {
        "kind": "LocalArgument",
        "name": "ItemIds",
        "type": "[ID]",
        "defaultValue": null
      }
    ],
    "kind": "Root",
    "name": "suggestedItemsQuery",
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
            "kind": "LinkedField",
            "alias": null,
            "args": [
              {
                "kind": "Variable",
                "name": "ItemIds",
                "variableName": "ItemIds",
                "type": "[ID]"
              },
              {
                "kind": "Variable",
                "name": "SubCategoryId",
                "variableName": "SubCategoryId",
                "type": "ID"
              }
            ],
            "concreteType": "Item",
            "name": "items",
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
                      }
                    ],
                    "storageKey": null
                  }
                ],
                "storageKey": null
              }
            ],
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "args": null,
            "name": "id",
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ]
  },
  "text": "query suggestedItemsQuery(\n  $SubCategoryId: ID\n  $ItemIds: [ID]\n) {\n  viewer {\n    ...suggestedItems_viewer\n    id\n  }\n}\n\nfragment suggestedItems_viewer on viewer {\n  items(SubCategoryId: $SubCategoryId, ItemIds: $ItemIds) {\n    edges {\n      node {\n        id\n        name\n      }\n    }\n  }\n}\n"
};

module.exports = batch;
