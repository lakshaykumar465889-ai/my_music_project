// Function to generate a random strong password
function generatePassword(length = 12) {
  const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowercase = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

  const allChars = uppercase + lowercase + numbers + symbols;

  let password = [
    uppercase[Math.floor(Math.random() * uppercase.length)],
    lowercase[Math.floor(Math.random() * lowercase.length)],
    numbers[Math.floor(Math.random() * numbers.length)],
    symbols[Math.floor(Math.random() * symbols.length)],
  ];

  for (let i = password.length; i < length; i++) {
    password.push(allChars[Math.floor(Math.random() * allChars.length)]);
  }

  return password.sort(() => Math.random() - 0.5).join("");
}

// Main Application Logic
document.addEventListener("DOMContentLoaded", () => {
  // Elements Selection
  const signupBtn = document.querySelector(".btn-primary");
  const generateBtn = document.querySelector(".btn-secondary.btn-full");
  const passwordInput = document.querySelector('input[type="password"]');
  const emailInput = document.getElementById("email-fill");
  const passwordError = document.getElementById("password-error");


  if (generateBtn && passwordInput) {
    generateBtn.addEventListener("click", () => {
      const newPassword = generatePassword(14);
      passwordInput.value = newPassword;
      passwordInput.type = "text"; 
    });
  }


  if (signupBtn) {
    signupBtn.addEventListener("click", (event) => {
      event.preventDefault(); 

      const email = emailInput ? emailInput.value.trim() : "";
      const password = passwordInput ? passwordInput.value : "";


      if (emailInput) {
        if (email === "") {
          emailInput.value = ""; 
          emailInput.placeholder = "Please enter your email!";
          emailInput.classList.add("input-error");
        } else {
          emailInput.classList.remove("input-error");
          emailInput.placeholder = "enter your email";
        }
      }

      const hasUppercase = /[A-Z]/.test(password);
      const hasLowercase = /[a-z]/.test(password);
      const hasNumber = /[0-9]/.test(password);
      const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password);

      const isPasswordValid =
        hasUppercase && hasLowercase && hasNumber && hasSpecialChar;

      if (passwordError) {
        if (!isPasswordValid) {
          passwordError.textContent =
            "Password is too easy. It must include uppercase, lowercase, numbers, and special characters.";
          passwordError.style.color = "#ef4444";
          passwordError.style.display = "block";
        } else {
          passwordError.style.display = "none";
        }
      }
      if (email !== "" && isPasswordValid) {
        alert("Signup successful!");
      }
    });
  }
});


//————-----------------------------songs main page js//


document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("search-input");
  const songContainer = document.getElementById("song-list");
  const audioPlayer = document.getElementById("audio-player");
  const playerBar = document.querySelector(".player-bar"); // Selected player bar container

  // Default initial search
  fetchSongs("pop");

  if (searchInput) {
    searchInput.addEventListener("keypress", (event) => {
      if (event.key === "Enter") {
        const query = searchInput.value.trim();
        if (query !== "") {
          fetchSongs(query);
        }
      }
    });
  }

  async function fetchSongs(searchTerm) {
    songContainer.innerHTML = `<p style="color: #b3b3b3;">Searching for "${searchTerm}"...</p>`;

    try {
      const apiUrl = `https://itunes.apple.com/search?term=${encodeURIComponent(
        searchTerm
      )}&entity=song&limit=15`;

      const response = await fetch(apiUrl);
      const data = await response.json();

      songContainer.innerHTML = "";

      if (data.results.length === 0) {
        songContainer.innerHTML = `<p style="color: #b3b3b3;">No songs found for "${searchTerm}".</p>`;
        return;
      }

      data.results.forEach((song) => {
        const songCard = document.createElement("div");
        songCard.classList.add("song-card");

        const artworkUrl = song.artworkUrl100.replace("100x100bb", "300x300bb");

        songCard.innerHTML = `
          <img class="song-thumbnail" src="${artworkUrl}" alt="${song.trackName}" />
          <div class="song-info">
            <p class="song-title">${song.trackName}</p>
            <p class="artist-name">${song.artistName}</p>
          </div>
        `;

        // Click Event: Play Audio AND Show Player Bar
        songCard.addEventListener("click", () => {
          if (audioPlayer && song.previewUrl) {
            audioPlayer.src = song.previewUrl;
            
            // Show the bottom player bar when a song is clicked
            if (playerBar) {
              playerBar.classList.add("active");
            }

            audioPlayer.play();
          }
        });

        songContainer.appendChild(songCard);
      });
    } catch (error) {
      console.error("Error fetching songs:", error);
      songContainer.innerHTML = `<p style="color: #ef4444;">Failed to load songs.</p>`;
    }
  }
});
