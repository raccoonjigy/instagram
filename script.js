// 게시물 데이터
const posts = [
  {
    user: "alex",
    avatar: "https://i.pravatar.cc/100?img=1",
    image: "https://picsum.photos/600?random=1",
    caption: "오늘 하늘 미쳤다 🌤️",
  },
  {
    user: "maria",
    avatar: "https://i.pravatar.cc/100?img=2",
    image: "https://picsum.photos/600?random=2",
    caption: "커피 없이는 못 살아 ☕",
  },
  {
    user: "john",
    avatar: "https://i.pravatar.cc/100?img=3",
    image: "https://picsum.photos/600?random=3",
    caption: "주말엔 역시 집콕 📺",
  },
];

// 피드 컨테이너
const feed = document.getElementById("feed");

// 게시물 생성
posts.forEach((post) => {
  const postEl = document.createElement("div");
  postEl.className = "post";

  postEl.innerHTML = `
    <div class="post-header">
      <img src="${post.avatar}" alt="avatar" class="avatar" />
      <span class="username">${post.user}</span>
    </div>

    <img src="${post.image}" alt="post image" class="post-img" />

    <div class="actions">
      <span class="like">♡</span>
    </div>

    <div class="caption">
      <b>${post.user}</b> ${post.caption}
    </div>
  `;

  // 좋아요 기능
  const likeBtn = postEl.querySelector(".like");
  likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("liked");
    likeBtn.textContent = likeBtn.classList.contains("liked") ? "♥" : "♡";
  });

  feed.appendChild(postEl);
});
