// Utility functions for DOM manipulation and UI updates

// Function 1: Show loading state
function displayLoading() {
  const loadingElement = document.getElementById("loading");
  loadingElement.style.display = "block";
}

// Function 2: Hide loading state
function hideLoading() {
  const loadingElement = document.getElementById("loading");
  loadingElement.style.display = "none";
}

// Function 3: Display error message
function displayError(message) {
  const errorElement = document.getElementById("error");
  errorElement.textContent = message;
  errorElement.style.display = "block";
}

// Function 4: Clear error message
function clearError() {
  const errorElement = document.getElementById("error");
  errorElement.style.display = "none";
  errorElement.textContent = "";
}

// Function 5: Display user profile information
function displayProfile(userData) {
  const profileElement = document.getElementById("profile");

  // Build profile HTML
  const profileHTML = `
    <img src="${userData.avatar_url}" alt="${userData.login}'s avatar" class="profile-avatar">
    <h2 class="profile-name">${userData.name || userData.login}</h2>
    <p class="profile-bio">${userData.bio || "No bio available"}</p>
    <div class="profile-stats">
      <div class="stat">
        <div class="stat-number">${userData.followers}</div>
        <div class="stat-label">Followers</div>
      </div>
      <div class="stat">
        <div class="stat-number">${userData.following}</div>
        <div class="stat-label">Following</div>
      </div>
      <div class="stat">
        <div class="stat-number">${userData.public_repos}</div>
        <div class="stat-label">Repos</div>
      </div>
    </div>
    <p class="profile-location">${userData.location || "Location not specified"}</p>
  `;

  // Insert HTML and show profile section
  profileElement.innerHTML = profileHTML;
  profileElement.classList.add("show");
}

// Function 6: Display user repositories
function displayRepos(reposData) {
  const reposElement = document.getElementById("repos");

  // Build repositories HTML
  let reposHTML = '<h2>Repositories</h2><div class="repos-list">';

  reposData.forEach((repo) => {
    reposHTML += `
      <div class="repo-card">
        <a href="${repo.html_url}" target="_blank" class="repo-name">${repo.name}</a>
        <p class="repo-description">${repo.description || "No description available"}</p>
        <div class="repo-stats">
          <span>⭐ ${repo.stargazers_count}</span>
          <span>${repo.language || "No language"}</span>
        </div>
      </div>
    `;
  });

  reposHTML += "</div>";

  // Insert HTML and show repos section
  reposElement.innerHTML = reposHTML;
  reposElement.classList.add("show");
}

// Function 7: Clear all display elements (profile, repos, error)
function clearDisplay() {
  // Hide profile section
  const profileElement = document.getElementById("profile");
  profileElement.classList.remove("show");
  profileElement.innerHTML = "";

  // Hide repos section
  const reposElement = document.getElementById("repos");
  reposElement.classList.remove("show");
  reposElement.innerHTML = "";

  // Clear error message
  clearError();
}
