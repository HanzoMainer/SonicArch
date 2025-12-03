const CLIENT_ID = "ТВОЙ_CLIENT_ID";

export async function searchTracks(query) {
  const url = `https://api-v2.soundcloud.com/search/tracks?q=${query}&limit=20&client_id=${CLIENT_ID}`;
  const res = await fetch(url);
  const data = await res.json();
  return data.collection;
}
