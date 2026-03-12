// قاعدة البيانات - بيانات الشهداء
let martyrsDatabase = [
    { id: 1, name: "الشهيد أحمد محمد علي", image: "https://via.placeholder.com/250x300?text=أحمد+محمد", birthDate: "1985-03-15", deathDate: "2023-07-20", place: "قضاء الموفقية", bio: "كان يعمل مهندساً معمارياً وكرس حياته لخدمة المجتمع", words: "رحم الله روحك الطاهرة وأسكنك الفردوس" },
    { id: 2, name: "الشهيد علي حسن الموسوي", image: "https://via.placeholder.com/250x300?text=علي+حسن", birthDate: "1990-06-10", deathDate: "2023-08-15", place: "منطقة الموفقية الغربية", bio: "معلم مخلص وأب لثلاثة أطفال، ضحى بحياته من أجل الوطن", words: "ستبقى ذكراك خالدة في قلوبنا" },
    { id: 3, name: "الشهيد محمود خالد الحسيني", image: "https://via.placeholder.com/250x300?text=محمود+خالد", birthDate: "1988-01-22", deathDate: "2023-09-05", place: "مركز قضاء الموفقية", bio: "كان ضابطاً شرطياً مميزاً، معروفاً بشجاعته وإخلاصه", words: "الشهادة أعلى درجات الشرف" }
];

let currentLanguage = 'ar';
window.onload = function() {
    loadMartyrs();
};

function goToHome() {
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('mainWebsite').style.display = 'flex';
    loadMartyrs();
}

function loadMartyrs() {
    const grid = document.getElementById('martyrsGrid');
    grid.innerHTML = '';
    martyrsDatabase.forEach(martyr => {
        const card = document.createElement('div');
        card.className = 'martyr-card';
        card.onclick = () => openMartyrProfile(martyr.id);
        card.innerHTML = `<img src="${martyr.image}" alt="${martyr.name}"><h3>${martyr.name}</h3>`;
        grid.appendChild(card);
    });
}

function openMartyrProfile(martyrId) {
    const martyr = martyrsDatabase.find(m => m.id === martyrId);
    if (!martyr) return;

    const profileDiv = document.getElementById('martyrProfile');
    const birthDate = new Date(martyr.birthDate).toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' });
    const deathDate = new Date(martyr.deathDate).toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' });
    profileDiv.innerHTML = `<img src="${martyr.image}" alt="${martyr.name}"><h2>${martyr.name}</h2><p><strong>تاريخ الولادة:</strong> ${birthDate}</p><p><strong>تاريخ الاستشهاد:</strong> ${deathDate}</p><p><strong>مكان الاستشهاد:</strong> ${martyr.place}</p><p><strong>السيرة الذاتية:</strong></p><p>${martyr.bio}</p><p><strong>كلمات عن الشهيد:</strong></p><p>${martyr.words}</p><button onclick="goHome()" style="margin-top: 20px; padding: 10px 20px; background-color: #ffd700; color: #111; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">العودة للصفحة الرئيسية</button>`;
    document.getElementById('martyrModal').style.display = 'block';
}

function goHome() {
    closeMartyrsModal();
}

function closeMartyrsModal() {
    document.getElementById('martyrModal').style.display = 'none';
}

function openAddMartyrs() {
    document.getElementById('addMartyrModal').style.display = 'block';
}

function closeAddMartyrModal() {
    document.getElementById('addMartyrModal').style.display = 'none';
}

function submitMartyr(event) {
    event.preventDefault();
    const newMartyr = {
        id: martyrsDatabase.length + 1,
        name: document.getElementById('martyrName').value,
        image: document.getElementById('martyrImage').value,
        birthDate: document.getElementById('martyrBirthDate').value,
        deathDate: document.getElementById('martyrDeathDate').value,
        place: document.getElementById('martyrPlace').value,
        bio: document.getElementById('martyrBio').value,
        words: document.getElementById('martyrWords').value,
        submitterName: document.getElementById('submitterName').value,
        submitterPhone: document.getElementById('submitterPhone').value
    };
    let pendingMartyrs = JSON.parse(localStorage.getItem('pendingMartyrs')) || [];
    pendingMartyrs.push(newMartyr);
    localStorage.setItem('pendingMartyrs', JSON.stringify(pendingMartyrs));
    alert('تم إرسال البيانات بنجاح! سيتم مراجعتها قبل النشر.');
    document.getElementById('addMartyrForm').reset();
    closeAddMartyrModal();
}

function openSettings() {
    document.getElementById('settingsModal').style.display = 'block';
}

function closeSettingsModal() {
    document.getElementById('settingsModal').style.display = 'none';
}

function changeLanguage(lang) {
    currentLanguage = lang;
    if (lang === 'en') {
        alert('Language changed to English (Coming Soon)');
    } else {
        alert('تم تغيير اللغة إلى العربية');
    }
}

function searchMartyrs() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const grid = document.getElementById('martyrsGrid');
    grid.innerHTML = '';
    const results = martyrsDatabase.filter(martyr => martyr.name.includes(searchTerm) || martyr.place.includes(searchTerm));
    if (results.length === 0) {
        grid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; color: #ffd700;">لم يتم العثور على نتائج</p>';
        return;
    }
    results.forEach(martyr => {
        const card = document.createElement('div');
        card.className = 'martyr-card';
        card.onclick = () => openMartyrProfile(martyr.id);
        card.innerHTML = `<img src="${martyr.image}" alt="${martyr.name}"><h3>${martyr.name}</h3>`;
        grid.appendChild(card);
    });
}

window.onclick = function(event) {
    const martyrModal = document.getElementById('martyrModal');
    const addModal = document.getElementById('addMartyrModal');
    const settingsModal = document.getElementById('settingsModal');
    if (event.target === martyrModal) {
        martyrModal.style.display = 'none';
    }
    if (event.target === addModal) {
        addModal.style.display = 'none';
    }
    if (event.target === settingsModal) {
        settingsModal.style.display = 'none';
    }
}