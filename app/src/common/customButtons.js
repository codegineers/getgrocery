import {Platform} from 'react-native';
import {iconsMap} from '../app-icons';

export const leftButtons = (iosID, type, iosComponent) => {
  if(Platform.OS=='ios')
    return [
      {
        id: iosID,
        [type]: iosComponent
      }
    ]

  return [
    {
      id:'close',
      icon: iconsMap['arrow-back']
    }
  ]
}

export const doneButton = () => {
    if(Platform.OS=='ios')
      return [
        {title: "Done", id:"done"}
      ]
    return [
      {icon: iconsMap['md-checkmark-circle-outline'], id:"done"}
    ]
}

export const rightButtons = () => {
  return [
    {
      icon: iconsMap['ios-search'],
      id:"search"
    }
  ]
}
