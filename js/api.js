let githubUrl = "https://api.github.com/users/";
const githubRepo = (username) =>
  `https://api.github.com/users/${username}/repos`;

// Function 1: Fetch user profile data from GitHub API
async function fetchUserProfile(username) {
  try {
    // Construct the full URL
    const url = githubUrl + username;

    // Fetch data from GitHub API
    const response = await fetch(url);

    // Check if response is successful (status 200-299)
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("User not found. Please check the username.");
      }
      throw new Error(`GitHub API error: ${response.status}`);
    }

    // Convert response to JSON and return
    const userData = await response.json();
    return userData;
  } catch (error) {
    // Throw error to be handled by caller
    throw error;
  }
}

// Function 2: Fetch user repositories from GitHub API
async function fetchUserRepos(username) {
  try {
    // Construct the full URL using githubRepo function
    const url = githubRepo(username);

    // Fetch data from GitHub API
    const response = await fetch(url);

    // Check if response is successful
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Repositories not found.");
      }
      throw new Error(`GitHub API error: ${response.status}`);
    }

    // Convert response to JSON and return
    const reposData = await response.json();
    return reposData;
  } catch (error) {
    // Throw error to be handled by caller
    throw error;
  }
}
