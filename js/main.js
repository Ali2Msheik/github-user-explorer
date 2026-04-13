// Main application logic - event listeners and search functionality

// Function 1: Main search function
async function searchUser() {
  // Get username from input field
  const username = document.getElementById("search-bar").value.trim();

  // Validate input
  if (!username) {
    displayError("Please enter a GitHub username");
    return;
  }

  // Clear previous results and errors
  clearDisplay();

  // Show loading state
  displayLoading();

  try {
    // Fetch both profile and repos data simultaneously
    const [profileData, reposData] = await Promise.all([
      fetchUserProfile(username),
      fetchUserRepos(username),
    ]);

    // Hide loading and display results
    hideLoading();
    displayProfile(profileData);
    displayRepos(reposData);
  } catch (error) {
    // Hide loading and show error
    hideLoading();
    displayError(error.message);
  }
}

// Function 2: Handle Enter key press in search bar
function handleKeyPress(event) {
  if (event.key === "Enter") {
    searchUser();
  }
}

// Event listeners setup when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Search button click listener
  const searchButton = document.getElementById("search-btn");
  searchButton.addEventListener("click", searchUser);

  // Search bar Enter key listener
  const searchBar = document.getElementById("search-bar");
  searchBar.addEventListener("keypress", handleKeyPress);
});
