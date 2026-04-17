on thoda jyada n class PhotoAdmin {
  constructor() {
    this.password = '8055';
    this.storageKey = 'yogafitx_photos';
    this.adminModal = null;
    this.init();
  }

  init() {
    this.createAdminButton();
    this.loadPhotos();
  }

  createAdminButton() {
    const btn = document.createElement('button');
    btn.innerHTML = '👑 Admin';
    btn.className = 'admin-btn';
    btn.style.cssText = `
      position: fixed; bottom: 100px; right: 25px; z-index: 9999; width: 60px; height: 60px; border-radius: 50%; font-size: 1.5rem; padding: 0;
      background: linear-gradient(135deg, #d4af37, #f0d496); color: #111;
      border: none; border-radius: 50px; padding: 12px 24px; font-weight: 700;
      cursor: pointer; box-shadow: 0 10px 30px rgba(212,175,55,0.4);
      transition: all 0.3s;
    `;
    btn.onclick = () => this.showPasswordModal();
    document.body.appendChild(btn);
  }

  showPasswordModal() {
    if (this.adminModal) return this.adminModal.style.display = 'flex';
    
    this.adminModal = document.createElement('div');
    this.adminModal.className = 'admin-modal';
    this.adminModal.style.cssText = `
      position: fixed; inset: 0; background: rgba(0,0,0,0.9); z-index: 10000;
      display: flex; align-items: center; justify-content: center;
    `;
    
    this.adminModal.innerHTML = `
      <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(20px); border: 1px solid rgba(212,175,55,0.3); border-radius: 20px; padding: 3rem; text-align: center; max-width: 400px; color: white;">
        <h2 style="color: #d4af37; margin-bottom: 1.5rem;">Admin Access</h2>
        <input id="adminPass" type="password" placeholder="Enter PIN (8055)" style="width: 100%; padding: 1rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.05); color: white; margin-bottom: 1rem;">
        <div style="display: flex; gap: 1rem; justify-content: center;">
          <button onclick="photoAdmin.verify()" style="padding: 12px 24px; background: #d4af37; color: #111; border: none; border-radius: 12px; cursor: pointer;">Enter</button>
          <button onclick="photoAdmin.hideModal()" style="padding: 12px 24px; background: transparent; color: white; border: 1px solid rgba(255,255,255,0.3); border-radius: 12px; cursor: pointer;">Cancel</button>
        </div>
      </div>
    `;
    document.body.appendChild(this.adminModal);
  }

  hideModal() {
    if (this.adminModal) this.adminModal.style.display = 'none';
  }

  verify() {
    const pass = document.getElementById('adminPass').value;
    if (pass === this.password) {
      this.hideModal();
      this.showUploadPanel();
    } else {
      alert('❌ Wrong PIN!');
    }
  }

  showUploadPanel() {
    const panel = document.createElement('div');
    panel.className = 'admin-panel';
    panel.style.cssText = `
      position: fixed; top: 80px; right: 20px; width: 350px; z-index: 10001;
      background: rgba(255,255,255,0.1); backdrop-filter: blur(25px); border-radius: 20px;
      border: 1px solid rgba(212,175,55,0.3); padding: 2rem; max-height: 70vh; overflow-y: auto;
    `;
    
    panel.innerHTML = `
      <h3 style="color: #d4af37; margin-bottom: 1.5rem; text-align: center;">📸 Photo Manager</h3>
      <div id="photo-uploads" style="display: flex; flex-direction: column; gap: 1.5rem;"></div>
      <button onclick="photoAdmin.closePanel()" style="width: 100%; padding: 12px; background: #d90429; color: white; border: none; border-radius: 12px; cursor: pointer; margin-top: 1rem;">Close</button>
    `;
    document.body.appendChild(panel);
    this.renderUploadSections();
  }

  closePanel() {
    document.querySelector('.admin-panel')?.remove();
  }

  renderUploadSections() {
    const sections = [
      { id: 'hero-bg', label: 'Hero Background', previewId: 'hero-preview' },
      { id: 'coach-photo', label: 'Coach Photo', previewId: 'coach-preview' },
      { id: 'service-1', label: 'Services 1', previewId: 'service1-preview' }
    ];
    
    const container = document.getElementById('photo-uploads');
    sections.forEach(section => {
      const div = document.createElement('div');
      div.style.cssText = 'border: 1px solid rgba(255,255,255,0.2); border-radius: 12px; padding: 1rem;';
      div.innerHTML = `
        <label style="display: block; margin-bottom: 0.5rem; color: #d4af37;">${section.label}</label>
        <div style="border: 2px dashed rgba(212,175,55,0.5); border-radius: 12px; padding: 2rem; text-align: center; cursor: pointer; min-height: 120px; transition: all 0.3s;" ondblclick="photoAdmin.selectFile('${section.id}')" data-section="${section.id}">
          <i class="fas fa-cloud-upload-alt" style="font-size: 2rem; color: #d4af37;"></i><br>Drag photo or double-click
          <input type="file" id="${section.id}" accept="image/*" style="display: none;" onchange="photoAdmin.upload(event, '${section.id}', '${section.previewId}')">
        </div>
        <img id="${section.previewId}" style="width: 100%; border-radius: 8px; margin-top: 1rem; display: none;">
        <small style="color: var(--text-secondary);">Current: <span id="current-${section.id}">None</span></small>
      `;
      container.appendChild(div);
    });
  }

  selectFile(sectionId) {
    document.getElementById(sectionId).click();
  }

  async upload(event, sectionId, previewId) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const imgData = e.target.result;
      this.savePhoto(sectionId, imgData);
      document.getElementById(previewId).src = imgData;
      document.getElementById(previewId).style.display = 'block';
      document.getElementById(`current-${sectionId}`).textContent = file.name;
      this.applyPhoto(sectionId, imgData);
      alert('✅ Photo uploaded!');
    };
    reader.readAsDataURL(file);
  }

  savePhoto(sectionId, dataUrl) {
    const photos = JSON.parse(localStorage.getItem(this.storageKey) || '{}');
    photos[sectionId] = dataUrl;
    localStorage.setItem(this.storageKey, JSON.stringify(photos));
  }

  loadPhotos() {
    const photos = JSON.parse(localStorage.getItem(this.storageKey) || '{}');
    Object.entries(photos).forEach(([sectionId, dataUrl]) => {
      this.applyPhoto(sectionId, dataUrl);
    });
  }

  applyPhoto(sectionId, dataUrl) {
    const img = document.querySelector(`[data-admin-photo="${sectionId}"]`);
    if (img) img.src = dataUrl;
  }
}

// Initialize
const photoAdmin = new PhotoAdmin();

