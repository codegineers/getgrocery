import request from 'request';

export default function(device, status, reason) {
	let message = getStatus(status, reason);
	const restKey = "MTRiM2YzMDQtMzc4ZS00OGNlLTllZjMtMWRhNTA1ZmI0YjU5";
	const appID = "3e59f568-6134-47bb-b613-9914473760bf";
	request(
		{
			method:'POST',
			uri:'https://onesignal.com/api/v1/notifications',
			headers: {
				"authorization": "Basic "+restKey,
				"content-type": "application/json"
			},
			json: true,
			body:{
				'app_id': appID,
				'contents': {en: message},
        "subtitle": {en:"Order"},
        "ios_badgeType": "SetTo",
        "ios_badgeCount":1,
				"android_sound": 'alarm',
				'include_player_ids': Array.isArray(device) ? device : [device]
			}
		}
	);
}

function getStatus(status, reason) {
	if(status=='accepted') {
		return 'Your order is now getting prepared, it will be delivered soon'
	}	else if(status=='rejected') {
		return reason + ", so your order was not accepted"
	}	else {
		return "Your Grocery was delivered, enjoy and thanks for choosing GetGrocery"
	}
}
