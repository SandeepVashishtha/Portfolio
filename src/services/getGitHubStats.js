// One request per username per page load, shared by every component that asks
const cache = new Map();

export function getGitHubStats(username) {
  if (cache.has(username)) return cache.get(username);

  const request = fetch(`/api/github/${encodeURIComponent(username)}`)
    .then((response) => {
      if (!response.ok) throw new Error("Failed to fetch GitHub stats");
      return response.json();
    })
    .catch((error) => {
      cache.delete(username); // let a later call retry
      console.error("Error fetching GitHub stats:", error);
      throw error;
    });

  cache.set(username, request);
  return request;
}
