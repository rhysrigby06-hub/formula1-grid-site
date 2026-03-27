const teams = window.teamsData;

const teamGrid = document.querySelector("#team-grid");
const searchInput = document.querySelector("#search-input");
const toggles = Array.from(document.querySelectorAll(".toggle"));
const resultsCopy = document.querySelector("#results-copy");
const teamCount = document.querySelector("#team-count");
const driverCount = document.querySelector("#driver-count");

let activeFilter = "all";
let activeQuery = "";

teamCount.textContent = teams.length.toString();
driverCount.textContent = teams.reduce((sum, team) => sum + team.drivers.length, 0).toString();

function formatResultsCopy(filteredTeams) {
  if (!filteredTeams.length) {
    return "No matching teams right now";
  }

  if (activeQuery) {
    return `Showing ${filteredTeams.length} result${filteredTeams.length === 1 ? "" : "s"} for "${activeQuery}"`;
  }

  if (activeFilter === "all") {
    return "Showing all teams";
  }

  const names = {
    "front-runners": "front runners",
    iconic: "iconic teams",
    "new-era": "new-era squads"
  };

  return `Showing ${names[activeFilter]}`;
}

function matchesFilter(team) {
  if (activeFilter === "all") {
    return true;
  }

  return team.filterTags.includes(activeFilter);
}

function matchesQuery(team) {
  if (!activeQuery) {
    return true;
  }

  const needle = activeQuery.toLowerCase();
  const driverMatch = team.drivers.some((driver) => driver.name.toLowerCase().includes(needle));

  return (
    team.name.toLowerCase().includes(needle) ||
    team.base.toLowerCase().includes(needle) ||
    team.tag.toLowerCase().includes(needle) ||
    driverMatch
  );
}

function toDriverQuery(name) {
  return encodeURIComponent(name);
}

function toTeamQuery(name) {
  return encodeURIComponent(name);
}

function renderCards() {
  const filteredTeams = teams.filter((team) => matchesFilter(team) && matchesQuery(team));
  resultsCopy.textContent = formatResultsCopy(filteredTeams);

  if (!filteredTeams.length) {
    teamGrid.innerHTML = `
      <div class="empty-state">
        No team or driver matched that search. Try a different team name or clear the filter.
      </div>
    `;
    return;
  }

  teamGrid.innerHTML = filteredTeams
    .map(
      (team) => `
        <article class="team-card" style="--team-accent: ${team.color}; --card-glow: linear-gradient(160deg, ${team.color}26, rgba(255,255,255,0.03));">
          <div class="team-card-inner">
            <div class="team-top">
              <a class="team-card-header" href="team.html?team=${toTeamQuery(team.name)}" aria-label="View ${team.name} page">
                <h3 class="team-name">${team.name}</h3>
                <p class="team-tag">${team.tag}</p>
              </a>
              <span class="pill">${team.drivers.length} drivers</span>
            </div>

            <p class="team-meta">
              ${team.base}<br />
              ${team.championshipCount}
            </p>

            <div class="driver-list">
              ${team.drivers
                .map(
                  (driver) => `
                    <a class="driver" href="driver.html?driver=${toDriverQuery(driver.name)}" aria-label="View ${driver.name} profile">
                      <div class="driver-number">${driver.number}</div>
                      <div>
                        <p class="driver-name">${driver.name}</p>
                        <p class="driver-role">${driver.role}</p>
                      </div>
                    </a>
                  `
                )
                .join("")}
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

searchInput.addEventListener("input", (event) => {
  activeQuery = event.target.value.trim();
  renderCards();
});

toggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    activeFilter = toggle.dataset.filter;
    toggles.forEach((button) => button.classList.remove("is-active"));
    toggle.classList.add("is-active");
    renderCards();
  });
});

renderCards();
