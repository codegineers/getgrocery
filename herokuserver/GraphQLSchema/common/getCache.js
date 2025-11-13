export default async function(client, key) {
  try {
    let ifkeyExists = await client.exists(key);
    if(ifkeyExists)
      return await client.getAsync(key);

    return false;
  }
  catch(e) {
    return false;
  }
}
