/**
 * @flow
 * @relayHash d56dd41c80375350882a10ed96cdfae6
 */

/* eslint-disable */

'use strict';

/*::
import type {ConcreteBatch} from 'relay-runtime';
export type shopQueryResponse = {|
  +viewer: ?{|
    +id: string;
  |};
|};
*/


/*
query shopQuery(
  $location: String
) {
  viewer {
    id
    ...shopsBox_viewer
  }
}

fragment shopsBox_viewer on viewer {
  shops(location: $location) {
    id
    name
    mobile
    location
  }
}
*/

const batch /*: ConcreteBatch*/ = {
  "fragment": {
    "argumentDefinitions": [
      {
        "kind": "LocalArgument",
        "name": "location",
        "type": "String",
        "defaultValue": null
      }
    ],
    "kind": "Fragment",
    "metadata": null,
    "name": "shopQuery",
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
            "name": "shopsBox_viewer",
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
  "name": "shopQuery",
  "query": {
    "argumentDefinitions": [
      {
        "kind": "LocalArgument",
        "name": "location",
        "type": "String",
        "defaultValue": null
      }
    ],
    "kind": "Root",
    "name": "shopQuery",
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
                "name": "location",
                "variableName": "location",
                "type": "String"
              }
            ],
            "concreteType": "Shop",
            "name": "shops",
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
                "name": "mobile",
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "args": null,
                "name": "location",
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
  "text": "query shopQuery(\n  $location: String\n) {\n  viewer {\n    id\n    ...shopsBox_viewer\n  }\n}\n\nfragment shopsBox_viewer on viewer {\n  shops(location: $location) {\n    id\n    name\n    mobile\n    location\n  }\n}\n"
};

module.exports = batch;
