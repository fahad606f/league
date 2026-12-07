<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>كود ادمن5 | الرئيسية | دوري الأبطال</title>
    <script>
        document.write('<script src="data.js?v=' + Date.now() + '"><\/script>');
    </script>
    <style>
        :root {
            --bg-color: #1a233a; 
            --card-bg: rgba(36, 52, 86, 0.9); 
            --score-bg: #465f9a; 
            --finished-bg: #1c2742; 
            --text-main: #ffffff;
            --text-muted: #c5d2ee; 
            --gold: #FFD700;
            --green: #4CAF50;
            --red: #f44336;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: var(--bg-color);
            color: var(--text-main);
            margin: 0; padding: 15px; text-align: center;
        }

        /* الإعلانات */
        #ad-banner {
            background: linear-gradient(90deg, #ff8a00, #e52e71);
            color: white; padding: 12px; border-radius: 12px; font-weight: bold; font-size: 16px;
            overflow: hidden; white-space: nowrap; margin-bottom: 20px; display: none;
        }
        .marquee { 
            display: inline-block; 
            animation: marquee 25s linear infinite; 
        }
        @keyframes marquee { 
            0% { transform: translateX(-100%); } 
            100% { transform: translateX(100%); } 
        }

        /* الصناديق الأساسية */
        .styled-box {
            background-color: var(--card-bg);
            border-radius: 16px;
            padding: 12px 18px;
            margin: 0 auto 8px auto;
            max-width: 80%;
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }
        .styled-box.finished-box {
            background-color: var(--finished-bg);
            opacity: 0.85;
        }
        .styled-box.generated-box {
            border: 1px dashed var(--gold);
            background-color: rgba(45, 65, 105, 0.8);
        }

        .box-header {
            display: flex; justify-content: space-between; align-items: center;
            font-size: 15px; color: var(--text-muted); margin-bottom: 6px; font-weight: bold;
        }
        .box-divider {
            border: 0; height: 1px; background: rgba(255, 255, 255, 0.15); margin-bottom: 8px;
        }
        .box-content {
            display: flex; justify-content: space-between; align-items: center;
            font-weight: bold; font-size: 17px;
        }
        
        .section-main-title {
            color: var(--gold);
            font-size: 19px;
            font-weight: bold;
            text-align: right;
            max-width: 80%;
            margin: 20px auto 10px auto;
        }
        
        .score-container {
            display: flex; align-items: center; gap: 10px;
            color: var(--text-muted); font-size: 14px;
        }
        .score-box {
            background-color: var(--score-bg); padding: 5px 12px;
            border-radius: 10px; color: var(--text-main); font-size: 17px;
        }

        /* بطاقة أفضل لاعب MVP */
        .mvp-card {
            background-color: var(--card-bg);
            border-radius: 16px;
            padding: 15px;
            margin: 15px auto;
            max-width: 60%;
            border: 1px solid var(--gold);
            box-shadow: 0 4px 10px rgba(0,0,0,0.4);
        }
        .mvp-title { font-size: 14px; margin-bottom: 5px; color: var(--gold); font-weight: bold; }
        
        .mvp-avatar-container {
            position: relative;
            display: inline-block;
            margin: 15px auto 5px auto;
        }
        
        .crown-icon {
            position: absolute;
            top: -48px;
            left: -48px;
            transform: rotate(-30deg);
            font-size: 75px;
            z-index: 0;
            filter: drop-shadow(0 2px 5px rgba(0,0,0,0.5));
        }

        .mvp-img-wrapper {
            position: relative; 
            width: 110px; height: 110px;
            border-radius: 50%; 
            border: 3px solid var(--gold); 
            overflow: hidden;
            z-index: 1;
            background-color: var(--card-bg);
        }
        .mvp-img-wrapper img { width: 100%; height: 100%; object-fit: cover; }
        .mvp-img-wrapper::after {
            content: ""; position: absolute; top: 0; left: -100%;
            width: 50%; height: 100%; background: rgba(255,255,255,0.4);
            transform: skewX(-20deg); animation: shine 3s infinite;
        }
        @keyframes shine { 100% { left: 200%; } }
        
        #mvp-name { font-size: 18px; margin-top: 10px; font-weight: bold; color: var(--gold); }

        .winner { color: var(--green); }
        .loser { text-decoration: line-through; color: var(--red); }
        .team-name { flex: 1; text-align: center; }
        .team-right { text-align: right; }
        .team-left { text-align: left; }

        /* إحصائيات اللاعبين */
        .player-stat-row {
            display: flex; justify-content: space-between; align-items: center;
            padding: 6px 0;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08); font-size: 17px;
            font-weight: bold;
        }
        .player-stat-row:last-child { border-bottom: none; }
        
        .player-info {
            display: flex; align-items: center; gap: 12px;
        }
        
        .rank-box {
            min-width: 26px;
            height: 26px;
            background-color: rgba(0, 0, 0, 0.3);
            color: var(--gold);
            border-radius: 6px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 13px;
            font-weight: bold;
        }

        img.player-icon { 
            width: 50px; height: 50px;
            border-radius: 50%; object-fit: cover; 
            border: 2px solid var(--gold); 
        }

        .nav-buttons { margin-bottom: 15px; }
        .nav-buttons a {
            display: inline-block; padding: 10px 20px; background: var(--score-bg); color: white;
            text-decoration: none; border-radius: 10px; margin: 5px; border: 1px solid rgba(255,255,255,0.15);
            font-family: inherit; font-size: 14px; font-weight: bold;
        }

        /* زر التبديل */
        .toggle-btn {
            background: linear-gradient(135deg, #FFD700, #ff9900);
            color: #1c2742;
            border: none;
            padding: 6px 16px;
            border-radius: 20px;
            font-weight: bold;
            font-size: 13px;
            cursor: pointer;
            box-shadow: 0 3px 8px rgba(0,0,0,0.3);
            font-family: inherit;
        }

        /* عداد النهائي: الأرقام فقط */
        .final-countdown-box {
            background: #222c3d;
            border: 2px solid var(--gold);
            border-radius: 18px;
            padding: 18px 16px;
            margin: 0 auto 14px auto;
            max-width: 80%;
            box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
        }
        .final-countdown-title {
            color: var(--gold);
            font-size: 18px;
            font-weight: bold;
            margin-bottom: 14px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
        }
        .countdown-line-wrap {
            background: #273142;
            border: 1.5px solid #d4af37;
            border-radius: 14px;
            padding: 16px 12px;
            max-width: 440px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            direction: ltr;
        }
        .countdown-slot {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-width: 58px;
        }
        .countdown-slot-num {
            color: var(--gold);
            font-size: 30px;
            font-weight: 800;
            line-height: 1.1;
            font-variant-numeric: tabular-nums;
        }
        .countdown-colon {
            color: var(--gold);
            font-size: 28px;
            font-weight: 800;
            line-height: 1.1;
        }

        /* الشجرة المصغرة */
        .bracket-scroll-wrapper {
            width: 100%;
            overflow-x: auto;
            padding-bottom: 10px;
            -webkit-overflow-scrolling: touch;
        }

        .bracket-master-container {
            position: relative;
            background: linear-gradient(135deg, #162238 0%, #243456 50%, #162238 100%);
            border-radius: 14px;
            padding: 12px 8px;
            margin: 0 auto;
            min-width: 550px;
            overflow: hidden;
            border: 1px solid rgba(255,215,0,0.25);
            box-shadow: 0 6px 20px rgba(0,0,0,0.5);
        }

        .bracket-master-container::before {
            content: "🏆";
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 160px;
            opacity: 0.04;
            z-index: 0;
            pointer-events: none;
        }

        .tree-columns-flex {
            position: relative;
            z-index: 1;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 8px;
        }

        .tree-round-col {
            display: flex;
            flex-direction: column;
            gap: 6px;
            flex: 1;
        }

        .mini-node-card {
            background: rgba(30, 45, 75, 0.95);
            border: 1px solid rgba(255, 255, 255, 0.15);
            border-radius: 6px;
            padding: 3px 5px;
            font-size: 9.5px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.3);
        }

        .mini-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-weight: bold;
            margin: 1px 0;
        }

        .mini-team-txt {
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 55px;
        }

        .mini-score-badge {
            background: var(--score-bg);
            padding: 0px 3px;
            border-radius: 3px;
            font-size: 9px;
            min-width: 14px;
            text-align: center;
        }

        .hub-trophy-title {
            color: var(--gold);
            font-size: 11px;
            font-weight: bold;
            text-shadow: 0 2px 4px rgba(0,0,0,0.5);
            background: rgba(0,0,0,0.3);
            padding: 2px 6px;
            border-radius: 8px;
            border: 1px solid rgba(255,215,0,0.3);
            margin-bottom: 4px;
            text-align: center;
        }
    </style>
</head>
<body>

    <div id="ad-banner"><div class="marquee" id="ad-text"></div></div>

    <div class="nav-buttons">
        <a href="league.html">📊 إحصائيات اللاعبين</a>
        <a href="history.html">🏆 السجل الشرفي</a>
    </div>

    <!-- بطاقة أفضل لاعب MVP -->
    <div class="mvp-card">
        <div class="mvp-title">🌟 نجم الجولة</div>
        <div class="mvp-avatar-container">
            <div class="crown-icon">👑</div>
            <div class="mvp-img-wrapper">
                <img id="mvp-img" src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="MVP">
            </div>
        </div>
        <div id="mvp-name"></div>
    </div>

    <!-- أعلى الهدافين -->
    <div class="styled-box">
        <div class="box-header">
            <span style="font-size: 17px; color: var(--gold); font-weight: bold;">⚽ أعلى الهدافين</span>
            <span>الأهداف</span>
        </div>
        <hr class="box-divider">
        <div id="top-scorers"></div>
    </div>

    <!-- أعلى صناع اللعب -->
    <div class="styled-box">
        <div class="box-header">
            <span style="font-size: 17px; color: var(--gold); font-weight: bold;">🎯 أعلى صناع اللعب</span>
            <span>الصناعة</span>
        </div>
        <hr class="box-divider">
        <div id="top-assists"></div>
    </div>

    <!-- قسم مواجهات الدوري مع زر التبديل -->
    <div id="matches-section-wrapper">
        <div class="section-main-title" style="display: flex; justify-content: space-between; align-items: center;">
            <span>⚔️ مواجهات الدوري</span>
            <div style="margin: 0;">
                <button type="button" class="toggle-btn" id="toggleViewBtn" onclick="toggleViewMode()">🔀 عرض شجري</button>
            </div>
        </div>
        
        <div id="matches-display-area"></div>
    </div>

    <script>
        (function () {
            var DEFAULT_AVATAR = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";
            var isBracketView = false;

            var FALLBACK_DB = {
                settings: {
                    showBanner: false,
                    bannerText: "",
                    leagueEnded: false,
                    showFinalCountdown: true,
                    finalCountdownTarget: ""
                },
                lastMvp: {
                    name: "حسام",
                    image: DEFAULT_AVATAR
                },
                players: [],
                matches: [],
                round2Matches: [],
                semiFinalMatches: [],
                finalMatch: {
                    team1: "ابوخالد + فارس",
                    team2: "فهد + نواف + احمد",
                    status: "pending",
                    score1: 0,
                    score2: 0
                }
            };

            function getActiveDB() {
                if (typeof DB !== "undefined" && DB && typeof DB === "object") {
                    return DB;
                }
                return FALLBACK_DB;
            }

            function getWinnerAndClass(matchObj) {
                if (!matchObj || matchObj.status !== 'finished') {
                    return { winner: null, t1Class: "", t2Class: "" };
                }
                var s1 = Number(matchObj.score1) || 0;
                var s2 = Number(matchObj.score2) || 0;
                if (s1 > s2) {
                    return { winner: matchObj.team1, t1Class: "winner", t2Class: "loser" };
                } else if (s2 > s1) {
                    return { winner: matchObj.team2, t1Class: "loser", t2Class: "winner" };
                }
                return { winner: null, t1Class: "", t2Class: "" };
            }

            function isFinalCountdownEnabled() {
                var activeDB = getActiveDB();
                return Boolean(activeDB && activeDB.settings && activeDB.settings.showFinalCountdown);
            }

            function parseTargetTimestamp(rawTarget) {
                if (rawTarget === undefined || rawTarget === null || rawTarget === "") {
                    return null;
                }
                if (typeof rawTarget === "number" && isFinite(rawTarget)) {
                    return rawTarget < 1e12 ? rawTarget * 1000 : rawTarget;
                }
                var str = String(rawTarget).trim();
                if (!str) return null;
                if (/^\d+$/.test(str)) {
                    var num = Number(str);
                    return num < 1e12 ? num * 1000 : num;
                }
                var normalized = str.replace(" ", "T");
                var parsed = new Date(normalized);
                if (!isNaN(parsed.getTime())) {
                    return parsed.getTime();
                }
                var fallbackParsed = new Date(str);
                if (!isNaN(fallbackParsed.getTime())) {
                    return fallbackParsed.getTime();
                }
                return null;
            }

            function getFinalCountdownTargetTimestamp() {
                var activeDB = getActiveDB();
                var settings = (activeDB && activeDB.settings) ? activeDB.settings : {};
                var rawTarget =
                    settings.finalCountdownTarget ||
                    settings.finalMatchDate ||
                    settings.finalDate ||
                    settings.countdownTarget ||
                    "";
                return parseTargetTimestamp(rawTarget);
            }

            function renderFinalCountdownHtml() {
                if (!isFinalCountdownEnabled()) return "";
                return (
                    '<div id="final-countdown-wrapper" class="final-countdown-box">' +
                        '<div class="final-countdown-title">⏳ العد التنازلي للمباراة النهائية</div>' +
                        '<div class="countdown-line-wrap">' +
                            '<div class="countdown-slot">' +
                                '<div class="countdown-slot-num" id="cd-days">00</div>' +
                            '</div>' +
                            '<div class="countdown-colon">:</div>' +
                            '<div class="countdown-slot">' +
                                '<div class="countdown-slot-num" id="cd-hours">00</div>' +
                            '</div>' +
                            '<div class="countdown-colon">:</div>' +
                            '<div class="countdown-slot">' +
                                '<div class="countdown-slot-num" id="cd-minutes">00</div>' +
                            '</div>' +
                            '<div class="countdown-colon">:</div>' +
                            '<div class="countdown-slot">' +
                                '<div class="countdown-slot-num" id="cd-seconds">00</div>' +
                            '</div>' +
                        '</div>' +
                    '</div>'
                );
            }

            function updateFinalCountdownTick() {
                try {
                    var daysEl = document.getElementById('cd-days');
                    var hoursEl = document.getElementById('cd-hours');
                    var minutesEl = document.getElementById('cd-minutes');
                    var secondsEl = document.getElementById('cd-seconds');
                    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

                    var targetTime = getFinalCountdownTargetTimestamp();
                    var diff = (targetTime !== null) ? (targetTime - Date.now()) : 0;
                    if (!isFinite(diff) || diff < 0) {
                        diff = 0;
                    }

                    var totalSeconds = Math.floor(diff / 1000);
                    var days = Math.floor(totalSeconds / 86400);
                    var hours = Math.floor((totalSeconds % 86400) / 3600);
                    var minutes = Math.floor((totalSeconds % 3600) / 60);
                    var seconds = totalSeconds % 60;

                    daysEl.innerText = String(days).padStart(2, '0');
                    hoursEl.innerText = String(hours).padStart(2, '0');
                    minutesEl.innerText = String(minutes).padStart(2, '0');
                    secondsEl.innerText = String(seconds).padStart(2, '0');
                } catch (e) {}
            }

            function renderStatsAndMvp(activeDB) {
                try {
                    if (!activeDB) return;

                    if (activeDB.settings && activeDB.settings.showBanner) {
                        var bannerEl = document.getElementById('ad-banner');
                        var adTextEl = document.getElementById('ad-text');
                        if (bannerEl) bannerEl.style.display = 'block';
                        if (adTextEl) adTextEl.innerText = activeDB.settings.bannerText || "";
                    }

                    var selectedMvpName = (activeDB.lastMvp && activeDB.lastMvp.name) ? String(activeDB.lastMvp.name).trim() : "";

                    var mvpPlayer = null;
                    if (selectedMvpName) {
                        var foundPlayer = Array.isArray(activeDB.players)
                            ? activeDB.players.find(function (p) { return p && p.name && String(p.name).trim() === selectedMvpName; })
                            : null;

                        mvpPlayer = foundPlayer || {
                            name: selectedMvpName,
                            image: (activeDB.lastMvp && activeDB.lastMvp.image) || DEFAULT_AVATAR
                        };
                    } else {
                        var playersWithMvp = Array.isArray(activeDB.players)
                            ? activeDB.players.filter(function (p) { return p && (Number(p.mvps) || 0) > 0; })
                            : [];
                        mvpPlayer = playersWithMvp.length > 0
                            ? playersWithMvp[playersWithMvp.length - 1]
                            : { name: "حسام", image: DEFAULT_AVATAR };
                    }

                    if (mvpPlayer) {
                        var mvpImgEl = document.getElementById('mvp-img');
                        var mvpNameEl = document.getElementById('mvp-name');
                        if (mvpImgEl) mvpImgEl.src = mvpPlayer.image || DEFAULT_AVATAR;
                        if (mvpNameEl) mvpNameEl.innerText = mvpPlayer.name || "";
                    }

                    var players = Array.isArray(activeDB.players) ? activeDB.players.filter(Boolean).slice() : [];

                    var topScorersHtml = "";
                    var topScorers = players.slice().sort(function (a, b) { return (Number(b.goals) || 0) - (Number(a.goals) || 0); }).slice(0, 3);
                    topScorers.forEach(function (p, index) {
                        var rank = index + 1;
                        topScorersHtml +=
                            '<div class="player-stat-row">' +
                                '<div class="player-info">' +
                                    '<div class="rank-box">' + rank + '</div>' +
                                    '<img src="' + (p.image || DEFAULT_AVATAR) + '" class="player-icon" onerror="this.src=\'' + DEFAULT_AVATAR + '\'">' +
                                    '<span>' + (p.name || "") + '</span>' +
                                '</div>' +
                                '<div class="score-box" style="padding: 4px 12px; font-size: 16px;">' + (Number(p.goals) || 0) + '</div>' +
                            '</div>';
                    });
                    var scorersEl = document.getElementById('top-scorers');
                    if (scorersEl) scorersEl.innerHTML = topScorersHtml;

                    var topAssistsHtml = "";
                    var topAssists = players.slice().sort(function (a, b) { return (Number(b.assists) || 0) - (Number(a.assists) || 0); }).slice(0, 3);
                    topAssists.forEach(function (p, index) {
                        var rank = index + 1;
                        topAssistsHtml +=
                            '<div class="player-stat-row">' +
                                '<div class="player-info">' +
                                    '<div class="rank-box">' + rank + '</div>' +
                                    '<img src="' + (p.image || DEFAULT_AVATAR) + '" class="player-icon" onerror="this.src=\'' + DEFAULT_AVATAR + '\'">' +
                                    '<span>' + (p.name || "") + '</span>' +
                                '</div>' +
                                '<div class="score-box" style="padding: 4px 12px; font-size: 16px;">' + (Number(p.assists) || 0) + '</div>' +
                            '</div>';
                    });
                    var assistsEl = document.getElementById('top-assists');
                    if (assistsEl) assistsEl.innerHTML = topAssistsHtml;
                } catch (e) {}
            }

            window.toggleViewMode = function () {
                isBracketView = !isBracketView;
                var btn = document.getElementById('toggleViewBtn');
                if (btn) {
                    btn.innerText = isBracketView ? "📋 عرض الجدول" : "🔀 عرض شجري";
                }
                renderMatchesSection();
            };

            function renderMatchesSection() {
                try {
                    var activeDB = getActiveDB();
                    var displayArea = document.getElementById('matches-display-area');
                    if (!activeDB || !displayArea) return;

                    if (activeDB.settings && activeDB.settings.leagueEnded) {
                        displayArea.innerHTML =
                            '<div class="styled-box" style="padding: 30px 20px; text-align: center; margin-top: 10px;">' +
                                '<div style="color: var(--gold); font-size: 20px; font-weight: bold; line-height: 1.6;">' +
                                    'انتهى الدوري وسيبدأ الدوري الجديد قريباً... ⏳' +
                                '</div>' +
                            '</div>';
                        return;
                    }

                    var round1 = Array.isArray(activeDB.matches) ? activeDB.matches.filter(Boolean) : [];

                    var round2 = [];
                    for (var i = 0; i < round1.length; i += 2) {
                        var m1 = round1[i];
                        var m2 = round1[i + 1];
                        var teamA = getWinnerAndClass(m1).winner || "[متأهل 1]";
                        var teamB = m2 ? (getWinnerAndClass(m2).winner || "[متأهل 2]") : "---";

                        var savedM = (Array.isArray(activeDB.round2Matches) && activeDB.round2Matches[Math.floor(i / 2)]) ? activeDB.round2Matches[Math.floor(i / 2)] : null;
                        round2.push({
                            team1: teamA,
                            team2: teamB,
                            score1: savedM ? (Number(savedM.score1) || 0) : 0,
                            score2: savedM ? (Number(savedM.score2) || 0) : 0,
                            status: savedM ? savedM.status : 'pending'
                        });
                    }

                    var semiFinal = [];
                    var hasCustomSemiFinal = Array.isArray(activeDB.semiFinalMatches) && activeDB.semiFinalMatches.length > 0;
                    var semiFinalCount = hasCustomSemiFinal ? activeDB.semiFinalMatches.length : Math.ceil(round2.length / 2);

                    for (var j = 0; j < semiFinalCount; j++) {
                        var sm1 = round2[j * 2];
                        var sm2 = round2[j * 2 + 1];
                        var autoTeamA = getWinnerAndClass(sm1).winner || "[متأهل دور 2 - 1]";
                        var autoTeamB = sm2 ? (getWinnerAndClass(sm2).winner || "[متأهل دور 2 - 2]") : "---";

                        var savedSM = hasCustomSemiFinal ? activeDB.semiFinalMatches[j] : null;
                        var finalTeamA = (savedSM && savedSM.team1 !== undefined && savedSM.team1 !== "") ? savedSM.team1 : autoTeamA;
                        var finalTeamB = (savedSM && savedSM.team2 !== undefined && savedSM.team2 !== "") ? savedSM.team2 : autoTeamB;

                        semiFinal.push({
                            team1: finalTeamA,
                            team2: finalTeamB,
                            score1: savedSM ? (Number(savedSM.score1) || 0) : 0,
                            score2: savedSM ? (Number(savedSM.score2) || 0) : 0,
                            status: savedSM ? savedSM.status : 'pending'
                        });
                    }

                    var finalTeam1 = semiFinal.length > 0 ? (getWinnerAndClass(semiFinal[0]).winner || "[طرف 1]") : "[طرف 1]";
                    var finalTeam2 = semiFinal.length > 1 ? (getWinnerAndClass(semiFinal[1]).winner || "[طرف 2]") : "[طرف 2]";
                    var savedFinal = (activeDB.finalMatch && typeof activeDB.finalMatch === "object") ? activeDB.finalMatch : {};
                    var finalMatch = {
                        team1: savedFinal.team1 || finalTeam1,
                        team2: savedFinal.team2 || finalTeam2,
                        status: savedFinal.status || 'pending',
                        score1: Number(savedFinal.score1) || 0,
                        score2: Number(savedFinal.score2) || 0
                    };

                    var isRound1Complete = round1.length > 0 && round1.every(function (m) { return m.status === 'finished'; });
                    var isRound2Complete = round2.length > 0 && round2.every(function (m) { return m.status === 'finished'; });
                    var isSemiFinalComplete = semiFinal.length > 0 && semiFinal.every(function (m) { return m.status === 'finished'; });

                    var isAtFinalStage = (isRound1Complete && isRound2Complete && isSemiFinalComplete && finalMatch.status !== 'finished');
                    var countdownBlock = isAtFinalStage ? renderFinalCountdownHtml() : "";

                    if (isBracketView) {
                        var renderCard = function (m, label) {
                            var s1 = m && m.status === 'finished' ? (Number(m.score1) || 0) : '-';
                            var s2 = m && m.status === 'finished' ? (Number(m.score2) || 0) : '-';
                            var res = getWinnerAndClass(m);

                            return (
                                '<div class="mini-node-card">' +
                                    '<div style="font-size: 7.5px; color: var(--text-muted); text-align: center; margin-bottom: 1px;">' + label + '</div>' +
                                    '<div class="mini-row"><span class="mini-team-txt ' + res.t1Class + '">' + (m ? (m.team1 || '---') : '---') + '</span><span class="mini-score-badge">' + s1 + '</span></div>' +
                                    '<div class="mini-row"><span class="mini-team-txt ' + res.t2Class + '">' + (m ? (m.team2 || '---') : '---') + '</span><span class="mini-score-badge">' + s2 + '</span></div>' +
                                '</div>'
                            );
                        };

                        var r1Html = "";
                        round1.forEach(function (m, idx) { r1Html += renderCard(m, "مباراة " + (idx + 1)); });
                        var r2Html = "";
                        round2.forEach(function (m, idx) { r2Html += renderCard(m, "دور 2 - " + (idx + 1)); });
                        var sfHtml = "";
                        semiFinal.forEach(function (m, idx) { sfHtml += renderCard(m, "نصف نهائي " + (idx + 1)); });

                        var finalHtml =
                            '<div class="hub-trophy-title">🏆 بطل الدوري</div>' +
                            renderCard(finalMatch, "النهائي الكبير");

                        var bracketHtml =
                            countdownBlock +
                            '<div class="bracket-scroll-wrapper">' +
                                '<div class="bracket-master-container">' +
                                    '<div style="font-size: 10px; color: var(--gold); margin-bottom: 6px; font-weight: bold; text-align: center;">' +
                                        '📊 مسار الأدوار الشجري (متزامن تلقائياً)' +
                                    '</div>' +
                                    '<div class="tree-columns-flex">' +
                                        '<div class="tree-round-col" style="max-width: 110px;">' +
                                            '<div style="font-size:8px; color:var(--gold); text-align:center; font-weight:bold;">الدور الأول</div>' +
                                            r1Html +
                                        '</div>' +
                                        '<div class="tree-round-col" style="max-width: 100px;">' +
                                            '<div style="font-size:8px; color:var(--gold); text-align:center; font-weight:bold;">الدور الثاني</div>' +
                                            r2Html +
                                        '</div>' +
                                        '<div class="tree-round-col" style="max-width: 120px; justify-content: center;">' +
                                            finalHtml +
                                        '</div>' +
                                        '<div class="tree-round-col" style="max-width: 100px;">' +
                                            '<div style="font-size:8px; color:var(--gold); text-align:center; font-weight:bold;">نصف النهائي</div>' +
                                            (sfHtml || '<div style="font-size:9px;color:var(--text-muted);">---</div>') +
                                        '</div>' +
                                    '</div>' +
                                '</div>' +
                            '</div>';

                        displayArea.innerHTML = bracketHtml;
                        updateFinalCountdownTick();
                    } else {
                        var matchesHtml = "";
                        var globalMatchIndex = 1;

                        if (!isRound1Complete && round1.length > 0) {
                            round1.forEach(function (m) {
                                var t1Class = "", t2Class = "", check1 = "", check2 = "";
                                var score1 = m.status === 'finished' ? (Number(m.score1) || 0) : '0';
                                var score2 = m.status === 'finished' ? (Number(m.score2) || 0) : '0';
                                var boxLabel = m.status === 'finished' ? 'انتهت' : 'مباراة قادمة';
                                var boxClass = m.status === 'finished' ? 'styled-box finished-box' : 'styled-box';

                                var res = getWinnerAndClass(m);
                                if (m.status === "finished") {
                                    t1Class = res.t1Class;
                                    t2Class = res.t2Class;
                                    if (res.t1Class === "winner") check1 = "✅";
                                    if (res.t2Class === "winner") check2 = "✅";
                                }

                                matchesHtml +=
                                    '<div class="' + boxClass + '">' +
                                        '<div class="box-header">' +
                                            '<span>' + boxLabel + ' (الدور الأول)</span>' +
                                            '<span>مباراة رقم ' + (globalMatchIndex++) + '</span>' +
                                        '</div>' +
                                        '<hr class="box-divider">' +
                                        '<div class="box-content">' +
                                            '<div class="team-name team-right ' + t1Class + '">' + check1 + ' ' + (m.team1 || '') + '</div>' +
                                            '<div class="score-container">' +
                                                '<div class="score-box">' + score1 + '</div>' +
                                                '<div>VS</div>' +
                                                '<div class="score-box">' + score2 + '</div>' +
                                            '</div>' +
                                            '<div class="team-name team-left ' + t2Class + '">' + (m.team2 || '') + ' ' + check2 + '</div>' +
                                        '</div>' +
                                    '</div>';
                            });
                        } else if (round2.length > 0 && !isRound2Complete) {
                            round2.forEach(function (m) {
                                var t1Class = "", t2Class = "", check1 = "", check2 = "";
                                var score1 = m.status === 'finished' ? (Number(m.score1) || 0) : '0';
                                var score2 = m.status === 'finished' ? (Number(m.score2) || 0) : '0';
                                var res = getWinnerAndClass(m);
                                if (m.status === "finished") {
                                    t1Class = res.t1Class;
                                    t2Class = res.t2Class;
                                    if (res.t1Class === "winner") check1 = "✅";
                                    if (res.t2Class === "winner") check2 = "✅";
                                }

                                matchesHtml +=
                                    '<div class="styled-box">' +
                                        '<div class="box-header">' +
                                            '<span style="color:var(--gold);">🔄 الدور الثاني</span>' +
                                            '<span>مباراة رقم ' + (globalMatchIndex++) + '</span>' +
                                        '</div>' +
                                        '<hr class="box-divider">' +
                                        '<div class="box-content">' +
                                            '<div class="team-name team-right ' + t1Class + '">' + check1 + ' ' + (m.team1 || '') + '</div>' +
                                            '<div class="score-container">' +
                                                '<div class="score-box">' + score1 + '</div>' +
                                                '<div>VS</div>' +
                                                '<div class="score-box">' + score2 + '</div>' +
                                            '</div>' +
                                            '<div class="team-name team-left ' + t2Class + '">' + (m.team2 || '') + ' ' + check2 + '</div>' +
                                        '</div>' +
                                    '</div>';
                            });
                        } else if (semiFinal.length > 0 && !isSemiFinalComplete) {
                            semiFinal.forEach(function (m) {
                                var t1Class = "", t2Class = "", check1 = "", check2 = "";
                                var score1 = m.status === 'finished' ? (Number(m.score1) || 0) : '0';
                                var score2 = m.status === 'finished' ? (Number(m.score2) || 0) : '0';
                                var res = getWinnerAndClass(m);
                                if (m.status === "finished") {
                                    t1Class = res.t1Class;
                                    t2Class = res.t2Class;
                                    if (res.t1Class === "winner") check1 = "✅";
                                    if (res.t2Class === "winner") check2 = "✅";
                                }

                                matchesHtml +=
                                    '<div class="styled-box">' +
                                        '<div class="box-header">' +
                                            '<span style="color:var(--gold);">⚔️ نصف النهائي</span>' +
                                            '<span>مباراة رقم ' + (globalMatchIndex++) + '</span>' +
                                        '</div>' +
                                        '<hr class="box-divider">' +
                                        '<div class="box-content">' +
                                            '<div class="team-name team-right ' + t1Class + '">' + check1 + ' ' + (m.team1 || '') + '</div>' +
                                            '<div class="score-container">' +
                                                '<div class="score-box">' + score1 + '</div>' +
                                                '<div>VS</div>' +
                                                '<div class="score-box">' + score2 + '</div>' +
                                            '</div>' +
                                            '<div class="team-name team-left ' + t2Class + '">' + (m.team2 || '') + ' ' + check2 + '</div>' +
                                        '</div>' +
                                    '</div>';
                            });
                        } else {
                            var ft1Class = "", ft2Class = "", fcheck1 = "", fcheck2 = "";
                            var fscore1 = finalMatch.status === 'finished' ? (Number(finalMatch.score1) || 0) : '0';
                            var fscore2 = finalMatch.status === 'finished' ? (Number(finalMatch.score2) || 0) : '0';
                            var fres = getWinnerAndClass(finalMatch);
                            if (finalMatch.status === "finished") {
                                ft1Class = fres.t1Class;
                                ft2Class = fres.t2Class;
                                if (fres.t1Class === "winner") fcheck1 = "✅";
                                if (fres.t2Class === "winner") fcheck2 = "✅";
                            }

                            matchesHtml +=
                                countdownBlock +
                                '<div class="styled-box generated-box" style="border: 2px solid var(--gold); background: rgba(55,40,85,0.9);">' +
                                    '<div class="box-header">' +
                                        '<span style="color:var(--gold); font-weight:bold;">🏆 النهائي الكبير</span>' +
                                        '<span>المباراة الختامية</span>' +
                                    '</div>' +
                                    '<hr class="box-divider">' +
                                    '<div class="box-content">' +
                                        '<div class="team-name team-right ' + ft1Class + '" style="color:var(--gold);">' + fcheck1 + ' ' + (finalMatch.team1 || '') + '</div>' +
                                        '<div class="score-container">' +
                                            '<div class="score-box">' + fscore1 + '</div>' +
                                            '<div>VS</div>' +
                                            '<div class="score-box">' + fscore2 + '</div>' +
                                        '</div>' +
                                        '<div class="team-name team-left ' + ft2Class + '" style="color:var(--gold);">' + (finalMatch.team2 || '') + ' ' + fcheck2 + '</div>' +
                                    '</div>' +
                                '</div>';
                        }

                        displayArea.innerHTML = matchesHtml;
                        updateFinalCountdownTick();
                    }
                } catch (e) {}
            }

            function bootPage() {
                var activeDB = getActiveDB();
                renderStatsAndMvp(activeDB);
                renderMatchesSection();
            }

            bootPage();
            window.addEventListener("DOMContentLoaded", bootPage);
            window.addEventListener("load", bootPage);
            setInterval(updateFinalCountdownTick, 1000);
        })();
    </script>
</body>
</html>
