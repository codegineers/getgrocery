// Define all your icons once,
// load them once,
// and use everywhere

import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'

// define your suffixes by yourself..
// here we use active, big, small, very-big..
const replaceSuffixPattern = /--(active|big|small|very-big)/g;
const icons = {
  "ios-home": [30, "#bbb"],
  "ios-cart": [30, "#bbb"],
  "ios-cog": [30, "#bbb"],
  "ios-arrow-forward": [30, "#bbb"],
  "ios-arrow-back": [30, "#bbb"],
  "md-arrow-back": [30, "#bbb"],
  "ios-people": [30, "#bbb"],
  "ios-people--active": [30, "#fff"],
  "ios-search": [30,"#fff"],
  "md-checkmark-circle-outline": [30, "#fff"],

  // Use other Icon provider, see the logic at L39
  "facebook": [30, "#bbb", FontAwesome],
  "arrow-left": [23, "#bbb", FontAwesome],
  "arrow-back":[29, "#bbb", MaterialIcons],
  "truck": [23, "#bbb", FontAwesome],

  //material design
  "store":[30,"#bbb",MaterialCommunityIcons]
}

const defaultIconProvider = Ionicons;

let iconsMap = {};
let iconsLoaded = new Promise((resolve, reject) => {
  new Promise.all(
    Object.keys(icons).map(iconName => {
      const Provider = icons[iconName][2] || defaultIconProvider; // Ionicons
      return Provider.getImageSource(
        iconName.replace(replaceSuffixPattern, ''),
        icons[iconName][0],
        icons[iconName][1]
      )
    })
  ).then(sources => {
    Object.keys(icons)
      .forEach((iconName, idx) => iconsMap[iconName] = sources[idx])

    // Call resolve (and we are done)
    resolve(true);
  })
});

export {
    iconsMap,
    iconsLoaded
};
