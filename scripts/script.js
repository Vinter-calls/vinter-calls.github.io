(function () {
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  function renderAppCard(app, viewMode) {
    var card = el('div', 'app-card' + (viewMode === 'compact' ? ' compact' : ''));

    var title = el('h3');
    var titleLink = el('a', '', app.name);
    titleLink.setAttribute('href', app.appPageUrl);
    title.appendChild(titleLink);
    card.appendChild(title);

    var metaParts = [app.platform, app.version].filter(Boolean);
    if (metaParts.length > 0) {
      card.appendChild(el('div', 'app-meta', metaParts.join(' · ')));
    }

    if (app.summary) {
      card.appendChild(el('p', '', app.summary));
    }

    if (viewMode === 'detailed' && Array.isArray(app.highlights) && app.highlights.length > 0) {
      var list = el('ul', 'app-features-inline');
      app.highlights.forEach(function (itemText) {
        list.appendChild(el('li', '', '• ' + itemText));
      });
      card.appendChild(list);
    }

    var actions = el('div', 'app-actions');
    var openBtn = el('a', 'btn btn-primary', 'Open App Page →');
    openBtn.setAttribute('href', app.appPageUrl);
    actions.appendChild(openBtn);

    if (app.downloadUrl) {
      var dlBtn = el('a', 'btn', app.downloadLabel || 'Download');
      dlBtn.setAttribute('href', app.downloadUrl);
      dlBtn.setAttribute('target', '_blank');
      dlBtn.setAttribute('rel', 'noopener noreferrer');
      actions.appendChild(dlBtn);
    }

    card.appendChild(actions);
    return card;
  }

  function buildCoffeeBlock(coffee) {
    if (!coffee || !coffee.url) return null;

    var wrap = el('div', 'coffee-block');
    if (coffee.note) {
      wrap.appendChild(el('p', 'coffee-note', coffee.note));
    }

    var btn = el('a', 'coffee-btn');
    btn.setAttribute('href', coffee.url);
    btn.setAttribute('target', '_blank');
    btn.setAttribute('rel', 'noopener noreferrer');

    btn.innerHTML =
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/>' +
      '<path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>' +
      '<line x1="6" y1="2" x2="6" y2="4"/>' +
      '<line x1="10" y1="2" x2="10" y2="4"/>' +
      '<line x1="14" y1="2" x2="14" y2="4"/>' +
      '</svg>';

    btn.appendChild(document.createTextNode(coffee.label || 'Buy me a coffee'));
    wrap.appendChild(btn);
    return wrap;
  }

  function renderAppsSection(container, config) {
    var apps = Array.isArray(config.apps) ? config.apps : [];
    var currentView = config.defaultAppView === 'compact' ? 'compact' : 'detailed';

    var section = el('div', 'section');
    section.id = 'apps-section';
    section.appendChild(el('h2', '', 'Apps'));

    var displayBar = el('div', 'app-display-bar');
    displayBar.setAttribute('role', 'group');
    displayBar.setAttribute('aria-label', 'App display option');

    var detailedBtn = el('button', 'app-display-btn', 'Detailed');
    detailedBtn.type = 'button';
    var compactBtn = el('button', 'app-display-btn', 'Compact');
    compactBtn.type = 'button';

    var listHolder = el('div', 'apps-list');

    function redraw() {
      detailedBtn.className = 'app-display-btn' + (currentView === 'detailed' ? ' active' : '');
      compactBtn.className = 'app-display-btn' + (currentView === 'compact' ? ' active' : '');
      listHolder.innerHTML = '';

      if (apps.length === 0) {
        listHolder.appendChild(el('p', '', 'No apps published yet.'));
      } else {
        apps.forEach(function (app) {
          listHolder.appendChild(renderAppCard(app, currentView));
        });
      }
    }

    detailedBtn.addEventListener('click', function () {
      currentView = 'detailed';
      redraw();
    });

    compactBtn.addEventListener('click', function () {
      currentView = 'compact';
      redraw();
    });

    displayBar.appendChild(detailedBtn);
    displayBar.appendChild(compactBtn);
    section.appendChild(displayBar);
    section.appendChild(listHolder);

    var coffeeBlock = buildCoffeeBlock(config.buyMeACoffee);
    if (coffeeBlock) {
      section.appendChild(coffeeBlock);
    }

    redraw();
    container.appendChild(section);
  }

  function renderCustomSections(container, sections) {
    if (!Array.isArray(sections) || sections.length === 0) return;

    sections.forEach(function (sec) {
      var sectionEl = el('div', 'section');
      sectionEl.appendChild(el('h2', '', sec.title || ''));

      (sec.items || []).forEach(function (item) {
        var itemEl = el('div', 'section-item');
        var label = el('h3');
        if (item.url) {
          var a = el('a', '', item.label || '');
          a.setAttribute('href', item.url);
          label.appendChild(a);
        } else {
          label.textContent = item.label || '';
        }
        itemEl.appendChild(label);
        if (item.desc) {
          itemEl.appendChild(el('p', '', item.desc));
        }
        sectionEl.appendChild(itemEl);
      });

      container.appendChild(sectionEl);
    });
  }

  function renderLinks(container, links) {
    if (!Array.isArray(links)) return;
    container.innerHTML = '';
    links.forEach(function (link) {
      var li = el('li');
      var a = el('a', '', link.label);
      a.setAttribute('href', link.url);
      if (/^https?:\/\//i.test(link.url)) {
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');
      }
      li.appendChild(a);
      container.appendChild(li);
    });
  }

  function initProfilePage(config) {
    var avatarImg = document.getElementById('avatar-img');
    if (avatarImg && config.avatarUrl) {
      avatarImg.src = config.avatarUrl;
      avatarImg.alt = (config.name || 'Profile') + ' avatar';
    }

    var nameHolder = document.getElementById('name-holder');
    if (nameHolder) {
      nameHolder.textContent = config.name || 'Profile';
    }

    var handleHolder = document.getElementById('handle-holder');
    if (handleHolder) {
      handleHolder.textContent = config.handle || '';
      handleHolder.style.display = config.handle ? 'block' : 'none';
    }

    var descHolder = document.getElementById('desc-holder');
    if (descHolder && Array.isArray(config.taglines) && config.taglines.length > 0) {
      var randomTagline = config.taglines[Math.floor(Math.random() * config.taglines.length)];
      descHolder.textContent = randomTagline;
    }

    var sectionsEl = document.getElementById('sections');
    if (sectionsEl) {
      sectionsEl.innerHTML = '';
      renderAppsSection(sectionsEl, config);
      renderCustomSections(sectionsEl, config.sections);
    }

    var linksHolder = document.getElementById('links-holder');
    if (linksHolder) {
      renderLinks(linksHolder, config.links);
    }
  }

  function initAppDetailPage(config) {
    var actionsEl = document.getElementById('app-download-actions');
    if (!actionsEl) return;

    var appId = actionsEl.getAttribute('data-app-id');
    var apps = Array.isArray(config.apps) ? config.apps : [];
    var app =
      apps.find(function (a) {
        return a.id === appId;
      }) || apps[0];

    if (app) {
      if (app.downloadUrl) {
        var dl = el('a', 'btn btn-primary', app.downloadLabel || 'Download App');
        dl.setAttribute('href', app.downloadUrl);
        dl.setAttribute('target', '_blank');
        dl.setAttribute('rel', 'noopener noreferrer');
        actionsEl.appendChild(dl);
      } else {
        actionsEl.appendChild(el('span', 'btn', 'Release link coming soon'));
      }
    }

    var coffeeSlot = document.getElementById('app-coffee-slot');
    var coffeeBlock = buildCoffeeBlock(config.buyMeACoffee);
    if (coffeeSlot && coffeeBlock) {
      coffeeSlot.appendChild(coffeeBlock);
    }
  }

  function init() {
    var config = window.config;
    if (!config) return;

    if (document.getElementById('name-holder')) {
      initProfilePage(config);
    }
    if (document.getElementById('app-download-actions')) {
      initAppDetailPage(config);
    }
  }

  init();
})();
