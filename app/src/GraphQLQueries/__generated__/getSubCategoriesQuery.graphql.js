/**
 * @flow
 * @relayHash c692ffdd82f2a91fec994fd51fa37f1b
 */

/* eslint-disable */

'use strict';

/*::
import type {ConcreteBatch} from 'relay-runtime';
export type getSubCategoriesQueryResponse = {|
  +viewer: ?{| |};
|};
*/


/*
query getSubCategoriesQuery(
  $CategoryId: ID!
  $ShopId: ID
) {
  viewer {
    ...subCategoryBox_viewer
    id
  }
}

fragment subCategoryBox_viewer on viewer {
  subCategories(CategoryId: $CategoryId, ShopId: $ShopId) {
    id
    name
  }
}
*/

const batch /*: ConcreteBatch*/ = {
  "fragment": {
    "argumentDefinitions": [
      {
        "kind": "LocalArgument",
        "name": "CategoryId",
        "type": "ID!",
        "defaultValue": null
      },
      {
        "kind": "LocalArgument",
        "name": "ShopId",
        "type": "ID",
        "defaultValue": null
      }
    ],
    "kind": "Fragment",
    "metadata": null,
    "name": "getSubCategoriesQuery",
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
            "name": "subCategoryBox_viewer",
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
  "name": "getSubCategoriesQuery",
  "query": {
    "argumentDefinitions": [
      {
        "kind": "LocalArgument",
        "name": "CategoryId",
        "type": "ID!",
        "defaultValue": null
      },
      {
        "kind": "LocalArgument",
        "name": "ShopId",
        "type": "ID",
        "defaultValue": null
      }
    ],
    "kind": "Root",
    "name": "getSubCategoriesQuery",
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
                "name": "CategoryId",
                "variableName": "CategoryId",
                "type": "ID!"
              },
              {
                "kind": "Variable",
                "name": "ShopId",
                "variableName": "ShopId",
                "type": "ID"
              }
            ],
            "concreteType": "SubCategory",
            "name": "subCategories",
            "plural": true,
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
  "text": "query getSubCategoriesQuery(\n  $CategoryId: ID!\n  $ShopId: ID\n) {\n  viewer {\n    ...subCategoryBox_viewer\n    id\n  }\n}\n\nfragment subCategoryBox_viewer on viewer {\n  subCategories(CategoryId: $CategoryId, ShopId: $ShopId) {\n    id\n    name\n  }\n}\n"
};

module.exports = batch;
