---
---

(function () {
  'use strict';

  var body = document.body;
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var themeToggle = document.getElementById('theme-toggle');
  var themeIcon = document.getElementById('theme-icon');
  var themeLabel = document.getElementById('theme-label');
  var savedTheme;
  try { savedTheme = window.localStorage.getItem('roy-theme'); } catch (error) { savedTheme = null; }

  var setTheme = function (theme) {
    var isLight = theme === 'light';
    body.dataset.theme = isLight ? 'light' : 'dark';
    if (themeToggle) themeToggle.setAttribute('aria-pressed', String(isLight));
    if (themeToggle) themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    if (themeIcon) themeIcon.textContent = isLight ? '☾' : '☼';
    if (themeLabel) themeLabel.textContent = isLight ? 'dark' : 'light';
  };

  setTheme(savedTheme === 'light' ? 'light' : 'dark');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var nextTheme = body.dataset.theme === 'light' ? 'dark' : 'light';
      setTheme(nextTheme);
      try { window.localStorage.setItem('roy-theme', nextTheme); } catch (error) { /* storage can be unavailable */ }
    });
  }

  document.documentElement.classList.remove('no-js');
  body.classList.add('is-ready');

  document.addEventListener('pointermove', function (event) {
    body.style.setProperty('--pointer-x', event.clientX + 'px');
    body.style.setProperty('--pointer-y', event.clientY + 'px');
  }, { passive: true });

  var hero = document.querySelector('.hero');
  if (hero && !prefersReducedMotion) {
    var setHeroPointer = function (event) {
      if (event.pointerType === 'touch') return;
      var bounds = hero.getBoundingClientRect();
      var x = (event.clientX - bounds.left) / bounds.width - .5;
      var y = (event.clientY - bounds.top) / bounds.height - .5;
      hero.style.setProperty('--hero-x', (x * 120).toFixed(1) + 'px');
      hero.style.setProperty('--hero-y', (y * 90).toFixed(1) + 'px');
      hero.style.setProperty('--hero-x-soft', (x * 42).toFixed(1) + 'px');
      hero.style.setProperty('--hero-y-soft', (y * 30).toFixed(1) + 'px');
      hero.classList.add('is-hovering');
    };
    hero.addEventListener('pointermove', setHeroPointer, { passive: true });
    hero.addEventListener('pointerleave', function () {
      hero.style.setProperty('--hero-x', '0px');
      hero.style.setProperty('--hero-y', '0px');
      hero.style.setProperty('--hero-x-soft', '0px');
      hero.style.setProperty('--hero-y-soft', '0px');
      hero.classList.remove('is-hovering');
    });
  }

  var revealItems = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  }

  document.querySelectorAll('[data-tilt]').forEach(function (card) {
    if (prefersReducedMotion) return;
    card.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'touch') return;
      var bounds = card.getBoundingClientRect();
      var x = (event.clientX - bounds.left) / bounds.width - .5;
      var y = (event.clientY - bounds.top) / bounds.height - .5;
      card.style.transform = 'perspective(1000px) rotateX(' + (y * -3) + 'deg) rotateY(' + (x * 4) + 'deg) translateY(-4px)';
    });
    card.addEventListener('pointerleave', function () {
      card.style.transform = '';
    });
  });

  var filters = document.querySelectorAll('[data-filter]');
  var projectCards = document.querySelectorAll('[data-category]');
  filters.forEach(function (filter) {
    filter.addEventListener('click', function () {
      var selected = filter.dataset.filter;
      filters.forEach(function (button) { button.classList.toggle('is-selected', button === filter); });
      projectCards.forEach(function (card) {
        var matches = selected === 'all' || card.dataset.category.split(' ').indexOf(selected) !== -1;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  var counters = document.querySelectorAll('[data-count]');
  counters.forEach(function (counter) {
    var target = parseFloat(counter.dataset.count);
    var suffix = counter.dataset.suffix || '';
    if (prefersReducedMotion) {
      counter.textContent = target + suffix;
      return;
    }
    var start = null;
    var animateCounter = function (time) {
      if (!start) start = time;
      var progress = Math.min((time - start) / 1200, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = (target * eased).toFixed(1) + suffix;
      if (progress < 1) window.requestAnimationFrame(animateCounter);
    };
    var counterObserver = new IntersectionObserver(function (entries, observer) {
      if (entries[0].isIntersecting) {
        window.requestAnimationFrame(animateCounter);
        observer.disconnect();
      }
    }, { threshold: .7 });
    counterObserver.observe(counter);
  });

  var sections = document.querySelectorAll('main section[id]');
  var navLinks = document.querySelectorAll('.nav-link');
  if ('IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(function (section) { sectionObserver.observe(section); });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var eggTrigger = document.getElementById('egg-trigger');
  var eggLaunch = document.getElementById('egg-launch');
  var gameOverlay = document.getElementById('game-overlay');
  var gameClose = document.getElementById('game-close');
  var deployArena = document.getElementById('deploy-arena');
  var deployStart = document.getElementById('deploy-start');
  var deployScore = document.getElementById('deploy-score');
  var deployCombo = document.getElementById('deploy-combo');
  var deployBest = document.getElementById('deploy-best');
  var deployStatus = document.getElementById('deploy-status');
  var deployHint = document.getElementById('deploy-hint');
  var deployCommands = [];
  var deployFrame;
  var deploySpawnTimer;
  var deployLastFrame;
  var deployRunning = false;
  var deployScoreValue = 0;
  var deployComboValue = 1;
  var deployBestValue = 0;
  var commandTypes = [
    { label: 'BUILD', key: 'b' },
    { label: 'TEST', key: 't' },
    { label: 'SHIP', key: 's' },
    { label: 'ROLLBACK', key: 'r' }
  ];

  try { deployBestValue = Number(window.localStorage.getItem('roy-deploy-best') || 0); } catch (error) { deployBestValue = 0; }
  if (deployBest) deployBest.textContent = deployBestValue;

  var updateDeployHud = function () {
    deployScore.textContent = deployScoreValue;
    deployCombo.textContent = 'x' + deployComboValue;
    deployBest.textContent = deployBestValue;
  };

  var clearDeployCommands = function () {
    deployCommands.forEach(function (command) { command.element.remove(); });
    deployCommands = [];
  };

  var endDeployment = function () {
    deployRunning = false;
    window.clearTimeout(deploySpawnTimer);
    window.cancelAnimationFrame(deployFrame);
    clearDeployCommands();
    var isBest = deployScoreValue > deployBestValue;
    if (isBest) {
      deployBestValue = deployScoreValue;
      try { window.localStorage.setItem('roy-deploy-best', deployBestValue); } catch (error) { /* storage can be unavailable */ }
    }
    updateDeployHud();
    deployStatus.textContent = isBest ? 'new high score ✦' : 'production incident · try again';
    deployStart.textContent = 'restart deployment ↗';
  };

  var removeDeployCommand = function (command) {
    command.element.remove();
    deployCommands = deployCommands.filter(function (item) { return item !== command; });
  };

  var hitDeployCommand = function (command) {
    var gained = deployComboValue;
    deployScoreValue += gained;
    deployComboValue = Math.min(12, deployComboValue + 1);
    deployStatus.textContent = '+' + gained + ' · combo x' + deployComboValue;
    command.element.classList.add('is-hit');
    window.setTimeout(function () { removeDeployCommand(command); }, 110);
    updateDeployHud();
  };

  var handleDeployKey = function (key) {
    if (!deployRunning) return;
    var matching = deployCommands.filter(function (command) { return command.key === key; }).sort(function (a, b) { return b.y - a.y; });
    if (matching.length) {
      hitDeployCommand(matching[0]);
    } else {
      deployComboValue = 1;
      deployStatus.textContent = 'wrong command · combo reset';
      updateDeployHud();
    }
  };

  var spawnDeployCommand = function () {
    var type = commandTypes[Math.floor(Math.random() * commandTypes.length)];
    var commandElement = document.createElement('button');
    commandElement.className = 'deploy-command deploy-command-' + type.key;
    commandElement.type = 'button';
    commandElement.textContent = type.label;
    commandElement.setAttribute('aria-label', 'Press ' + type.key.toUpperCase() + ' for ' + type.label);
    commandElement.style.left = (54 + Math.random() * Math.max(1, deployArena.clientWidth - 108)) + 'px';
    commandElement.style.top = '-44px';
    commandElement.addEventListener('click', function () { handleDeployKey(type.key); });
    deployArena.appendChild(commandElement);
    deployCommands.push({ element: commandElement, key: type.key, y: -44, speed: 115 + Math.min(155, deployScoreValue * 2.5) });
  };

  var scheduleDeploySpawn = function () {
    window.clearTimeout(deploySpawnTimer);
    deploySpawnTimer = window.setTimeout(function () {
      if (!deployRunning) return;
      spawnDeployCommand();
      scheduleDeploySpawn();
    }, Math.max(300, 860 - deployScoreValue * 8));
  };

  var deployTick = function (time) {
    if (!deployRunning) return;
    if (!deployLastFrame) deployLastFrame = time;
    var elapsed = (time - deployLastFrame) / 1000;
    deployLastFrame = time;
    var missed = deployCommands.some(function (command) {
      command.y += command.speed * elapsed;
      command.element.style.top = command.y + 'px';
      return command.y > deployArena.clientHeight - 48;
    });
    if (missed) {
      endDeployment();
      return;
    }
    deployFrame = window.requestAnimationFrame(deployTick);
  };

  var startDeployment = function () {
    clearDeployCommands();
    deployScoreValue = 0;
    deployComboValue = 1;
    deployLastFrame = null;
    deployRunning = true;
    deployHint.hidden = true;
    deployStatus.textContent = 'match the command before it lands';
    deployStart.textContent = 'restart deployment ↗';
    updateDeployHud();
    spawnDeployCommand();
    scheduleDeploySpawn();
    window.cancelAnimationFrame(deployFrame);
    deployFrame = window.requestAnimationFrame(deployTick);
  };

  var closeGame = function () {
    deployRunning = false;
    window.clearTimeout(deploySpawnTimer);
    window.cancelAnimationFrame(deployFrame);
    clearDeployCommands();
    gameOverlay.hidden = true;
    body.classList.remove('game-open');
    if (eggTrigger) eggTrigger.focus();
  };

  var openGame = function () {
    gameOverlay.hidden = false;
    body.classList.add('game-open');
    deployStatus.textContent = 'Catch commands before they reach production.';
    deployStart.focus();
  };

  if (eggTrigger && gameOverlay) {
    eggTrigger.addEventListener('click', function (event) { event.preventDefault(); event.stopPropagation(); openGame(); });
    eggTrigger.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openGame(); }
    });
    if (eggLaunch) eggLaunch.addEventListener('click', openGame);
    gameClose.addEventListener('click', closeGame);
    deployStart.addEventListener('click', startDeployment);
    document.querySelectorAll('[data-deploy-key]').forEach(function (button) {
      button.addEventListener('click', function () { handleDeployKey(button.dataset.deployKey); });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !gameOverlay.hidden) closeGame();
      if (!gameOverlay.hidden && /^[btsr]$/i.test(event.key)) handleDeployKey(event.key.toLowerCase());
    });
  }
}());
