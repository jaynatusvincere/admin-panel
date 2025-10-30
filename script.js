const websiteInput = document.getElementById('websiteInput');
const addBtn = document.getElementById('addBtn');
const siteList = document.getElementById('siteList');

let sites = JSON.parse(localStorage.getItem('sites')) || [];

function renderSites() {
  siteList.innerHTML = '';
  sites.forEach((site, index) => {
    const div = document.createElement('div');
    div.classList.add('site-item');

    div.innerHTML = `
      <span>${site.url}</span>
      <div class="btn-group">
        <button onclick="updateStatus(${index}, 'HIDE')">Hide</button>
        <button onclick="updateStatus(${index}, 'BAN')">Ban</button>
      </div>
    `;

    // Ubah warna berdasarkan status
    if (site.status === 'HIDE') {
      div.style.border = '2px solid yellow';
    } else if (site.status === 'BAN') {
      div.style.border = '2px solid red';
    }

    siteList.appendChild(div);
  });
}

function updateStatus(index, status) {
  sites[index].status = status;
  localStorage.setItem('sites', JSON.stringify(sites));
  renderSites();
}

addBtn.addEventListener('click', () => {
  const url = websiteInput.value.trim();
  if (url === '') return alert('Masukkan URL terlebih dahulu!');
  sites.push({ url, status: 'NONE' });
  localStorage.setItem('sites', JSON.stringify(sites));
  websiteInput.value = '';
  renderSites();
});

renderSites();