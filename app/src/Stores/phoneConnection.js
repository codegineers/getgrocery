import {autorun, observable, computed} from 'mobx';

class PhoneConnection {
  @observable connected = true;

  statusChanged(status) {
    this.connected = status;
  }

}

let connection = new PhoneConnection;
export default connection;
