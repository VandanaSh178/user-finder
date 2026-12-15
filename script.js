const users = [
  {
    name: "amisha rathore",
    pic: "https://i.pinimg.com/736x/cd/9b/1c/cd9b1cf5b96e8300751f952488d6c002.jpg",
    bio: "silent chaos in a loud world 🌑🖤 | not for everyone",
  },
  {
    name: "amita mehta",
    pic: "https://i.pinimg.com/736x/1f/2f/85/1f2f856bf3a020ed8ee9ecb3306ae074.jpg",
    bio: "main character energy 🎬 | coffee > everything ☕✨",
  },
  {
    name: "isha oberoi",
    pic: "https://i.pinimg.com/736x/23/48/7e/23487ef1268cfe017047a0640318c0d0.jpg",
    bio: "walking through dreams in doc martens 💭🖤 | late night thinker",
  },
  {
    name: "Ojin Oklawa",
    pic: "https://i.pinimg.com/736x/01/be/94/01be94b0b5bf03a50b5d6c4bfec78063.jpg",
    bio: "too glam to give a damn 💅 | filter free soul",
  },
  {
    name: "diya bansal",
    pic: "https://i.pinimg.com/736x/74/b0/67/74b067e6c5ece09d99f68c42c5f6754e.jpg",
    bio: "a little chaos, a lot of art 🎨✨ | just vibes",
  },
  {
    name: "tanay rawat",
    pic: "https://i.pinimg.com/736x/9b/78/b9/9b78b95425278ee37e88869b8c5fb2c6.jpg",
    bio: "don’t text, just vibe 🪩 | soft heart, sharp mind",
  },
  {
    name: "mohit chhabra",
    pic: "https://i.pinimg.com/736x/22/8b/cf/228bcf5a0800f813cd1744d4ccbf01ea.jpg",
    bio: "aesthetic overload 📸🕊️ | living in lowercase",
  },
];

const cardsContainer = document.querySelector(".cards");
const input = document.querySelector(".inp");

if (!cardsContainer || !input) {
  throw new Error("User finder requires .cards and .inp elements.");
}

function createUserCard(user) {
  const card = document.createElement("div");
  card.className = "card";

  const image = document.createElement("img");
  image.className = "bg-img";
  image.src = user.pic;
  image.alt = `Profile of ${user.name}`;
  image.loading = "lazy";

  const blurredLayer = document.createElement("div");
  blurredLayer.className = "blurred-layer";
  blurredLayer.style.backgroundImage = `url("${user.pic}")`;
  blurredLayer.setAttribute("aria-hidden", "true");

  const content = document.createElement("div");
  content.className = "content";

  const heading = document.createElement("h3");
  heading.textContent = user.name;

  const bio = document.createElement("p");
  bio.textContent = user.bio;

  content.append(heading, bio);
  card.append(image, blurredLayer, content);
  return card;
}

function renderUsers(filteredUsers) {
  const fragment = document.createDocumentFragment();

  if (filteredUsers.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "empty-state";
    emptyState.textContent = "No users found. Try another name.";
    cardsContainer.replaceChildren(emptyState);
    return;
  }

  filteredUsers.forEach(user => fragment.append(createUserCard(user)));
  cardsContainer.replaceChildren(fragment);
}

function filterUsers(query) {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  if (!normalizedQuery) return users;

  return users.filter(user =>
    `${user.name} ${user.bio}`.toLocaleLowerCase().includes(normalizedQuery)
  );
}

input.addEventListener("input", () => {
  renderUsers(filterUsers(input.value));
});

renderUsers(users);
