const copyrightYear = document.getElementById('copyrightYear');
if (copyrightYear) {
  copyrightYear.textContent = String(new Date().getFullYear());
}

const postModal = document.getElementById('postModal');
const postModalLabel = document.getElementById('postModalLabel');
const postModalBody = document.getElementById('postModalBody');

if (postModal && postModalLabel && postModalBody) {
  postModal.addEventListener('show.bs.modal', (event) => {
    const readButton = event.relatedTarget;
    if (!(readButton instanceof HTMLElement)) {
      return;
    }

    const postId = readButton.dataset.postId;
    const postCard = postId ? document.getElementById(postId) : null;
    const postTitle = postCard?.querySelector('.blog-card-title');
    const postContent = postCard?.dataset.postContent;

    if (!(postTitle instanceof HTMLElement) || !postContent) {
      console.error(`Post content not found for "${postId}".`);
      return;
    }

    postModalLabel.textContent = postTitle.textContent;
    postModalBody.textContent = postContent;
  });
}

const darkModeToggle = document.getElementById('darkModeToggle');
if (darkModeToggle) {
  darkModeToggle.addEventListener('click', () => {
    const isDarkMode = document.body.classList.toggle('dark-mode');
    darkModeToggle.setAttribute('aria-pressed', String(isDarkMode));
    darkModeToggle.textContent = isDarkMode ? 'Light mode' : 'Dark mode';
  });
}
