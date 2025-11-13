class ShopStatus {
	constructor() {
  	this.status = true;
  }

  static changeStatus(status) {
  	this.status = status;
  }

  static getStatus() {
    return this.status;
  }

}

export default ShopStatus;
