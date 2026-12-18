---
layout: none
---

(function () {
  var idx = lunr(function () {
    this.field('title');
    this.field('excerpt');
    this.field('categories');
    this.field('tags');
    this.ref('id');

    this.pipeline.remove(lunr.trimmer);

    for (var item in store) {
      this.add({
        title: store[item].title,
        excerpt: store[item].excerpt,
        categories: store[item].categories,
        tags: store[item].tags,
        id: item
      });
    }
  });

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hasCJK(str) {
    return /[\u4e00-\u9fff]/.test(str);
  }

  function truncateText(text, maxLen) {
    var clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (clean.length <= maxLen) return clean;
    return clean.slice(0, maxLen).trim() + '...';
  }

  function matchSubstring(rawQuery) {
    var terms = rawQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];

    var scored = [];
    for (var i = 0; i < store.length; i++) {
      var doc = store[i];
      var title = String(doc.title || '').toLowerCase();
      var tags = Array.isArray(doc.tags) ? doc.tags.join(' ').toLowerCase() : String(doc.tags || '').toLowerCase();
      var cats = Array.isArray(doc.categories) ? doc.categories.join(' ').toLowerCase() : String(doc.categories || '').toLowerCase();
      var body = String(doc.excerpt || '').toLowerCase();
      var combined = title + ' ' + tags + ' ' + cats + ' ' + body;

      var allMatch = true;
      var score = 0;
      for (var t = 0; t < terms.length; t++) {
        var term = terms[t];
        if (combined.indexOf(term) === -1) {
          allMatch = false;
          break;
        }
        if (title.indexOf(term) !== -1) score += 100;
        if (tags.indexOf(term) !== -1 || cats.indexOf(term) !== -1) score += 40;
        if (body.indexOf(term) !== -1) score += 10;
      }

      if (allMatch) {
        scored.push({ ref: String(i), score: score });
      }
    }

    scored.sort(function (a, b) { return b.score - a.score; });
    return scored;
  }

  function runSearch(rawQuery) {
    var resultdiv = $('#results');
    var trimmed = String(rawQuery || '').trim();
    resultdiv.empty();

    if (!trimmed) {
      return;
    }

    var query = trimmed.toLowerCase();
    var seen = {};
    var results = [];

    if (!hasCJK(query)) {
      var lunrResults = idx.query(function (q) {
        query.split(lunr.tokenizer.separator).forEach(function (term) {
          if (!term) return;
          q.term(term, { boost: 100 });
          if (query.lastIndexOf(' ') !== query.length - 1) {
            q.term(term, { usePipeline: false, wildcard: lunr.Query.wildcard.TRAILING, boost: 10 });
          }
          q.term(term, { usePipeline: false, editDistance: 1, boost: 1 });
        });
      });

      for (var i = 0; i < lunrResults.length; i++) {
        var r = lunrResults[i];
        if (!seen[r.ref]) {
          seen[r.ref] = true;
          results.push(r);
        }
      }
    }

    if (hasCJK(query) || results.length === 0) {
      var fallbackResults = matchSubstring(query);
      for (var j = 0; j < fallbackResults.length; j++) {
        var fb = fallbackResults[j];
        if (!seen[fb.ref]) {
          seen[fb.ref] = true;
          results.push(fb);
        }
      }
    }

    resultdiv.prepend(
      '<p class="results__found">' +
        results.length +
        ' {{ site.data.ui-text[site.locale].results_found | default: "Result(s) found" }}</p>'
    );

    for (var k = 0; k < results.length; k++) {
      var ref = results[k].ref;
      var entry = store[ref];
      if (!entry) continue;

      var titleHtml = escapeHtml(entry.title);
      var urlHtml = escapeHtml(entry.url);
      var excerptHtml = escapeHtml(truncateText(entry.excerpt, 140));
      var teaserHtml = entry.teaser
        ? '<div class="archive__item-teaser"><img src="' + escapeHtml(entry.teaser) + '" alt=""></div>'
        : '';

      var searchitem =
        '<div class="list__item">' +
          '<article class="archive__item" itemscope itemtype="https://schema.org/CreativeWork">' +
            '<h2 class="archive__item-title" itemprop="headline">' +
              '<a href="' + urlHtml + '" rel="permalink">' + titleHtml + '</a>' +
            '</h2>' +
            teaserHtml +
            '<p class="archive__item-excerpt" itemprop="description">' + excerptHtml + '</p>' +
          '</article>' +
        '</div>';

      resultdiv.append(searchitem);
    }
  }

  function initSearch() {
    var input = $('input#search');
    if (!input.length) return;

    input.off('.bentoSearch').on('input.bentoSearch keyup.bentoSearch', function () {
      runSearch($(this).val());
    });

    if (input.val()) {
      runSearch(input.val());
    }
  }

  if (document.readyState === 'loading') {
    $(document).ready(initSearch);
  } else {
    initSearch();
  }
})();
