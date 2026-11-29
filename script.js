// Dreamy Picks - Website functionality

document.addEventListener("DOMContentLoaded", function () {

  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener("click", function(event) {
      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // Welcome message
  console.log("Welcome to Dreamy Picks ♡");

});
// Dreamy Picks Search
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

if (searchBtn && searchInput) {
  searchBtn.addEventListener("click", function () {
    const query = searchInput.value.trim().toLowerCase();

    if (query === "") {
      alert("Please type something to search ♡");
      return;
    }

    const posts = document.querySelectorAll(".post");

    posts.forEach(function (post) {
      const text = post.innerText.toLowerCase();
      post.style.display = text.includes(query) ? "" : "none";
    });

    const found = Array.from(posts).some(function (post) {
      return post.style.display !== "none";
    });

    if (!found) {
      alert("No discoveries found. Try Fashion, Beauty or Lifestyle!");
    }
  });
}
// Dreamy Picks Category Filter

const categories = document.querySelectorAll(".category");

categories.forEach(function(category) {
  category.addEventListener("click", function(event) {
    const selected = this.querySelector("h3").innerText;
    const posts = document.querySelectorAll(".post");

    posts.forEach(function(post) {
      const text = post.innerText.toLowerCase();
      const choice = selected.toLowerCase();

      if (text.includes(choice) || choice === "lifestyle") {
        post.style.display = "";
      } else {
        post.style.display = "none";
      }
    });

    document.getElementById("creators").scrollIntoView({
      behavior: "smooth"
    });
  });
});
// Dreamy Picks - Publish Posts

const publishButton = document.getElementById("publishPost");

if (publishButton) {
  publishButton.addEventListener("click", function () {

    const title = document.getElementById("postTitle").value.trim();
    const category = document.getElementById("postCategory").value;
    const description = document.getElementById("postDescription").value.trim();
    const link = document.getElementById("postLink").value.trim();

    if (!title || !description) {
      alert("Please add a title and description first ♡");
      return;
    }

    const post = document.createElement("article");
    post.className = "post published-post";

    post.innerHTML = `
      <div class="post-info">
        <span>${category.toUpperCase()}</span>
        <h3></h3>
        <p></p>
        <a class="post-link" target="_blank" rel="noopener">Explore link ↗</a>
      </div>
    `;

    post.querySelector("h3").textContent = title;
    post.querySelector("p").textContent = description;

    const postLink = post.querySelector(".post-link");

    if (link && /^https?:\/\//i.test(link)) {
      postLink.href = link;
    } else {
      postLink.style.display = "none";
    }

    document.getElementById("publishedPosts").prepend(post);
// Update creator dashboard counter
const totalPosts = document.querySelectorAll("#publishedPosts .published-post").length;

const counter = document.getElementById("totalPosts");

if (counter) {
  counter.textContent = totalPosts;
}
    document.getElementById("postTitle").value = "";
    document.getElementById("postDescription").value = "";
    document.getElementById("postLink").value = "";

    alert("Your post has been published! ♡");
  });
}
// Dreamy Picks QR Code & Sharing

const shareURL = window.location.href;
const linkInput = document.getElementById("websiteLink");
const qrBox = document.getElementById("qrCode");

if (linkInput) {
  linkInput.value = shareURL;
}

if (qrBox) {
  const qrImage = document.createElement("img");

  qrImage.alt = "Dreamy Picks QR Code";
  qrImage.width = 200;
  qrImage.height = 200;

  qrImage.src =
    "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" +
    encodeURIComponent(shareURL);

  qrBox.appendChild(qrImage);
}

// Copy website link
const copyButton = document.getElementById("copyLink");

if (copyButton && linkInput) {
  copyButton.addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText(linkInput.value);
      alert("Website link copied! ♡");
    } catch (error) {
      linkInput.select();
      document.execCommand("copy");
      alert("Link copied! ♡");
    }
  });
}

// Share website
const shareButton = document.getElementById("shareWebsite");

if (shareButton) {
  shareButton.addEventListener("click", async function () {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Dreamy Picks",
          text: "Discover Dreamy Picks ♡",
          url: shareURL
        });
      } catch (error) {
        // Sharing cancelled
      }
    } else {
      alert("Please copy the website link to share it.");
    }
  });
}