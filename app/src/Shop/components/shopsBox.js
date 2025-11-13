import React from 'react';
import {View,Text,ScrollView,TouchableOpacity} from 'react-native';
import {createFragmentContainer} from 'react-relay';
import {observer} from 'mobx-react';

import StatusChangeSubscription from '../subscriptions/checkShopStatus';
import ShopsItem from './shopsItem';

@observer
class ShopsBox extends React.Component {
  constructor(props) {
    super(props);
    this.state={addressChanged:false}
    this.props.navigator.setOnNavigatorEvent(this.onNavigatorEvent.bind(this));
    this.statusChanged = this.statusChanged.bind(this);
  }

  componentDidMount() {
    StatusChangeSubscription(this.statusChanged);
  }

  statusChanged(shop) {
    if(this.props.store.shopStatus[1]=='123') {
      this.props.store.shopStatus[0]=shop.status;
      this.props.store.shopStatus[1]=shop.id;
    } else if(this.props.store.shopStatus[1]==shop.id) {
      this.props.store.shopStatus[0]=shop.status;
    } else {
      return;
    }
  }

  onNavigatorEvent(event) {
    if(event.id=="didAppear") {
      this.setState({addressChanged:true});
    }
  }

  render() {
    const allShops = this.props.viewer;
    return (
      <View style={{flex:1}}>
        <ScrollView style={{backgroundColor:"#f1f1f1"}}>
          {this.renderShops(allShops.shops)}
        </ScrollView>
      </View>
    )
  }

  renderShops(shops) {
    if(!shops) {return;}
    return shops.edges.map(shop=>{
      return (
        <ShopsItem
        key={shop.node.id}
        shop={shop.node}
        goToCategories={this.props.goToCategories}
        store={this.props.store}
      />
      )
    })
  }
}

module.exports = createFragmentContainer(
  ShopsBox,
  graphql`
    fragment shopsBox_viewer on viewer {
      shops(location: $location, first:$first)
      @connection(key: "all_shops") {
      edges {
        node {
          id
          name
          mobile
          location
          image
          status
          minOrder
          deliveryTime
          ratings
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
  `
)
