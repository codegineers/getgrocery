import {QueryRenderer, commitMutation, config} from 'react-relay';
import environment from '../../../createRelayEnvironment';
import { ConnectionHandler } from 'relay-runtime';
import {Answers} from 'react-native-fabric';

import {navigatorStyle} from '../../common/navigatorStyle';
import AndroidToast from '../../common/androidToast';
import {AlertMessage} from '../../common/alert';
import ShopStatus from '../../common/shopStatus';
import User from '../../Realm/queries/user';
const user = new User();

import mutation from '../../GraphQLQueries/mutations/requestOrder';

export default function(OrderItemIds, navigator) {
  let oneUser = user.getUser()[0];
  if(!checkRequirements(navigator)) {
    navigator.showModal({
      screen: 'home',
      title: "Select Address",
      navigatorStyle: navigatorStyle(),
      passProps: {requestOrder:true, item:OrderItemIds}
    });
    return;
  };

  const variables = {
    input: {
      OrderItemId: OrderItemIds[0].node.id,
      deliveryAddress: user.getFullLocation(),
      UserId: oneUser.id,
      mobile: oneUser.mobile
    }
  }

  commitMutation(
    environment,
    {
      mutation,
      variables,
      onCompleted: (res, err) => {
        Answers.logCustom("New Order Requested", {userMobile: user.getFullLocation()})
      },
      updater: store => {
         user.isShopSelected(false)
         const viewer = store.getRoot().getLinkedRecord('viewer');
         const connection = ConnectionHandler.getConnection(
           viewer,
           'items_carts',
           {UserId:user.getUser()[0].id, status: ["pending"]}
         );
         if(connection) {
           OrderItemIds.map(orderItemId => {
             ConnectionHandler.deleteNode(connection, orderItemId.node.id);
           })
           user.setCartEmpty();
           navigator.switchToTab({tabIndex:1});
         }
      },
    }
  )
}

function checkRequirements() {
  if(checkUserInfo()) {
    return false;
  }
  return true;
}

function showNotification(navigator, items) {
  if(Platform.OS=='ios') {
    navigator.showInAppNotification(
      {
        screen:'notification',
        passProps:{text:"confirmed"}
      }
    );
  } else {
    AndroidToast("confirmed");
  }

  items.map(item=>{
    Answers.logPurchase(item.node.price,'PKR',true, item.node.name, String(item.node.quantity));
  });

}

function checkUserInfo() {
  let currentUser = user.getUser()[0];
  if(currentUser.street=='null' || currentUser.mobile=='' || currentUser.mobile=='null') {
    return true;
  };
  return false;
}
