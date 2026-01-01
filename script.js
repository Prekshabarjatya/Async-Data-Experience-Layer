// THEME TOGGLE
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

const savedTheme = localStorage.getItem('theme');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (!savedTheme && systemDark)) {
  html.classList.add('dark');
}

themeToggle.addEventListener('click', () => {
  html.classList.toggle('dark');
  localStorage.setItem(
    'theme',
    html.classList.contains('dark') ? 'dark' : 'light'
  );
});

// ASYNC STATE
function createAsyncState() {
  return { data: null, loading: false, error: null, status: 'idle' };
}

const delay = (ms) => new Promise(res => setTimeout(res, ms));

async function fetchUser() {
  await delay(1500);
  const r = await fetch('https://jsonplaceholder.typicode.com/users/1');
  return r.json();
}

async function fetchPosts() {
  await delay(2000);
  const r = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
  return r.json();
}

async function fetchWithError() {
  await delay(1000);
  throw new Error('Network request failed');
}

// DEMO CONTROLLERS (same logic as before)
const demos = {
  userDemo: { state: createAsyncState(), fetcher: fetchUser },
  postsDemo: { state: createAsyncState(), fetcher: fetchPosts },
  errorDemo: { state: createAsyncState(), fetcher: fetchWithError }
};

document.querySelectorAll('.demo-card').forEach(card => {
  const id = card.id;

  card.querySelector('.execute-btn').onclick = async () => {
    const demo = demos[id];
    demo.state.status = 'loading';
    try {
      await demo.fetcher();
      demo.state.status = 'success';
    } catch {
      demo.state.status = 'error';
    }
  };

  card.querySelector('.reset-btn').onclick = () => {
    demos[id].state = createAsyncState();
  };

  card.querySelector('.code-btn').onclick = () => {
    card.querySelector('.code-block').classList.toggle('visible');
  };
});
