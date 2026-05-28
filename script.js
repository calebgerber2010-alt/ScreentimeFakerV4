<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Data</title>
    <style>
        * { box-sizing: border-box; }
        html, body {
            min-height: 100%; margin: 0;
            font-family: -apple-system, 'SF Pro Display', Arial, sans-serif;
            background: #f2f2f7; color: #000; overflow-x: hidden;
        }

        /* Nav */
        .navbar {
            background: rgba(242,242,247,0.94);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border-bottom: 0.5px solid #c6c6c8;
            height: 44px;
            display: flex; align-items: center; justify-content: center;
            position: sticky; top: 0; z-index: 100;
        }
        .navbar-back {
            position: absolute; left: 8px;
            display: flex; align-items: center;
            color: #007aff; font-size: 17px;
            text-decoration: none; gap: 4px;
        }
        .navbar-back svg { width: 10px; height: 18px; }
        .navbar-title { font-size: 17px; font-weight: 600; letter-spacing: -0.4px; }

        /* Groups */
        .group-header {
            font-size: 13px; color: #8e8e93;
            text-transform: uppercase; letter-spacing: 0.3px;
            margin: 24px 16px 8px; padding-left: 4px;
        }
        .group-card {
            background: #fff; border-radius: 12px;
            margin: 0 16px; overflow: hidden;
        }
        .group-row {
            display: flex; align-items: center;
            padding: 12px 16px;
            border-bottom: 0.5px solid #e5e5ea;
            min-height: 44px;
        }
        .group-row:last-child { border-bottom: none; }
        .row-label { font-size: 17px; color: #000; flex: 1; }

        input[type="text"], input[type="number"] {
            background: transparent; border: none; outline: none;
            color: #8e8e93; font-size: 17px;
            text-align: right; font-family: inherit; width: 160px;
        }
        input:focus { color: #000; }

        /* Day rows */
        .day-row {
            display: flex; align-items: center;
            padding: 12px 16px;
            border-bottom: 0.5px solid #e5e5ea;
            cursor: pointer; text-decoration: none;
            -webkit-tap-highlight-color: transparent;
            background: #fff;
        }
        .day-row:first-child { border-radius: 12px 12px 0 0; }
        .day-row:last-child  { border-radius: 0 0 12px 12px; border-bottom: none; }
        .day-row:active { background: #f2f2f7; }
        .day-name { font-size: 17px; color: #000; flex: 1; }
        .day-total { font-size: 16px; color: #8e8e93; margin-right: 4px; }
        .chevron   { color: #c7c7cc; font-size: 16px; }

        /* Day chip strip */
        .day-chips {
            display: flex; gap: 8px;
            overflow-x: auto; padding: 4px 0;
            scrollbar-width: none;
        }
        .day-chips::-webkit-scrollbar { display: none; }
        .chip {
            flex-shrink: 0; padding: 7px 14px;
            border-radius: 20px; font-size: 14px; font-weight: 500;
            border: none; cursor: pointer; font-family: inherit;
            transition: background 0.15s, color 0.15s;
        }
        .chip.active   { background: #007aff; color: #fff; }
        .chip.inactive { background: #e5e5ea; color: #3c3c43; }

        /* App items */
        .app-item {
            background: #fff;
            padding: 10px 16px;
            display: flex; align-items: center; gap: 12px;
            border-bottom: 0.5px solid #e5e5ea;
        }
        .app-item:first-child { border-radius: 8px 8px 0 0; }
        .app-item:last-child  { border-radius: 0 0 8px 8px; border-bottom: none; }
        .emoji-btn {
            width: 36px; height: 36px; border-radius: 9px;
            border: none; font-size: 18px;
            display: flex; align-items: center; justify-content: center;
            cursor: pointer; flex-shrink: 0;
        }
        .app-inputs { flex: 1; display: flex; flex-direction: column; gap: 2px; }
        .app-name-inp {
            background: transparent; border: none; outline: none;
            color: #000; font-size: 15px; font-family: inherit; width: 100%;
        }
        .app-min-row { display: flex; align-items: center; gap: 6px; }
        .app-min-inp {
            background: transparent; border: none; outline: none;
            color: #8e8e93; font-size: 13px; font-family: inherit; width: 60px;
        }
        .app-min-lbl { font-size: 13px; color: #8e8e93; }
        .app-del {
            background: #ff3b30; color: #fff; border: none;
            width: 26px; height: 26px; border-radius: 50%;
            font-size: 18px; line-height: 1; cursor: pointer; flex-shrink: 0;
            display: flex; align-items: center; justify-content: center;
        }
        .add-btn {
            background: #fff; border: none;
            padding: 12px 16px; width: 100%;
            border-radius: 12px; margin-top: 8px;
            font-size: 17px; color: #007aff;
            cursor: pointer; text-align: left;
            font-family: inherit;
        }
        .add-btn:active { opacity: 0.6; }

        /* Limit item */
        .limit-item {
            background: #fff;
            padding: 10px 16px;
            display: flex; align-items: center; gap: 10px;
            border-bottom: 0.5px solid #e5e5ea;
        }
        .limit-item:first-child { border-radius: 8px 8px 0 0; }
        .limit-item:last-child  { border-radius: 0 0 8px 8px; border-bottom: none; }
        .limit-name-inp {
            flex: 1; background: transparent; border: none; outline: none;
            color: #000; font-size: 15px; font-family: inherit;
        }
        .limit-min-inp {
            width: 56px; background: transparent; border: none; outline: none;
            color: #8e8e93; font-size: 14px; font-family: inherit; text-align: right;
        }
        .lbl-sm { font-size: 13px; color: #8e8e93; }

        /* Textarea */
        textarea {
            width: 100%; background: transparent;
            border: 0.5px solid #c6c6c8; border-radius: 8px;
            color: #000; font-size: 13px; padding: 8px;
            font-family: inherit; resize: vertical; outline: none;
        }
        textarea::placeholder { color: #8e8e93; }

        /* Buttons */
        .btn-row { margin: 24px 16px 40px; display: flex; flex-direction: column; gap: 12px; }
        .btn-save {
            width: 100%; padding: 15px; border: none; border-radius: 12px;
            font-size: 17px; font-weight: 600; cursor: pointer; font-family: inherit;
            background: #007aff; color: #fff;
        }
        .btn-save:active { opacity: 0.75; }
        .btn-clear {
            width: 100%; padding: 15px; border: none; border-radius: 12px;
            font-size: 17px; font-weight: 400; cursor: pointer; font-family: inherit;
            background: #fff; color: #ff3b30;
        }
        .btn-clear:active { opacity: 0.75; }
    </style>
</head>
<body>
    <div class="navbar">
        <a href="index.html" class="navbar-back">
            <svg viewBox="0 0 10 18" fill="none"><path d="M9 1L1 9l8 8" stroke="#007aff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            Back
        </a>
        <div class="navbar-title">Edit Data</div>
    </div>

    <!-- Phone name -->
    <div class="group-header">Device</div>
    <div class="group-card">
        <div class="group-row">
            <div class="row-label">Phone Name</div>
            <input type="text" id="phone-name" placeholder="Apple iPhone">
        </div>
    </div>

    <!-- Weekly usage -->
    <div class="group-header">Weekly Usage (minutes)</div>
    <div style="margin:0 16px; border-radius:12px; overflow:hidden;">
        <a class="day-row" href="edit-day.html?day=Sunday">   <span class="day-name">Sunday</span>   <span><span class="day-total" id="total-Sunday"></span><span class="chevron">›</span></span></a>
        <a class="day-row" href="edit-day.html?day=Monday">   <span class="day-name">Monday</span>   <span><span class="day-total" id="total-Monday"></span><span class="chevron">›</span></span></a>
        <a class="day-row" href="edit-day.html?day=Tuesday">  <span class="day-name">Tuesday</span>  <span><span class="day-total" id="total-Tuesday"></span><span class="chevron">›</span></span></a>
        <a class="day-row" href="edit-day.html?day=Wednesday"><span class="day-name">Wednesday</span><span><span class="day-total" id="total-Wednesday"></span><span class="chevron">›</span></span></a>
        <a class="day-row" href="edit-day.html?day=Thursday"> <span class="day-name">Thursday</span> <span><span class="day-total" id="total-Thursday"></span><span class="chevron">›</span></span></a>
        <a class="day-row" href="edit-day.html?day=Friday">   <span class="day-name">Friday</span>   <span><span class="day-total" id="total-Friday"></span><span class="chevron">›</span></span></a>
        <a class="day-row" href="edit-day.html?day=Saturday"> <span class="day-name">Saturday</span> <span><span class="day-total" id="total-Saturday"></span><span class="chevron">›</span></span></a>
    </div>

    <!-- App Limits -->
    <div class="group-header">App Limits (e.g. YouTube)</div>
    <div id="limits-list" style="margin:0 16px;"></div>
    <button class="add-btn" onclick="addLimit()">+ Add Limit</button>

    <!-- Day selector -->
    <div class="group-header">Day for apps / pickups / notifications</div>
    <div style="margin:0 16px;">
        <div class="day-chips" id="day-chips">
            <button class="chip active" data-day="Sunday">Sun</button>
            <button class="chip inactive" data-day="Monday">Mon</button>
            <button class="chip inactive" data-day="Tuesday">Tue</button>
            <button class="chip inactive" data-day="Wednesday">Wed</button>
            <button class="chip inactive" data-day="Thursday">Thu</button>
            <button class="chip inactive" data-day="Friday">Fri</button>
            <button class="chip inactive" data-day="Saturday">Sat</button>
        </div>
    </div>

    <!-- Most Used Apps -->
    <div class="group-header">Most Used Apps</div>
    <div id="apps-list" style="margin:0 16px;border-radius:12px;overflow:hidden;"></div>
    <button class="add-btn" onclick="addApp()">+ Add App</button>

    <!-- Pickups -->
    <div class="group-header">Pickups</div>
    <div class="group-card">
        <div class="group-row">
            <div class="row-label">Total Pickups</div>
            <input type="number" id="pickups-total" value="0" min="0" style="width:80px;text-align:right;">
        </div>
        <div class="group-row">
            <div class="row-label">First Pickup</div>
            <input type="text" id="pickups-first" placeholder="06:33" style="width:90px;text-align:right;">
        </div>
        <div class="group-row" style="flex-direction:column;align-items:flex-start;gap:8px;">
            <div class="row-label" style="font-size:14px;color:#8e8e93;">Hourly distribution (24 values, comma-separated)</div>
            <textarea id="pickups-hourly" rows="2" placeholder="0,0,0,0,0,2,5,4,3,2,3,4,5,6,4,3,5,7,8,6,5,4,3,2"></textarea>
        </div>
        <div style="padding:12px 16px;border-top:0.5px solid #e5e5ea;">
            <div style="font-size:13px;color:#8e8e93;text-transform:uppercase;letter-spacing:0.3px;margin-bottom:8px;">First Used After Pickup</div>
            <div id="pickup-apps-list" style="border-radius:8px;overflow:hidden;"></div>
            <button class="add-btn" onclick="addPickupApp()" style="border-radius:8px;margin-top:8px;padding:10px 16px;">+ Add Pickup App</button>
        </div>
    </div>

    <!-- Notifications -->
    <div class="group-header">Notifications</div>
    <div class="group-card">
        <div class="group-row">
            <div class="row-label">Total Notifications</div>
            <input type="number" id="notifs-total" value="0" min="0" style="width:80px;text-align:right;">
        </div>
        <div class="group-row" style="flex-direction:column;align-items:flex-start;gap:8px;">
            <div class="row-label" style="font-size:14px;color:#8e8e93;">Hourly (24 values, comma-separated)</div>
            <textarea id="notifs-hourly" rows="2" placeholder="0,0,0,1,0,3,5,4,3,2,8,6,5,26,4,3,5,7,8,6,5,4,3,2"></textarea>
        </div>
        <div style="padding:12px 16px;border-top:0.5px solid #e5e5ea;">
            <div style="font-size:13px;color:#8e8e93;text-transform:uppercase;letter-spacing:0.3px;margin-bottom:8px;">Notification Apps</div>
            <div id="notif-apps-list" style="border-radius:8px;overflow:hidden;"></div>
            <button class="add-btn" onclick="addNotifApp()" style="border-radius:8px;margin-top:8px;padding:10px 16px;">+ Add Notification App</button>
        </div>
    </div>

    <div class="btn-row">
        <button class="btn-save" onclick="saveAllData()">Save All Changes</button>
        <button class="btn-clear" onclick="clearAllData()">Clear All Data</button>
    </div>

    <script src="./script.js"></script>
    <script>
        const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
        const APP_COLORS = ['#e8184d','#1c9be6','#34c759','#ff9500','#5e5ce6','#ff375f','#30b0c7','#ff6b6b','#4ecdc4','#636366'];
        const APP_EMOJIS = ['📱','📸','🎮','💬','🎵','📺','🌐','📧','🗺️','💰','🛍','📰','🎨','🏃','✈️'];

        let selectedDay = DAYS[new Date().getDay()];

        // Day chips
        document.getElementById('day-chips').addEventListener('click', function(e) {
            const chip = e.target.closest('.chip');
            if (!chip) return;
            document.querySelectorAll('.chip').forEach(c => { c.className = 'chip inactive'; });
            chip.className = 'chip active';
            selectedDay = chip.dataset.day;
            loadDayApps(); loadPickups(); loadNotifs();
        });

        // Render an app item row
        function renderAppItem(app, idx, listId) {
            const div = document.createElement('div');
            div.className = 'app-item';
            const unit = listId==='apps-list' ? 'min' : listId==='pickup-apps-list' ? 'pickups' : 'notifs';
            div.innerHTML = `
                <button class="emoji-btn" style="background:${app.color||APP_COLORS[0]};" onclick="cycleColor(this)">${app.emoji||'📱'}</button>
                <div class="app-inputs">
                    <input class="app-name-inp" type="text" placeholder="App name" value="${app.name||''}">
                    <div class="app-min-row">
                        <input class="app-min-inp" type="number" placeholder="0" min="0" value="${app.minutes||app.count||0}">
                        <span class="app-min-lbl">${unit}</span>
                    </div>
                </div>
                <button class="app-del" onclick="this.closest('.app-item').remove()">×</button>`;
            return div;
        }

        function cycleColor(btn) {
            const cur = APP_COLORS.indexOf(btn.style.background);
            const next = (cur + 1) % APP_COLORS.length;
            btn.style.background = APP_COLORS[next];
            btn.textContent = APP_EMOJIS[next];
        }

        function addApp() {
            const list = document.getElementById('apps-list');
            list.appendChild(renderAppItem({color:APP_COLORS[list.children.length%APP_COLORS.length],emoji:'📱'}, list.children.length, 'apps-list'));
        }
        function addPickupApp() {
            const list = document.getElementById('pickup-apps-list');
            list.appendChild(renderAppItem({color:APP_COLORS[list.children.length%APP_COLORS.length],emoji:'📱'}, list.children.length, 'pickup-apps-list'));
        }
        function addNotifApp() {
            const list = document.getElementById('notif-apps-list');
            list.appendChild(renderAppItem({color:APP_COLORS[list.children.length%APP_COLORS.length],emoji:'📱'}, list.children.length, 'notif-apps-list'));
        }

        function getAppsFromList(listId) {
            return Array.from(document.getElementById(listId).querySelectorAll('.app-item')).map(item => ({
                name: item.querySelector('.app-name-inp').value.trim(),
                minutes: parseInt(item.querySelector('.app-min-inp').value)||0,
                count: parseInt(item.querySelector('.app-min-inp').value)||0,
                color: item.querySelector('.emoji-btn').style.background,
                emoji: item.querySelector('.emoji-btn').textContent
            })).filter(a => a.name);
        }

        function loadDayApps() {
            const list = document.getElementById('apps-list');
            list.innerHTML = '';
            getAppsForDay(selectedDay).forEach((app,i) => list.appendChild(renderAppItem(app,i,'apps-list')));
        }
        function loadPickups() {
            const d = getPickupsForDay(selectedDay);
            document.getElementById('pickups-total').value = d.total||0;
            document.getElementById('pickups-first').value = d.firstPickup||'';
            document.getElementById('pickups-hourly').value = (d.hourly||[]).join(',');
            const pl = document.getElementById('pickup-apps-list'); pl.innerHTML='';
            (d.apps||[]).forEach((a,i)=>pl.appendChild(renderAppItem(a,i,'pickup-apps-list')));
        }
        function loadNotifs() {
            const d = getNotificationsForDay(selectedDay);
            document.getElementById('notifs-total').value = d.total||0;
            document.getElementById('notifs-hourly').value = (d.hourly||[]).join(',');
            const nl = document.getElementById('notif-apps-list'); nl.innerHTML='';
            (d.apps||[]).forEach((a,i)=>nl.appendChild(renderAppItem(a,i,'notif-apps-list')));
        }

        // Limits
        function addLimit() {
            const list = document.getElementById('limits-list');
            const div = document.createElement('div');
            div.className = 'limit-item';
            div.innerHTML = `
                <input class="limit-name-inp" type="text" placeholder="App name (e.g. YouTube)">
                <span class="lbl-sm">Limit</span>
                <input class="limit-min-inp" type="number" placeholder="45" min="1">
                <span class="lbl-sm">min</span>
                <button class="app-del" onclick="this.closest('.limit-item').remove()">×</button>`;
            list.appendChild(div);
        }

        function loadLimits() {
            const list = document.getElementById('limits-list');
            list.innerHTML = '';
            getLimitsData().forEach(l => {
                const div = document.createElement('div');
                div.className = 'limit-item';
                div.innerHTML = `
                    <input class="limit-name-inp" type="text" value="${l.name}" placeholder="App name">
                    <span class="lbl-sm">Limit</span>
                    <input class="limit-min-inp" type="number" value="${l.minutes}" placeholder="45" min="1">
                    <span class="lbl-sm">min</span>
                    <button class="app-del" onclick="this.closest('.limit-item').remove()">×</button>`;
                list.appendChild(div);
            });
        }

        // ── Save — also fires BroadcastChannel so index.html can update chart live ──
        function saveAllData() {
            // Phone name
            const nameVal = document.getElementById('phone-name').value.trim() || 'Apple iPhone';
            localStorage.setItem('phoneName', nameVal);

            // Apps for selected day
            saveAppsForDay(selectedDay, getAppsFromList('apps-list'));

            // Limits
            const limits = Array.from(document.querySelectorAll('#limits-list .limit-item')).map(item => ({
                name: item.querySelector('.limit-name-inp').value.trim(),
                minutes: parseInt(item.querySelector('.limit-min-inp').value)||0
            })).filter(l => l.name && l.minutes > 0);
            saveLimitsData(limits);

            // Pickups
            const hourly = document.getElementById('pickups-hourly').value.split(',').map(v=>parseInt(v.trim())||0).slice(0,24);
            savePickupsForDay(selectedDay, {
                total: parseInt(document.getElementById('pickups-total').value)||0,
                firstPickup: document.getElementById('pickups-first').value.trim(),
                hourly,
                apps: getAppsFromList('pickup-apps-list')
            });

            // Notifications
            const nHourly = document.getElementById('notifs-hourly').value.split(',').map(v=>parseInt(v.trim())||0).slice(0,24);
            saveNotificationsForDay(selectedDay, {
                total: parseInt(document.getElementById('notifs-total').value)||0,
                hourly: nHourly,
                apps: getAppsFromList('notif-apps-list')
            });

            // ── Notify index.html to refresh chart (BroadcastChannel) ──
            try {
                const bc = new BroadcastChannel('stf-refresh');
                bc.postMessage('refresh');
                bc.close();
            } catch(e){}

            showToast('Saved!');

            // Update day totals display
            DAYS.forEach(day => {
                const total = parseInt(localStorage.getItem(day+'Total'))||0;
                const el = document.getElementById('total-'+day);
                if (el && total > 0) el.textContent = formatTime(total) + ' ';
                else if (el) el.textContent = '';
            });
        }

        window.onload = function() {
            loadData();
            // Phone name
            document.getElementById('phone-name').value = localStorage.getItem('phoneName') || 'Apple iPhone';

            // Day totals
            DAYS.forEach(day => {
                const total = parseInt(localStorage.getItem(day+'Total'))||0;
                const el = document.getElementById('total-'+day);
                if (el && total > 0) el.textContent = formatTime(total) + ' ';
            });

            // Set today chip active
            const todayName = DAYS[new Date().getDay()];
            selectedDay = todayName;
            document.querySelectorAll('.chip').forEach(c => {
                c.className = c.dataset.day === todayName ? 'chip active' : 'chip inactive';
            });

            loadLimits();
            loadDayApps();
            loadPickups();
            loadNotifs();
        };
    </script>
</body>
</html>
