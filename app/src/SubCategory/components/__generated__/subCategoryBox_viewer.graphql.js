/**
 * @flow
 */

/* eslint-disable */

'use strict';

/*::
import type {ConcreteFragment} from 'relay-runtime';
export type subCategoryBox_viewer = {|
  +subCategories: ?$ReadOnlyArray<?{|
    +id: ?string;
    +name: ?string;
  |}>;
|};
*/


const fragment /*: ConcreteFragment*/ = {
  "argumentDefinitions": [
    {
      "kind": "RootArgument",
      "name": "CategoryId",
      "type": "ID!"
    },
    {
      "kind": "RootArgument",
      "name": "ShopId",
      "type": "ID"
    }
  ],
  "kind": "Fragment",
  "metadata": null,
  "name": "subCategoryBox_viewer",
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
    }
  ],
  "type": "viewer"
};

module.exports = fragment;
