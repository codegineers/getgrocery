export default async function (position) {
   let location = position.coords.latitude+","+position.coords.longitude;
   const key = "AIzaSyDD0Kgli5hGwU_K_bvSuc3IF0dtBdLeKzY";
   const apiLink = "https://maps.googleapis.com/maps/api/geocode/json?latlng="+location+"&key="+key;
   let res = await fetch(apiLink);
   let data = await res.json();
   return data.results;
}
