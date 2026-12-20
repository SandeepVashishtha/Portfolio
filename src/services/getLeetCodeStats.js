// One request per username per page load, shared by every component that asks
const cache = new Map();

export function getLeetCodeStats(username) {
  if (cache.has(username)) return cache.get(username);

  const request = fetch(`/api/leetcode/${encodeURIComponent(username)}`)
    .then((response) => {
      if (!response.ok) throw new Error("Failed to fetch stats");
      return response.json();
    })
    .catch((error) => {
      cache.delete(username); // let a later call retry
      console.error("Error fetching LeetCode stats:", error);
      throw error;
    });

  cache.set(username, request);
  return request;
}
