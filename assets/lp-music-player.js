/* ============================================================
   ZETICUZ · Linkin Park YouTube Music Player
   Ported from ZETIC7Z/netflix-style-portfolio:
     - src/context/AudioPlayerContext.tsx
     - src/components/SWSMusicPlayer.tsx
   Default Playlist:
     1. The Emptiness Machine — Linkin Park (SRXH9AbT280)
     2. More the Victim — Linkin Park (Ysb4Md4XYsc)
   ============================================================ */
(function () {
  "use strict";

  var PLAYLIST_KEY = "zeticuz_lp_playlist_v1";
  var STATE_KEY = "zeticuz_lp_state_v1";

  var DEFAULT_PLAYLIST = [
    {
      videoId: "SRXH9AbT280",
      songName: "The Emptiness Machine",
      authorName: "Linkin Park · From Zero",
      albumArt: "https://i.ytimg.com/vi/SRXH9AbT280/hqdefault.jpg",
    },
    {
      videoId: "Ysb4Md4XYsc",
      songName: "More the Victim",
      authorName: "Linkin Park · Meteora 20th",
      albumArt: "https://i.ytimg.com/vi/Ysb4Md4XYsc/hqdefault.jpg",
    },
  ];

  var ICONS = {
    play: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    pause: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/></svg>',
    prev: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" x2="5" y1="19" y2="5"/></svg>',
    next: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" x2="19" y1="5" y2="19"/></svg>',
    list: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>',
    vol: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    min: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    trash: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
  };

  function loadPlaylist() {
    try {
      var raw = localStorage.getItem(PLAYLIST_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].videoId) return parsed;
      }
    } catch (e) {}
    return DEFAULT_PLAYLIST.slice();
  }

  function savePlaylist(list) {
    try {
      localStorage.setItem(PLAYLIST_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function loadState(list) {
    try {
      var raw = localStorage.getItem(STATE_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        var idx = typeof p.idx === "number" && p.idx >= 0 && p.idx < list.length ? p.idx : 0;
        var vol = typeof p.vol === "number" && p.vol >= 0 && p.vol <= 100 ? p.vol : 75;
        var min = Boolean(p.min);
        return { idx: idx, vol: vol, min: min, time: Number(p.time) || 0 };
      }
    } catch (e) {}
    return { idx: 0, vol: 75, min: false, time: 0 };
  }

  function saveState() {
    try {
      localStorage.setItem(
        STATE_KEY,
        JSON.stringify({ idx: currentIndex, vol: volume, min: isMinimized, time: currentTime })
      );
    } catch (e) {}
  }

  function extractYouTubeId(input) {
    var trimmed = (input || "").trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    var m = trimmed.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    return m ? m[1] : null;
  }

  function fmt(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  var playlist = loadPlaylist();
  var st = loadState(playlist);
  var currentIndex = st.idx;
  var volume = st.vol;
  var isMinimized = st.min;
  var currentTime = st.time;
  var duration = 0;
  var isPlaying = false;
  var showPlaylist = false;
  var ytPlayer = null;
  var ytReady = false;
  var timerId = null;

  var root = null;
  var ytWrap = null;

  function initPlayer() {
    if (document.getElementById("lp-music-root")) return;
    root = document.createElement("div");
    root.id = "lp-music-root";
    document.body.appendChild(root);

    ytWrap = document.createElement("div");
    ytWrap.className = "lp-yt-hidden";
    ytWrap.innerHTML = '<div id="lp-yt-iframe"></div>';
    document.body.appendChild(ytWrap);

    render();
    loadYouTubeAPI();
  }

  function loadYouTubeAPI() {
    if (window.YT && window.YT.Player) {
      createYTPlayer();
      return;
    }
    var prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      if (typeof prevReady === "function") prevReady();
      createYTPlayer();
    };
    var tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    document.head.appendChild(tag);
  }

  function createYTPlayer() {
    var song = playlist[currentIndex] || DEFAULT_PLAYLIST[0];
    try {
      ytPlayer = new window.YT.Player("lp-yt-iframe", {
        height: "1",
        width: "1",
        videoId: song.videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: function () {
            ytReady = true;
            try {
              ytPlayer.setVolume(volume);
              if (currentTime > 0) ytPlayer.seekTo(currentTime, true);
              duration = ytPlayer.getDuration() || 0;
            } catch (e) {}
            updateProgressUI();
          },
          onStateChange: function (e) {
            if (!window.YT) return;
            if (e.data === window.YT.PlayerState.PLAYING) {
              isPlaying = true;
              startTick();
            } else if (e.data === window.YT.PlayerState.PAUSED) {
              isPlaying = false;
              stopTick();
            } else if (e.data === window.YT.PlayerState.ENDED) {
              playNext();
              return;
            }
            render();
          },
        },
      });
    } catch (e) {}
  }

  function startTick() {
    stopTick();
    timerId = window.setInterval(function () {
      if (!ytReady || !ytPlayer) return;
      try {
        currentTime = ytPlayer.getCurrentTime() || 0;
        duration = ytPlayer.getDuration() || duration;
        saveState();
        updateProgressUI();
      } catch (e) {}
    }, 500);
  }

  function stopTick() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function updateProgressUI() {
    var seek = document.getElementById("lp-seek");
    var tCur = document.getElementById("lp-time-cur");
    var tDur = document.getElementById("lp-time-dur");
    if (seek && duration > 0) {
      seek.max = String(Math.floor(duration));
      seek.value = String(Math.floor(currentTime));
    }
    if (tCur) tCur.textContent = fmt(currentTime);
    if (tDur) tDur.textContent = fmt(duration);
  }

  function togglePlay() {
    if (!ytReady || !ytPlayer) {
      isPlaying = !isPlaying;
      render();
      return;
    }
    try {
      if (isPlaying) {
        ytPlayer.pauseVideo();
      } else {
        ytPlayer.playVideo();
      }
    } catch (e) {}
  }

  function selectTrack(idx) {
    if (idx < 0 || idx >= playlist.length) return;
    currentIndex = idx;
    currentTime = 0;
    duration = 0;
    saveState();
    var song = playlist[currentIndex];
    if (ytReady && ytPlayer && song) {
      try {
        ytPlayer.loadVideoById(song.videoId);
        isPlaying = true;
      } catch (e) {}
    }
    render();
  }

  function playNext() {
    selectTrack((currentIndex + 1) % playlist.length);
  }

  function playPrev() {
    selectTrack((currentIndex - 1 + playlist.length) % playlist.length);
  }

  function render() {
    if (!root) return;
    var song = playlist[currentIndex] || DEFAULT_PLAYLIST[0];

    if (isMinimized) {
      root.innerHTML =
        '<div class="lp-mini-wrap">' +
        '  <div class="lp-player-card lp-minimized" id="lp-expand-pill" title="Expand Linkin Park Music Player">' +
        '    <img class="lp-mini-art ' + (isPlaying ? "spinning" : "") + '" src="' + esc(song.albumArt) + '" alt="' + esc(song.songName) + '" />' +
        '    <div class="lp-mini-meta">' +
        '      <span class="lp-mini-title">' + esc(song.songName) + '</span>' +
        '      <span class="lp-mini-sub">' + (isPlaying ? "Playing" : "LP Radio") + '</span>' +
        '    </div>' +
        '    <button class="lp-play-btn" id="lp-mini-play" style="width:30px;height:30px" aria-label="Play/Pause">' +
               (isPlaying ? ICONS.pause : ICONS.play) +
        '    </button>' +
        '  </div>' +
        '</div>';

      document.getElementById("lp-expand-pill").addEventListener("click", function (ev) {
        if (ev.target.closest("#lp-mini-play")) return;
        isMinimized = false;
        saveState();
        render();
      });
      document.getElementById("lp-mini-play").addEventListener("click", function (ev) {
        ev.stopPropagation();
        togglePlay();
      });
      return;
    }

    var rowsHtml = playlist
      .map(function (t, i) {
        return (
          '<div class="lp-track-row ' + (i === currentIndex ? "active" : "") + '" data-idx="' + i + '">' +
          '  <img src="' + esc(t.albumArt) + '" alt="' + esc(t.songName) + '" />' +
          '  <div class="lp-track-row-meta">' +
          '    <div class="lp-track-row-name">' + esc(t.songName) + '</div>' +
          '    <div class="lp-track-row-artist">' + esc(t.authorName) + '</div>' +
          '  </div>' +
             (playlist.length > 1
               ? '<button class="lp-icon-btn lp-del-btn" data-del="' + i + '" title="Remove track" aria-label="Remove">' + ICONS.trash + "</button>"
               : "") +
          "</div>"
        );
      })
      .join("");

    root.innerHTML =
      '<div class="lp-player-card">' +
      '  <div class="lp-topbar">' +
      '    <span class="lp-badge">' +
      '      <span class="lp-eq ' + (isPlaying ? "playing" : "") + '"><span></span><span></span><span></span></span>' +
      '      ZETICUZ · LP Playlist' +
      '    </span>' +
      '    <div class="lp-top-actions">' +
      '      <button class="lp-icon-btn ' + (showPlaylist ? "active" : "") + '" id="lp-btn-list" title="Playlist" aria-label="Toggle playlist">' + ICONS.list + '</button>' +
      '      <button class="lp-icon-btn" id="lp-btn-min" title="Minimize" aria-label="Minimize player">' + ICONS.min + '</button>' +
      '    </div>' +
      '  </div>' +
      '  <div class="lp-body">' +
      '    <div class="lp-now">' +
      '      <div class="lp-art-wrap"><img class="lp-art" src="' + esc(song.albumArt) + '" alt="' + esc(song.songName) + '" /></div>' +
      '      <div class="lp-track-info">' +
      '        <div class="lp-song-title">' + esc(song.songName) + '</div>' +
      '        <div class="lp-song-artist">' + esc(song.authorName) + '</div>' +
      '      </div>' +
      '    </div>' +
      '    <div class="lp-progress-wrap">' +
      '      <input id="lp-seek" class="lp-range" type="range" min="0" max="' + Math.max(1, Math.floor(duration)) + '" value="' + Math.floor(currentTime) + '" aria-label="Seek" />' +
      '      <div class="lp-times"><span id="lp-time-cur">' + fmt(currentTime) + '</span><span id="lp-time-dur">' + fmt(duration) + '</span></div>' +
      '    </div>' +
      '    <div class="lp-controls">' +
      '      <div class="lp-transport">' +
      '        <button class="lp-icon-btn" id="lp-btn-prev" aria-label="Previous track">' + ICONS.prev + '</button>' +
      '        <button class="lp-play-btn" id="lp-btn-play" aria-label="Play or Pause">' + (isPlaying ? ICONS.pause : ICONS.play) + '</button>' +
      '        <button class="lp-icon-btn" id="lp-btn-next" aria-label="Next track">' + ICONS.next + '</button>' +
      '      </div>' +
      '      <div class="lp-vol-wrap">' +
      '        <span style="color:rgba(255,255,255,0.6);display:inline-flex">' + ICONS.vol + '</span>' +
      '        <input id="lp-vol" class="lp-range" type="range" min="0" max="100" value="' + volume + '" aria-label="Volume" />' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      (showPlaylist
        ? '<div class="lp-drawer">' +
          '  <div class="lp-drawer-header"><span>Up Next (' + playlist.length + ')</span><span>YouTube Audio</span></div>' +
             rowsHtml +
          '  <form class="lp-add-form" id="lp-add-form">' +
          '    <input class="lp-add-input" id="lp-add-input" type="text" placeholder="Paste YouTube URL or ID..." />' +
          '    <button class="lp-add-btn" type="submit">Add</button>' +
          '  </form>' +
          '</div>'
        : "") +
      '</div>';

    document.getElementById("lp-btn-play").addEventListener("click", togglePlay);
    document.getElementById("lp-btn-prev").addEventListener("click", playPrev);
    document.getElementById("lp-btn-next").addEventListener("click", playNext);
    document.getElementById("lp-btn-list").addEventListener("click", function () {
      showPlaylist = !showPlaylist;
      render();
    });
    document.getElementById("lp-btn-min").addEventListener("click", function () {
      isMinimized = true;
      saveState();
      render();
    });
    document.getElementById("lp-seek").addEventListener("input", function (ev) {
      var val = Number(ev.target.value) || 0;
      currentTime = val;
      if (ytReady && ytPlayer) {
        try { ytPlayer.seekTo(val, true); } catch (e) {}
      }
      updateProgressUI();
    });
    document.getElementById("lp-vol").addEventListener("input", function (ev) {
      volume = Number(ev.target.value);
      if (ytReady && ytPlayer) {
        try { ytPlayer.setVolume(volume); } catch (e) {}
      }
      saveState();
    });

    if (showPlaylist) {
      var rows = root.querySelectorAll(".lp-track-row");
      rows.forEach(function (row) {
        row.addEventListener("click", function (ev) {
          if (ev.target.closest(".lp-del-btn")) return;
          selectTrack(Number(row.getAttribute("data-idx")));
        });
      });
      var dels = root.querySelectorAll(".lp-del-btn");
      dels.forEach(function (btn) {
        btn.addEventListener("click", function (ev) {
          ev.stopPropagation();
          var d = Number(btn.getAttribute("data-del"));
          if (playlist.length <= 1) return;
          playlist.splice(d, 1);
          if (currentIndex >= playlist.length) currentIndex = 0;
          savePlaylist(playlist);
          saveState();
          render();
        });
      });
      var form = document.getElementById("lp-add-form");
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var inp = document.getElementById("lp-add-input");
        var vid = extractYouTubeId(inp.value);
        if (!vid) {
          inp.placeholder = "Invalid YouTube URL/ID";
          inp.value = "";
          return;
        }
        playlist.push({
          videoId: vid,
          songName: "Custom Track (" + vid + ")",
          authorName: "Added via YouTube",
          albumArt: "https://i.ytimg.com/vi/" + vid + "/hqdefault.jpg",
        });
        savePlaylist(playlist);
        selectTrack(playlist.length - 1);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPlayer, { once: true });
  } else {
    initPlayer();
  }
})();
