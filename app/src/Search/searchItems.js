import React from 'react';

import SearchItemsBox from './components/searchItemsBox';

class SearchItems extends React.Component {
  render() {
    return (
      <SearchItemsBox
      viewer={this.props.viewer}
      viewerId={this.props.viewer.id}
      navigator={this.props.navigator}
      Shop={this.props.Shop}
      />
    )
  }

}

export default SearchItems;
