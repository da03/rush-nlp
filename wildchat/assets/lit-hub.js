/* Reused from the Implicit Chain-of-Thought Research Map:
 * https://github.com/latent-implicit-thinking/latent-implicit-thinking.github.io/blob/main/assets/js/lit-hub.js
 * MIT license; see LICENSE.txt. Adapted to match links pasted into the WildChat search box.
 */
(function () {
  "use strict";

  var list = document.getElementById("paper-list");
  if (!list) return;

  var papers = Array.prototype.slice.call(list.querySelectorAll(".lit-paper-row"));
  var search = document.getElementById("paper-search");
  var sort = document.getElementById("paper-sort");
  var reset = document.getElementById("paper-reset");
  var share = document.getElementById("paper-share");
  var count = document.getElementById("paper-result-count");
  var empty = document.getElementById("paper-empty");
  var filterSets = Array.prototype.slice.call(document.querySelectorAll("[data-filter-set]"));
  var filterSelects = Array.prototype.slice.call(document.querySelectorAll("[data-filter-select]"));
  var advanced = document.getElementById("paper-advanced");
  var params = new URLSearchParams(window.location.search);
  var state = {};
  var searchTimer;

  function track(name, parameters) {
    if (typeof window.gtag !== "function") return;
    window.gtag("event", name, parameters || {});
  }

  filterSets.forEach(function (set) {
    var name = set.dataset.filterSet;
    var requested = params.get(name) || "all";
    var valid = Array.prototype.some.call(set.querySelectorAll("[data-filter-value]"), function (button) {
      return button.dataset.filterValue === requested;
    });
    state[name] = valid ? requested : "all";
    if (advanced && advanced.contains(set) && state[name] !== "all") advanced.open = true;
  });

  filterSelects.forEach(function (select) {
    var name = select.dataset.filterSelect;
    var requested = params.get(name) || "all";
    var valid = Array.prototype.some.call(select.options, function (option) { return option.value === requested; });
    state[name] = valid ? requested : "all";
    select.value = state[name];
    if (advanced && state[name] !== "all") advanced.open = true;
  });

  function tokenMatch(value, selected) {
    if (selected === "all") return true;
    return (value || "").split(/\s+/).indexOf(selected) !== -1;
  }

  function normalizeSearch(value) {
    return (value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[-\u2010-\u2015]/g, " ").replace(/\s+/g, " ").trim();
  }

  function updateUrl() {
    var next = new URLSearchParams();
    var query = search.value.trim();
    if (query) next.set("q", query);
    Object.keys(state).forEach(function (name) {
      if (state[name] !== "all") next.set(name, state[name]);
    });
    if (sort.value !== "date-asc") next.set("sort", sort.value);
    var queryString = next.toString();
    window.history.replaceState(null, "", window.location.pathname + (queryString ? "?" + queryString : "") + window.location.hash);
  }

  function sortPapers() {
    var mode = sort.value;
    papers.sort(function (a, b) {
      var stableIdOrder = a.dataset.paperId.localeCompare(b.dataset.paperId);
      if (mode === "date-asc") return a.dataset.date.localeCompare(b.dataset.date) || stableIdOrder;
      if (mode === "date-desc") return b.dataset.date.localeCompare(a.dataset.date) || stableIdOrder;
      if (mode === "added-desc") return (b.dataset.added || "").localeCompare(a.dataset.added || "") || b.dataset.date.localeCompare(a.dataset.date) || stableIdOrder;
      if (mode === "title") return a.dataset.title.localeCompare(b.dataset.title) || stableIdOrder;
      return a.dataset.date.localeCompare(b.dataset.date) || stableIdOrder;
    });
    papers.forEach(function (paper) { list.appendChild(paper); });
  }

  var conferences = new Set();
  var citationNames = new Set();
  var surnames = new Set();
  var initialNames = new Set();
  papers.forEach(function (paper) {
    var match = (paper.dataset.venue || "").match(/\b([a-z-]+) 20\d{2}\b/i);
    if (match) conferences.add(match[1].toLowerCase());
    if (paper.dataset.citationName) citationNames.add(normalizeSearch(paper.dataset.citationName));
    var authors = paper.querySelector(".wc-authors");
    if (authors && authors.dataset.initials) {
      normalizeSearch(authors.dataset.initials).split("|").forEach(function (name) {
        initialNames.add(name);
        surnames.add(name.slice(3));
      });
    }
  });

  function applyFilters() {
    var input = search.value.trim();
    input = input.replace(/^(https?:\/\/\S+|(?:doi:\s*)?10\.\d{4,9}\/\S+)[.,]$/i, "$1");
    input = input.replace(/^(?:arxiv preprint\s+)?((?:arxiv:\s*)?\d{4}\.\d{5}(?:v[1-9]\d*)?)[.,]?$/i, "$1");
    var link = /^https?:\/\//i.test(input) ? input.split("#")[0] : "";
    var queryStart = link.indexOf("?");
    if (queryStart !== -1) {
      var keptParams = link.slice(queryStart + 1).split("&").filter(function (part) {
        return !/^(?:utm_[^=]+|fbclid|gclid|msclkid)=/i.test(part);
      });
      link = link.slice(0, queryStart) + (keptParams.length ? "?" + keptParams.join("&") : "");
    }
    var arxiv = link.match(/^https?:\/\/arxiv\.org\/(?:abs|html|pdf)\/(\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?\/?(?:\?.*)?$/i);
    if (!link) arxiv = input.match(/^(?:arxiv:\s*)?(\d{4}\.\d{4,5})v[1-9]\d*$/i);
    if (!link && !arxiv) arxiv = input.match(/^(\d{4}\.\d{4,5})(?:v[1-9]\d*)?\.pdf$/i);
    if (!arxiv) arxiv = (link || input).match(/^(?:https?:\/\/doi\.org\/|doi:\s*)?10\.48550\/arxiv\.(\d{4}\.\d{4,5})$/i);
    var query = normalizeSearch(arxiv ? "arXiv:" + arxiv[1] : link || input);
    var cite = !link && input.match(/^\\cite[pt]?\{([^{}]+)\}$/i);
    var key = (cite ? cite[1].trim() : input).toLowerCase();
    var venue = "";
    var year = "";
    var pair = !link && input.match(/\b([a-z-]+)\s+20\d{2}\b/i);
    var citation = !link && query.match(/^\(?([^(),]+?) et al\.?,? \(?(20\d{2})\)?\.?$/);
    var shortCitation = !link && !citation && (/[(),]/.test(query) || / (?:and|&) /.test(query)) &&
      query.replace(" & ", " and ").match(/^\(?([^(),]+?),? \(?(20\d{2})\)?\.?$/);
    if (shortCitation && !citationNames.has(shortCitation[1])) shortCitation = null;
    if (citation || shortCitation) {
      year = (citation || shortCitation)[2];
      query = "";
    } else if (pair && conferences.has(pair[1].toLowerCase())) {
      venue = normalizeSearch(pair[0]);
      query = normalizeSearch(input.replace(pair[0], " "));
    } else if (!link) {
      var terms = input.split(/\s+/);
      if (conferences.has(terms[0].toLowerCase())) {
        venue = normalizeSearch(terms.shift());
      } else if (conferences.has(terms[terms.length - 1].toLowerCase())) {
        venue = normalizeSearch(terms.pop());
      } else if (/^20\d{2}$/.test(terms[0])) {
        year = terms.shift();
      } else if (/^20\d{2}$/.test(terms[terms.length - 1])) {
        year = terms.pop();
      }
      if (venue || year) query = normalizeSearch(terms.join(" "));
    }
    function matchesVenue(paper) {
      if (citation && normalizeSearch(paper.dataset.firstAuthor) !== citation[1]) return false;
      if (shortCitation && normalizeSearch(paper.dataset.citationName) !== shortCitation[1]) return false;
      if (year) {
        return paper.dataset.date.slice(0, 4) === year || paper.dataset.citationYear === year ||
          paper.dataset.venue.split(/\s+/).includes(year);
      }
      return !venue || (" " + normalizeSearch(paper.dataset.venue) + " ").indexOf(" " + venue + " ") !== -1;
    }

    var bibtex = /^@[a-z]+\s*\{/.test(query) && !/\}\s*@[a-z]+\s*\{/.test(query);
    var bibTitle = bibtex && (query.match(/,\s*title\s*=\s*\{((?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})+)\}(?=\s*[,}])/) ||
      query.match(/,\s*title\s*=\s*"((?:[^{}"]|\{[^{}"]*\})+)"(?=\s*[,}])/));
    if (bibTitle) bibTitle = bibTitle[1].replace(/[{}]/g, "");
    var bibYear = bibtex && (query.match(/,\s*year\s*=\s*\{(20\d{2})\}/) ||
      query.match(/,\s*year\s*=\s*"(20\d{2})"(?=\s*[,}])/) ||
      query.match(/,\s*year\s*=\s*(20\d{2})(?=\s*[,}])/));
    var reference = !link && query.replace(/\((20\d{2})\)(?=\. )/, "$1").match(/\b(20\d{2})\. (.+)$/);
    var pastedTitle = query.replace(/^"(.+)"[.,]?$|^“(.+)”[.,]?$/, "$1$2").replace(/[.,]$/, "");
    var titleField = query.match(/^title\s*=\s*(?:\{(.+)\}|"([^"]+)")\s*,?$/);
    if (titleField) pastedTitle = titleField[1] || titleField[2];
    if (!bibtex && !link) pastedTitle = pastedTitle.replace(/[{}]/g, "");
    var initialName = !link && query.replace(/^([a-z ]+), ([a-z])\.?$/, "$2. $1");
    if (initialName && /^[a-z] /.test(initialName) && surnames.has(initialName.slice(2))) {
      var dotted = initialName[0] + "." + initialName.slice(1);
      // Keep phrases such as "a more" in keyword search.
      var phrase = /^[ai] /.test(initialName) && !/^[AI]\s+\p{Lu}/u.test(input);
      if (!phrase || initialNames.has(dotted)) initialName = dotted;
    }
    var byInitial = initialName && /^[a-z]\. [a-z ]+$/.test(initialName);
    var words = [];
    if (!link && query.indexOf(" ") !== -1 && !papers.some(function (paper) {
      return matchesVenue(paper) && normalizeSearch(paper.dataset.search).indexOf(query) !== -1;
    })) {
      words = query.split(" ");
    }
    var visible = 0;

    papers.forEach(function (paper) {
      var text = normalizeSearch(paper.dataset.search);
      var matchesSearch = words.length ? words.every(function (word) {
        return text.indexOf(word) !== -1;
      }) : !query || text.indexOf(query) !== -1;
      if (!matchesSearch && !link && query.indexOf(" ") !== -1) {
        matchesSearch = normalizeSearch(paper.dataset.title).replace(/:\s+/g, " ").indexOf(query) !== -1;
      }
      if (!matchesSearch && !link && pastedTitle !== query) {
        matchesSearch = normalizeSearch(paper.dataset.title) === pastedTitle;
      }
      if (!matchesSearch && reference && reference[1] === paper.dataset.citationYear) {
        var title = normalizeSearch(paper.dataset.title);
        matchesSearch = reference[2] === title || reference[2].startsWith(title + ".");
      }
      if (!matchesSearch && bibTitle && bibYear) {
        matchesSearch = bibYear[1] === paper.dataset.citationYear && bibTitle === normalizeSearch(paper.dataset.title);
      }
      if (!matchesSearch && !link && key) {
        matchesSearch = (paper.dataset.bibtexKey || "").toLowerCase() === key;
      }
      if (!matchesSearch && link) {
        matchesSearch = Array.prototype.some.call(paper.querySelectorAll("h2 a, .wc-paper-links a"), function (a) {
          return a.href === link;
        });
      }
      if (byInitial) {
        var authors = paper.querySelector(".wc-authors");
        if (authors && authors.dataset.initials) {
          matchesSearch = normalizeSearch(authors.dataset.initials).split("|").indexOf(initialName) !== -1 ||
            normalizeSearch(authors.textContent).split(", ").indexOf(query) !== -1;
        }
      }
      var matchesFilters = Object.keys(state).every(function (name) {
        return tokenMatch(paper.dataset[name], state[name]);
      });
      var show = matchesVenue(paper) && matchesSearch && matchesFilters;
      paper.hidden = !show;
      if (show) visible += 1;
    });

    count.textContent = "Showing " + visible + (visible === 1 ? " paper" : " papers");
    var advancedCount = document.getElementById("paper-advanced-count");
    if (advancedCount) {
      var activeAdvanced = Object.keys(state).filter(function (name) { return name !== "lens" && state[name] !== "all"; }).length;
      advancedCount.textContent = activeAdvanced ? " (" + activeAdvanced + " active)" : "";
    }
    empty.hidden = visible !== 0;
    sortPapers();
    updateUrl();
  }

  function syncButtons() {
    filterSets.forEach(function (set) {
      var name = set.dataset.filterSet;
      var selected = state[name];
      Array.prototype.forEach.call(set.querySelectorAll("[data-filter-value]"), function (button) {
        var active = button.dataset.filterValue === selected;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");
      });
    });
  }

  filterSets.forEach(function (set) {
    set.addEventListener("click", function (event) {
      var button = event.target.closest("[data-filter-value]");
      if (!button) return;
      state[set.dataset.filterSet] = button.dataset.filterValue;
      syncButtons();
      applyFilters();
      track("paper_filter", {
        filter_name: set.dataset.filterSet,
        filter_value: button.dataset.filterValue
      });
    });
  });

  filterSelects.forEach(function (select) {
    select.addEventListener("change", function () {
      state[select.dataset.filterSelect] = select.value;
      applyFilters();
      track("paper_filter", {
        filter_name: select.dataset.filterSelect,
        filter_value: select.value
      });
    });
  });

  search.value = params.get("q") || "";
  sort.value = params.get("sort") || "date-asc";
  if (!sort.value) sort.value = "date-asc";

  search.addEventListener("input", function () {
    applyFilters();
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(function () {
      if (search.value.trim().length >= 2) {
        track("paper_search", {
          visible_results: papers.filter(function (paper) { return !paper.hidden; }).length
        });
      }
    }, 600);
  });
  sort.addEventListener("change", function () {
    applyFilters();
    track("paper_sort", { sort_order: sort.value });
  });
  reset.addEventListener("click", function () {
    search.value = "";
    sort.value = "date-asc";
    Object.keys(state).forEach(function (name) { state[name] = "all"; });
    filterSelects.forEach(function (select) { select.value = "all"; });
    syncButtons();
    applyFilters();
    search.focus();
    track("paper_filters_reset");
  });

  function confirmCopied() {
    var previous = share.textContent;
    share.textContent = "Link copied";
    window.setTimeout(function () { share.textContent = previous; }, 1800);
    track("paper_view_copied", { visible_results: papers.filter(function (paper) { return !paper.hidden; }).length });
  }

  function legacyCopy(url) {
    var helper = document.createElement("textarea");
    helper.value = url;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    var copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      copied = false;
    } finally {
      document.body.removeChild(helper);
    }
    if (copied) {
      confirmCopied();
    } else {
      share.textContent = "Copy the URL from your address bar";
    }
  }

  function copyFilteredView() {
    updateUrl();
    var url = window.location.href;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(confirmCopied).catch(function () { legacyCopy(url); });
      return;
    }
    legacyCopy(url);
  }

  if (share) share.addEventListener("click", copyFilteredView);

  syncButtons();
  applyFilters();
})();
