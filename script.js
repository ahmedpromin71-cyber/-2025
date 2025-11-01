// ==================== نظام الوضع النهاري والليلي ====================

/**
 * دالة التبديل بين الوضع النهاري والليلي
 */
function toggleTheme() {
    const body = document.body;
    const themeIcon = document.querySelector('.theme-icon');
    
    if (body.classList.contains('light-mode')) {
        // التبديل إلى الوضع الليلي
        body.classList.remove('light-mode');
        localStorage.setItem('theme', 'dark');
        if (themeIcon) themeIcon.textContent = '🌙';
    } else {
        // التبديل إلى الوضع النهاري
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light');
        if (themeIcon) themeIcon.textContent = '☀️';
    }
}

/**
 * تحميل الوضع المحفوظ
 */
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    const themeIcon = document.querySelector('.theme-icon');
    
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        if (themeIcon) themeIcon.textContent = '☀️';
    }
}

// ==================== نظام تسجيل الدخول ====================

/**
 * دالة تسجيل الدخول
 */
function login() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('loginError');

    // بيانات تسجيل الدخول الصحيحة
    const correctUsername = 'ahmed';
    const correctPassword = '01008000';

    if (username === '' || password === '') {
        showLoginError('يرجى إدخال اسم المستخدم وكلمة المرور!');
        return;
    }

    if (username === correctUsername && password === correctPassword) {
        // تسجيل الدخول ناجح
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', username);
        
        // إخفاء رسالة الخطأ
        errorDiv.style.display = 'none';
        
        // الانتقال للصفحة الرئيسية
        showPage('homePage');
        
        // إظهار رسالة ترحيب
        setTimeout(() => {
            showAlert(`مرحباً ${username}! تم تسجيل الدخول بنجاح ✅`, 'success');
        }, 500);
    } else {
        showLoginError('❌ اسم المستخدم أو كلمة المرور غير صحيحة!');
    }
}

/**
 * دالة لإظهار رسالة خطأ تسجيل الدخول
 */
function showLoginError(message) {
    const errorDiv = document.getElementById('loginError');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    
    // إضافة تأثير اهتزاز
    const loginBox = document.querySelector('.login-box');
    loginBox.style.animation = 'shake 0.5s';
    setTimeout(() => {
        loginBox.style.animation = '';
    }, 500);
}

/**
 * دالة تسجيل الخروج
 */
function logout() {
    if (confirm('هل تريد تسجيل الخروج؟')) {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('username');
        showPage('loginPage');
    }
}

/**
 * التحقق من تسجيل الدخول عند تحميل الصفحة
 */
function checkLogin() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
        showPage('homePage');
    } else {
        showPage('loginPage');
    }
}

// ==================== نظام التنقل بين الصفحات ====================

/**
 * دالة للتنقل بين الصفحات
 * @param {string} pageId - معرف الصفحة المراد عرضها
 */
function showPage(pageId) {
    // إخفاء جميع الصفحات
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // إظهار الصفحة المطلوبة
    document.getElementById(pageId).classList.add('active');

    // تحديث البيانات حسب الصفحة
    if (pageId === 'individualsPage') {
        displayCandidates();
        loadCandidateVotersData();
        updateCandidateStats();
    } else if (pageId === 'listsPage') {
        displayLists();
        loadListVotersData();
        updateListStats();
    }

    // التمرير إلى أعلى الصفحة
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== تخزين البيانات في LocalStorage ====================

/**
 * دالة لجلب المرشحين من LocalStorage
 */
function getCandidates() {
    const data = localStorage.getItem('candidates');
    return data ? JSON.parse(data) : [];
}

/**
 * دالة لحفظ المرشحين في LocalStorage
 */
function saveCandidates(candidates) {
    localStorage.setItem('candidates', JSON.stringify(candidates));
}

/**
 * دالة لجلب القوائم من LocalStorage
 */
function getLists() {
    const data = localStorage.getItem('lists');
    return data ? JSON.parse(data) : [];
}

/**
 * دالة لحفظ القوائم في LocalStorage
 */
function saveLists(lists) {
    localStorage.setItem('lists', JSON.stringify(lists));
}

// ==================== إدارة المرشحين الأفراد ====================

/**
 * دالة لتحميل بيانات الناخبين للمرشحين
 */
function loadCandidateVotersData() {
    const data = localStorage.getItem('candidateVotersData');
    if (data) {
        const votersData = JSON.parse(data);
        document.getElementById('candidateRegisteredVoters').value = votersData.registered || 0;
        document.getElementById('candidateActualVoters').value = votersData.actual || 0;
    }
}

/**
 * دالة لإضافة مرشح جديد
 */
function addCandidate() {
    const nameInput = document.getElementById('candidateName');
    const name = nameInput.value.trim();

    if (name === '') {
        showAlert('يرجى إدخال اسم المرشح!', 'error');
        return;
    }

    if (name.length < 3) {
        showAlert('يجب أن يكون الاسم 3 أحرف على الأقل!', 'error');
        return;
    }

    const candidates = getCandidates();

    const exists = candidates.some(c => c.name.toLowerCase() === name.toLowerCase());
    if (exists) {
        showAlert('هذا المرشح موجود بالفعل!', 'error');
        return;
    }

    const newCandidate = {
        id: Date.now(),
        name: name,
        votes: 0
    };

    candidates.push(newCandidate);
    saveCandidates(candidates);

    nameInput.value = '';
    displayCandidates();
    updateCandidateStats();

    document.getElementById('candidateResultsSection').style.display = 'none';
    showAlert('تم إضافة المرشح بنجاح! ✅', 'success');
}

/**
 * دالة لعرض جميع المرشحين
 */
function displayCandidates() {
    const container = document.getElementById('candidatesContainer');
    const candidates = getCandidates();

    if (candidates.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📭</div>
                <p class="empty-state-text">لا يوجد مرشحين حتى الآن<br>قم بإضافة مرشح جديد للبدء</p>
            </div>
        `;
        return;
    }

    container.innerHTML = '';
    candidates.forEach(candidate => {
        const card = document.createElement('div');
        card.className = 'candidate-card';
        card.innerHTML = `
            <div class="card-header">
                <div class="votes-number" id="candidate-votes-${candidate.id}">${candidate.votes}</div>
            </div>
            <div class="votes-display">
                <div class="candidate-name">${candidate.name}</div>
            </div>
            <button class="vote-btn" onclick="voteForCandidate(${candidate.id})">
                ✅ صوّت لهذا المرشح
            </button>
        `;
        container.appendChild(card);
    });
}

/**
 * دالة للتصويت لمرشح
 */
function voteForCandidate(candidateId) {
    const candidates = getCandidates();
    const candidate = candidates.find(c => c.id === candidateId);

    if (candidate) {
        candidate.votes++;
        saveCandidates(candidates);

        const voteElement = document.getElementById(`candidate-votes-${candidateId}`);
        voteElement.textContent = candidate.votes;
        voteElement.style.transform = 'scale(1.3)';
        setTimeout(() => {
            voteElement.style.transform = 'scale(1)';
        }, 300);

        updateCandidateStats();
        document.getElementById('candidateResultsSection').style.display = 'none';
    }
}

/**
 * دالة لحذف مرشح بالاسم
 */
function deleteCandidateByName() {
    const nameInput = document.getElementById('deleteCandidateName');
    const name = nameInput.value.trim();

    if (name === '') {
        showAlert('يرجى إدخال اسم المرشح المراد حذفه!', 'error');
        return;
    }

    let candidates = getCandidates();
    const candidateIndex = candidates.findIndex(c => c.name.toLowerCase() === name.toLowerCase());

    if (candidateIndex === -1) {
        showAlert('المرشح غير موجود! تأكد من الاسم.', 'error');
        return;
    }

    if (!confirm(`هل أنت متأكد من حذف المرشح: ${candidates[candidateIndex].name}؟`)) {
        return;
    }

    candidates.splice(candidateIndex, 1);
    saveCandidates(candidates);

    nameInput.value = '';
    displayCandidates();
    updateCandidateStats();
    document.getElementById('candidateResultsSection').style.display = 'none';
    showAlert('تم حذف المرشح بنجاح ✅', 'success');
}

/**
 * دالة لحذف مرشح (للتوافق مع الكود القديم)
 */
function deleteCandidate(candidateId) {
    if (!confirm('هل أنت متأكد من حذف هذا المرشح؟')) {
        return;
    }

    let candidates = getCandidates();
    candidates = candidates.filter(c => c.id !== candidateId);
    saveCandidates(candidates);

    displayCandidates();
    updateCandidateStats();
    document.getElementById('candidateResultsSection').style.display = 'none';
    showAlert('تم حذف المرشح بنجاح', 'success');
}

/**
 * دالة لتحديث إحصائيات المرشحين
 */
function updateCandidateStats() {
    const candidates = getCandidates();
    const totalCandidates = candidates.length;
    const totalValidVotes = candidates.reduce((sum, c) => sum + c.votes, 0);

    // التحقق من وجود العناصر
    const registeredInput = document.getElementById('candidateRegisteredVoters');
    const actualInput = document.getElementById('candidateActualVoters');
    
    if (!registeredInput || !actualInput) return;

    // جلب عدد الناخبين
    const registeredVoters = parseInt(registeredInput.value) || 0;
    const actualVoters = parseInt(actualInput.value) || 0;

    // حساب الأصوات الباطلة = عدد الناخبين الفعليين - إجمالي الأصوات الصحيحة
    const invalidVotes = (actualVoters > 0 && actualVoters >= totalValidVotes) ? actualVoters - totalValidVotes : 0;

    // حساب الممتنعين عن التصويت = عدد الناخبين في الكشف - عدد الناخبين الفعليين
    const abstained = (registeredVoters > 0 && registeredVoters >= actualVoters) ? registeredVoters - actualVoters : 0;

    // تحديث العرض
    const totalCandidatesEl = document.getElementById('totalCandidates');
    const totalVotesEl = document.getElementById('totalCandidateVotes');
    const invalidVotesEl = document.getElementById('candidateInvalidVotes');
    const abstainedEl = document.getElementById('candidateAbstained');

    if (totalCandidatesEl) totalCandidatesEl.textContent = totalCandidates;
    if (totalVotesEl) totalVotesEl.textContent = totalValidVotes;
    if (invalidVotesEl) invalidVotesEl.textContent = invalidVotes;
    if (abstainedEl) abstainedEl.textContent = abstained;

    // حفظ البيانات في LocalStorage
    localStorage.setItem('candidateVotersData', JSON.stringify({
        registered: registeredVoters,
        actual: actualVoters
    }));
}

/**
 * دالة لفرز نتائج المرشحين
 */
function sortCandidateResults() {
    const candidates = getCandidates();
    const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);

    if (totalVotes === 0) {
        showAlert('لم يتم تسجيل أي أصوات بعد! ⚠️', 'warning');
        return;
    }

    const sortedCandidates = [...candidates].sort((a, b) => b.votes - a.votes);
    displayCandidateResults(sortedCandidates, totalVotes);

    const resultsSection = document.getElementById('candidateResultsSection');
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * دالة لعرض نتائج المرشحين
 */
function displayCandidateResults(sortedCandidates, totalVotes) {
    const container = document.getElementById('candidateResultsContainer');
    
    let tableHTML = `
        <table class="results-table">
            <thead>
                <tr>
                    <th>الترتيب</th>
                    <th>اسم المرشح</th>
                    <th>عدد الأصوات</th>
                    <th>النسبة المئوية</th>
                    <th>التمثيل البياني</th>
                </tr>
            </thead>
            <tbody>
    `;

    sortedCandidates.forEach((candidate, index) => {
        const percentage = ((candidate.votes / totalVotes) * 100).toFixed(2);
        const isWinner = index === 0 && candidate.votes > 0;
        const rank = index + 1;
        const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank;

        tableHTML += `
            <tr class="${isWinner ? 'winner-row' : ''}">
                <td class="rank-cell">${medal}</td>
                <td class="name-cell">${candidate.name}</td>
                <td class="votes-cell">${candidate.votes}</td>
                <td class="percentage-cell">${percentage}%</td>
                <td class="progress-cell">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${percentage}%"></div>
                    </div>
                </td>
            </tr>
        `;
    });

    tableHTML += `
            </tbody>
        </table>
    `;

    container.innerHTML = tableHTML;
}

// ==================== إدارة القوائم الحزبية ====================

/**
 * دالة لتحميل بيانات الناخبين للقوائم
 */
function loadListVotersData() {
    const data = localStorage.getItem('listVotersData');
    if (data) {
        const votersData = JSON.parse(data);
        document.getElementById('listRegisteredVoters').value = votersData.registered || 0;
        document.getElementById('listActualVoters').value = votersData.actual || 0;
    }
}

/**
 * دالة لإضافة قائمة جديدة
 */
function addList() {
    const nameInput = document.getElementById('listName');
    const name = nameInput.value.trim();

    if (name === '') {
        showAlert('يرجى إدخال اسم القائمة!', 'error');
        return;
    }

    if (name.length < 3) {
        showAlert('يجب أن يكون الاسم 3 أحرف على الأقل!', 'error');
        return;
    }

    const lists = getLists();

    const exists = lists.some(l => l.name.toLowerCase() === name.toLowerCase());
    if (exists) {
        showAlert('هذه القائمة موجودة بالفعل!', 'error');
        return;
    }

    const newList = {
        id: Date.now(),
        name: name,
        votes: 0
    };

    lists.push(newList);
    saveLists(lists);

    nameInput.value = '';
    displayLists();
    updateListStats();

    document.getElementById('listResultsSection').style.display = 'none';
    showAlert('تم إضافة القائمة بنجاح! ✅', 'success');
}

/**
 * دالة لعرض جميع القوائم
 */
function displayLists() {
    const container = document.getElementById('listsContainer');
    const lists = getLists();

    if (lists.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📭</div>
                <p class="empty-state-text">لا يوجد قوائم حتى الآن<br>قم بإضافة قائمة جديدة للبدء</p>
            </div>
        `;
        return;
    }

    container.innerHTML = '';
    lists.forEach(list => {
        const card = document.createElement('div');
        card.className = 'candidate-card';
        card.innerHTML = `
            <div class="card-header">
                <div class="votes-number" id="list-votes-${list.id}">${list.votes}</div>
            </div>
            <div class="votes-display">
                <div class="candidate-name">${list.name}</div>
            </div>
            <button class="vote-btn" onclick="voteForList(${list.id})">
                ✅ صوّت لهذه القائمة
            </button>
        `;
        container.appendChild(card);
    });
}

/**
 * دالة للتصويت لقائمة
 */
function voteForList(listId) {
    const lists = getLists();
    const list = lists.find(l => l.id === listId);

    if (list) {
        list.votes++;
        saveLists(lists);

        const voteElement = document.getElementById(`list-votes-${listId}`);
        voteElement.textContent = list.votes;
        voteElement.style.transform = 'scale(1.3)';
        setTimeout(() => {
            voteElement.style.transform = 'scale(1)';
        }, 300);

        updateListStats();
        document.getElementById('listResultsSection').style.display = 'none';
    }
}

/**
 * دالة لحذف قائمة بالاسم
 */
function deleteListByName() {
    const nameInput = document.getElementById('deleteListName');
    const name = nameInput.value.trim();

    if (name === '') {
        showAlert('يرجى إدخال اسم القائمة المراد حذفها!', 'error');
        return;
    }

    let lists = getLists();
    const listIndex = lists.findIndex(l => l.name.toLowerCase() === name.toLowerCase());

    if (listIndex === -1) {
        showAlert('القائمة غير موجودة! تأكد من الاسم.', 'error');
        return;
    }

    if (!confirm(`هل أنت متأكد من حذف القائمة: ${lists[listIndex].name}؟`)) {
        return;
    }

    lists.splice(listIndex, 1);
    saveLists(lists);

    nameInput.value = '';
    displayLists();
    updateListStats();
    document.getElementById('listResultsSection').style.display = 'none';
    showAlert('تم حذف القائمة بنجاح ✅', 'success');
}

/**
 * دالة لحذف قائمة (للتوافق مع الكود القديم)
 */
function deleteList(listId) {
    if (!confirm('هل أنت متأكد من حذف هذه القائمة؟')) {
        return;
    }

    let lists = getLists();
    lists = lists.filter(l => l.id !== listId);
    saveLists(lists);

    displayLists();
    updateListStats();
    document.getElementById('listResultsSection').style.display = 'none';
    showAlert('تم حذف القائمة بنجاح', 'success');
}

/**
 * دالة لتحديث إحصائيات القوائم
 */
function updateListStats() {
    const lists = getLists();
    const totalLists = lists.length;
    const totalValidVotes = lists.reduce((sum, l) => sum + l.votes, 0);

    // التحقق من وجود العناصر
    const registeredInput = document.getElementById('listRegisteredVoters');
    const actualInput = document.getElementById('listActualVoters');
    
    if (!registeredInput || !actualInput) return;

    // جلب عدد الناخبين
    const registeredVoters = parseInt(registeredInput.value) || 0;
    const actualVoters = parseInt(actualInput.value) || 0;

    // حساب الأصوات الباطلة = عدد الناخبين الفعليين - إجمالي الأصوات الصحيحة
    const invalidVotes = (actualVoters > 0 && actualVoters >= totalValidVotes) ? actualVoters - totalValidVotes : 0;

    // حساب الممتنعين عن التصويت = عدد الناخبين في الكشف - عدد الناخبين الفعليين
    const abstained = (registeredVoters > 0 && registeredVoters >= actualVoters) ? registeredVoters - actualVoters : 0;

    // تحديث العرض
    const totalListsEl = document.getElementById('totalLists');
    const totalVotesEl = document.getElementById('totalListVotes');
    const invalidVotesEl = document.getElementById('listInvalidVotes');
    const abstainedEl = document.getElementById('listAbstained');

    if (totalListsEl) totalListsEl.textContent = totalLists;
    if (totalVotesEl) totalVotesEl.textContent = totalValidVotes;
    if (invalidVotesEl) invalidVotesEl.textContent = invalidVotes;
    if (abstainedEl) abstainedEl.textContent = abstained;

    // حفظ البيانات في LocalStorage
    localStorage.setItem('listVotersData', JSON.stringify({
        registered: registeredVoters,
        actual: actualVoters
    }));
}

/**
 * دالة لفرز نتائج القوائم
 */
function sortListResults() {
    const lists = getLists();
    const totalVotes = lists.reduce((sum, l) => sum + l.votes, 0);

    if (totalVotes === 0) {
        showAlert('لم يتم تسجيل أي أصوات بعد! ⚠️', 'warning');
        return;
    }

    const sortedLists = [...lists].sort((a, b) => b.votes - a.votes);
    displayListResults(sortedLists, totalVotes);

    const resultsSection = document.getElementById('listResultsSection');
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * دالة لعرض نتائج القوائم
 */
function displayListResults(sortedLists, totalVotes) {
    const container = document.getElementById('listResultsContainer');
    
    let tableHTML = `
        <table class="results-table">
            <thead>
                <tr>
                    <th>الترتيب</th>
                    <th>اسم القائمة</th>
                    <th>عدد الأصوات</th>
                    <th>النسبة المئوية</th>
                    <th>التمثيل البياني</th>
                </tr>
            </thead>
            <tbody>
    `;

    sortedLists.forEach((list, index) => {
        const percentage = ((list.votes / totalVotes) * 100).toFixed(2);
        const isWinner = index === 0 && list.votes > 0;
        const rank = index + 1;
        const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank;

        tableHTML += `
            <tr class="${isWinner ? 'winner-row' : ''}">
                <td class="rank-cell">${medal}</td>
                <td class="name-cell">${list.name}</td>
                <td class="votes-cell">${list.votes}</td>
                <td class="percentage-cell">${percentage}%</td>
                <td class="progress-cell">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${percentage}%"></div>
                    </div>
                </td>
            </tr>
        `;
    });

    tableHTML += `
            </tbody>
        </table>
    `;

    container.innerHTML = tableHTML;
}

// ==================== رسائل التنبيه ====================

/**
 * دالة لإظهار رسائل التنبيه
 */
function showAlert(message, type = 'warning') {
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) {
        existingAlert.remove();
    }

    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;

    const addSection = document.querySelector('.add-section');
    if (addSection) {
        addSection.insertAdjacentElement('afterend', alert);

        setTimeout(() => {
            alert.style.opacity = '0';
            setTimeout(() => alert.remove(), 300);
        }, 3000);
    }
}

// ==================== التهيئة الأولية ====================

window.onload = function() {
    // تحميل الوضع المحفوظ
    loadTheme();
    
    // التحقق من تسجيل الدخول
    checkLogin();
    
    // إضافة تأثير الظهور للبطاقات في الصفحة الرئيسية
    const cards = document.querySelectorAll('.category-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });

    // إضافة مرشح عند الضغط على Enter
    const candidateInput = document.getElementById('candidateName');
    if (candidateInput) {
        candidateInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addCandidate();
            }
        });
    }

    // إضافة قائمة عند الضغط على Enter
    const listInput = document.getElementById('listName');
    if (listInput) {
        listInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addList();
            }
        });
    }
    
    // تسجيل الدخول عند الضغط على Enter
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                login();
            }
        });
    }
};
