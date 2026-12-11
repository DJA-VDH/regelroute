/* Actieve studieplanning. DS.plan.build is puur: zelfde invoer, zelfde uitkomst. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var ANCHOR = '2026-12-07';
  var EXAM = '2027-01-27';
  var RESIT = '2027-02-19';

  /* Streefvolgorde: volgt de colleges, praktijkdeadlines zitten ruim op tijd. */
  var SORT = {
    u01: '2026-12-10', u02: '2026-12-12', u03: '2026-12-14', u17: '2026-12-15', u04: '2026-12-16',
    u14: '2026-12-18', u16: '2026-12-19', u15: '2026-12-20', u05: '2026-12-22', u06: '2026-12-24',
    u07: '2026-12-28', u08: '2026-12-30', u09: '2027-01-02', u10: '2027-01-04', u11: '2027-01-07',
    u12: '2027-01-10', u13: '2027-01-13', u18: '2027-01-25'
  };
  var TRACK_LABEL = {
    practical: 'practica (31 dec)', python: 'Python-opdracht 2 (6 jan)', sim: 'simulatie-opdracht (18 jan)',
    exam: 'het tentamen', examprep: 'het tentamen'
  };

  function D() { return DS.date; }

  function resolve(d, settings) {
    var out = { id: d.id, title: d.title, kind: d.kind, resit: !!d.resit, note: d.note || '', checklist: d.checklist || null,
      start: d.start, end: d.end || null, groupUnknown: false, prep: d.prep || null };
    if (d.id === 'reflect') {
      out.start = settings.reflectionDate ? D().add(settings.reflectionDate, -1) : null;
    }
    if (d.slots) {
      var found = null;
      if (settings.group) {
        d.slots.forEach(function (s) { if (s.groups.indexOf(settings.group) >= 0) found = s; });
      }
      if (!found) {
        d.slots.forEach(function (s) { if (!found && s.lang === settings.lang) found = s; });
        out.groupUnknown = true;
        if (found) found = { start: found.start.slice(0, 10), end: null };
      }
      if (found) { out.start = found.start; out.end = found.end || null; }
    }
    return out;
  }

  /* Alle momenten, op volgorde; zonder datum achteraan. */
  function events(deadlines, settings) {
    return (deadlines || []).map(function (d) { return resolve(d, settings); }).sort(function (a, b) {
      if (!a.start) return 1;
      if (!b.start) return -1;
      return a.start < b.start ? -1 : a.start > b.start ? 1 : 0;
    });
  }

  function endOf(ev) {
    var s = ev.end || ev.start;
    return s ? D().parse(s) : null;
  }

  function upcoming(deadlines, settings, now, n) {
    return events(deadlines, settings).filter(function (e) {
      return e.start && e.kind !== 'lecture' && (settings.showResits || !e.resit) && endOf(e) >= now;
    }).slice(0, n || 3);
  }

  function trackInfo(settings, today) {
    var resit = today > EXAM && settings.examPassed === false;
    return {
      due: {
        practical: '2026-12-31', python: '2027-01-05', sim: '2027-01-17',
        exam: resit ? '2027-02-14' : '2027-01-22',
        examprep: resit ? '2027-02-18' : '2027-01-26'
      },
      resit: resit,
      block: resit ? ['2027-02-15', '2027-02-16', '2027-02-17', '2027-02-18'] : ['2027-01-23', '2027-01-24', '2027-01-25', '2027-01-26']
    };
  }

  /* Hoofdstukken ('u02') of losse lessen ('u07.l1') die vóór een eigen toets af moeten (deadline met 'prep').
     Na die dag geldt weer de gewone planning. */
  function prepMap(deadlines, today) {
    var map = {};
    (deadlines || []).forEach(function (d) {
      if (!d.prep || !d.start || d.start.slice(0, 10) <= today) return;
      var due = D().add(d.start.slice(0, 10), -1);
      d.prep.forEach(function (unit) {
        if (!map[unit] || due < map[unit].due) map[unit] = { due: due, track: d.id, label: d.label || d.title };
      });
    });
    return map;
  }

  function collect(state, units, today, info, prep) {
    var list = [], doneToday = [];
    units.forEach(function (u) {
      u.lessons.forEach(function (l, i) {
        var p = state.lessons[l.id];
        var item = { id: l.id, minutes: l.minutes || 12, unit: u.id, track: u.track, mode: l.mode || 'normal', order: u.order * 100 + i };
        var resitRedo = info.resit && (u.track === 'examprep') && p && p.done && p.last <= EXAM;
        if (p && p.done && !resitRedo) {
          if (p.doneOn === today) { item.done = true; doneToday.push(item); }
          return;
        }
        var due = info.due[u.track] || info.due.exam;
        item.due = due >= today ? due : null;
        item.sort = SORT[u.id] || '2027-01-15';
        if (state.settings.deferLow && u.track === 'exam' && (l.exam || 0) <= 1) {
          item.due = null;
          item.sort = '2027-01-28';
        }
        if (!item.due && due < today) item.sort = '2027-03-01';
        /* geldt ook met 'minder belangrijke lessen later': dat gewicht gaat over het tentamen in januari */
        var first = prep[l.id] || prep[u.id];
        if (first) {
          item.track = first.track;
          item.label = first.label;
          item.due = first.due;
          item.sort = '2026-01-01';
        }
        list.push(item);
      });
    });
    return { list: list, doneToday: doneToday };
  }

  function isStudy(settings, date) {
    return settings.studyDays.indexOf(D().dow(date)) >= 0 && settings.blocked.indexOf(date) < 0;
  }

  function studyIndex(settings, date) {
    var n = 0, d = ANCHOR;
    while (d < date) {
      if (settings.studyDays.indexOf(D().dow(d)) >= 0) n++;
      d = D().add(d, 1);
    }
    return n;
  }

  function makeDays(state, deadlines, today, info) {
    var s = state.settings, busy = {}, days = [], d, i, horizon, idx;
    events(deadlines, s).forEach(function (e) {
      if (e.resit || !e.start) return;
      if (e.end && e.end.slice(0, 10) !== e.start.slice(0, 10)) return;
      if (e.kind === 'deliverable' || e.kind === 'exam' || e.kind === 'presentation') {
        var day = e.start.slice(0, 10);
        busy[day] = e.title;
        /* de dag voor een toets met eigen leerstof is juist een volle studiedag */
        if (!e.prep) busy[D().add(day, -1)] = busy[D().add(day, -1)] || ('Morgen: ' + e.title);
      }
    });
    horizon = D().add(today, 21) > '2027-02-28' ? D().add(today, 21) : '2027-02-28';
    var hasItems = Object.keys(state.items).length > 0;
    var dueNow = Object.keys(state.items).some(function (k) { return state.items[k].due <= today; });
    idx = studyIndex(s, today);
    for (i = 0, d = today; d <= horizon && i < 220; i++, d = D().add(d, 1)) {
      var study = isStudy(s, d);
      var cap = study ? s.minutesPerDay : 0;
      if (busy[d]) cap = Math.round(cap / 2);
      var isReview = false;
      if (s.studyDays.indexOf(D().dow(d)) >= 0) {
        isReview = study && idx % 4 === 3 && (d > today || hasItems);
        idx++;
      }
      var review = isReview ? Math.round(cap / 2) : ((d === today ? dueNow : true) ? Math.min(10, cap) : 0);
      days.push({ date: d, study: study, capacity: cap, review: review, isReview: isReview, free: cap - review,
        busy: busy[d] || null, inBlock: info.block.indexOf(d) >= 0, lessons: [] });
    }
    return days;
  }

  function assign(days, queue, perDay) {
    var rest = queue.slice();
    days.forEach(function (day) {
      var left = day.leftover;
      while (rest.length && left > 0) {
        var it = rest[0];
        var fits = it.minutes <= left + 5 || (!day.lessons.length && it.minutes > perDay);
        if (!fits) break;
        rest.shift();
        day.lessons.push(it);
        left -= it.minutes;
      }
    });
    return rest;
  }

  function isLate(days, rest) {
    var late = rest.filter(function (it) { return it.due; });
    days.forEach(function (day) {
      day.lessons.forEach(function (it) { if (!it.done && it.due && day.date > it.due) late.push(it); });
    });
    return late;
  }

  function build(state, units, deadlines, today) {
    var info = trackInfo(state.settings, today);
    var got = collect(state, units, today, info, prepMap(deadlines, today));
    var days, rest, late;

    function attempt(compare) {
      days = makeDays(state, deadlines, today, info);
      var queue = got.list.slice();

      /* Gereserveerd blok voor examentraining; de laatste dag voor het proeftentamen. */
      var blockDays = days.filter(function (d) {
        var n = info.block.indexOf(d.date);
        return n >= 0 && n < info.block.length - 1 && state.settings.blocked.indexOf(d.date) < 0;
      });
      var prep = queue.filter(function (it) { return it.track === 'examprep'; });
      if (blockDays.length && prep.length) {
        queue = queue.filter(function (it) { return it.track !== 'examprep'; });
        var last = blockDays[blockDays.length - 1];
        var early = blockDays.length > 1 ? blockDays.slice(0, -1).filter(function (d) { return d.study; }) : [];
        if (!early.length) early = blockDays.length > 1 ? blockDays.slice(0, -1) : blockDays;
        var normal = prep.filter(function (it) { return it.mode !== 'exam'; });
        normal.forEach(function (it, i) { early[Math.floor(i * early.length / normal.length)].lessons.push(it); });
        prep.forEach(function (it) { if (it.mode === 'exam') last.lessons.push(it); });
      }
      days.forEach(function (d) {
        d.leftover = d.inBlock ? 0 : d.free;
        if (d.inBlock && info.block.indexOf(d.date) === info.block.length - 1) d.review = Math.min(20, d.capacity);
      });
      if (days.length) {
        got.doneToday.forEach(function (it) { days[0].leftover -= it.minutes; });
        days[0].lessons = got.doneToday.concat(days[0].lessons);
      }
      queue.sort(compare);
      rest = assign(days, queue, state.settings.minutesPerDay);
      late = isLate(days, rest);
    }

    function bySort(a, b) { return a.sort < b.sort ? -1 : a.sort > b.sort ? 1 : a.order - b.order; }
    function byDue(a, b) {
      var x = a.due || '9999', y = b.due || '9999';
      return x < y ? -1 : x > y ? 1 : bySort(a, b);
    }
    attempt(bySort);
    if (late.length) attempt(byDue); /* krap: dan gaat de vroegste deadline voor */

    var warnings = [], seen = {};
    late.sort(byDue).forEach(function (it) {
      if (seen[it.due]) return;
      seen[it.due] = true;
      var minutes = got.list.reduce(function (sum, x) { return sum + (x.due && x.due <= it.due ? x.minutes : 0); }, 0);
      var effective = days.reduce(function (sum, d) {
        return sum + (d.date <= it.due && !d.inBlock ? d.capacity / state.settings.minutesPerDay : 0);
      }, 0);
      var needed = effective > 0 ? Math.ceil((minutes / effective + 10) / 5) * 5 : 999;
      if (needed <= state.settings.minutesPerDay) needed = state.settings.minutesPerDay + 5;
      warnings.push({ track: it.track, due: it.due, label: it.label || TRACK_LABEL[it.track] || 'je deadline', needed: needed, prep: !!it.label });
    });

    return {
      days: days,
      today: days[0],
      warnings: warnings,
      unscheduled: rest.map(function (x) { return x.id; }),
      remaining: got.list.length,
      remainingMinutes: got.list.reduce(function (sum, x) { return sum + x.minutes; }, 0),
      resit: info.resit
    };
  }

  /* Eenmaal per dag: kijk of je achterloopt en bewaar de nieuwe planning. */
  function refresh(state, units, deadlines, today) {
    var snap = state.planSnapshot;
    var plan = build(state, units, deadlines, today);
    if (!snap || snap.made < today) {
      var missed = 0;
      if (snap) {
        Object.keys(snap.byDay).forEach(function (date) {
          if (date >= today) return;
          snap.byDay[date].forEach(function (id) {
            if (!(state.lessons[id] && state.lessons[id].done)) missed++;
          });
        });
      }
      state.behind = missed ? { date: today, count: missed } : null;
      var byDay = {};
      plan.days.slice(0, 21).forEach(function (d) {
        byDay[d.date] = d.lessons.filter(function (l) { return !l.done; }).map(function (l) { return l.id; });
      });
      if (units.length) state.planSnapshot = { made: today, byDay: byDay };
    }
    return plan;
  }

  function ics(deadlines, settings) {
    function esc(s) { return String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1'); }
    function stamp(s) { return s.replace(/[-:]/g, '') + (s.length > 10 ? '00' : ''); }
    var out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//RegelRoute//NL', 'CALSCALE:GREGORIAN'];
    events(deadlines, settings).forEach(function (e) {
      if (!e.start || (e.resit && !settings.showResits)) return;
      out.push('BEGIN:VEVENT', 'UID:' + e.id + '@regelroute', 'DTSTAMP:20261207T000000Z');
      if (e.start.length > 10) {
        out.push('DTSTART:' + stamp(e.start));
        if (e.end && e.end.length > 10) out.push('DTEND:' + stamp(e.end));
      } else {
        out.push('DTSTART;VALUE=DATE:' + stamp(e.start));
        out.push('DTEND;VALUE=DATE:' + stamp(D().add((e.end || e.start).slice(0, 10), 1)));
      }
      out.push('SUMMARY:' + esc(e.title));
      if (e.note) out.push('DESCRIPTION:' + esc(e.note));
      out.push('BEGIN:VALARM', 'TRIGGER:-P2D', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(e.title), 'END:VALARM', 'END:VEVENT');
    });
    out.push('END:VCALENDAR');
    return out.join('\r\n') + '\r\n';
  }

  DS.plan = { build: build, refresh: refresh, events: events, upcoming: upcoming, resolve: resolve, ics: ics, endOf: endOf,
    EXAM: EXAM, RESIT: RESIT };
})();
