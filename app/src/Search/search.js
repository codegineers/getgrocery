import React from 'react';
import {View,Platform} from 'react-native';
import {QueryRenderer} from 'react-relay';
import {Answers} from 'react-native-fabric';

import environment from '../../createRelayEnvironment';
import SearchItemsQuery from '../GraphQLQueries/getSearchItems';

import ItemShimmer from '../common/shimmers/items';
import SearchItems from './searchItems';
import SearchItemsBox from './components/searchItemsBox';
import SearchBar from './components/searchBar';
import SearchBarAndroid from './components/searchBarAndroid';


class Search extends React.Component {
  static navigatorStyle = {
      navBarHidden: true
  }

  constructor(props) {
    super(props);
    this.state = {searchQuery: ""};
    this.setValues = this.setValues.bind(this);
    this.goBack = this.goBack.bind(this);
  }

  async setValues(searchText) {
    await this.setState({searchQuery: searchText});
    Answers.logCustom("Search Query", this.state.searchText);
  }


  goBack() {
    this.props.navigator.pop({animationType:"fade"});
  }

  render() {
    return (
      <View style={{flex:1,backgroundColor:"#f1f1f1"}}>
        {Platform.OS=='ios' ?
          <SearchBar
          searchQuery={this.state.searchQuery}
          setValues={this.setValues}
          goBack={this.goBack}  />:
          <SearchBarAndroid
          navigator={this.props.navigator}
          searchQuery={this.state.searchQuery}
          setValues={this.setValues}
          goBack={this.goBack}  />
        }

        {this.state.searchQuery.length >= 2 ?
          <QueryRenderer
          environment={environment}
          query={SearchItemsQuery}
          variables={{searchQuery: this.state.searchQuery, ShopId: this.props.Shop.id}}
          render={({error, props}) => {
            if(props) {
              return (
                <SearchItems
                viewer={props.viewer}
                viewerId={props.viewer.id}
                searchQuery={this.state.searchQuery}
                navigator={this.props.navigator}
                Shop={this.props.Shop} />
              )
            }
            return <ItemShimmer />
          }}
        />:null
        }
      </View>
    )
  }

}

export default Search;
