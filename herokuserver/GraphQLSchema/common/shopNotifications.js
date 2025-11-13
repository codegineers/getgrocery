import request from 'request';

export default function(device) {
	let message = "New Order Is Here!";
	const restKey = "MTRiM2YzMDQtMzc4ZS00OGNlLTllZjMtMWRhNTA1ZmI0YjU5";
	const appID = "3e59f568-6134-47bb-b613-9914473760bf";
  console.log("sending notification to", device)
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
        "subtitle": {en:"New Order"},
				"android_sound": 'alarm',
				'include_player_ids': Array.isArray(device) ? device : [device]
			}
		}
	);
}
