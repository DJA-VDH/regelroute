/* Alle deadlines van het vak. Datums in lokale tijd, 'YYYY-MM-DD' of 'YYYY-MM-DDTHH:MM'. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};

  function slot(lang, groups, start, end) { return { lang: lang, groups: groups, start: start, end: end }; }
  function range(a, b) { var r = [], i; for (i = a; i <= b; i++) r.push(i); return r; }

  function practicalChecklist() {
    var out = [];
    [['lt', 'LTspice'], ['dc', 'DC-motor'], ['pid', 'Analoge PID'], ['mech', 'Mechanica tips & tricks'], ['tune', 'PID-tuning']]
      .forEach(function (p) {
        out.push({ id: 'prac.' + p[0] + '.pre', text: p[1] + ': pre-assessment' });
        out.push({ id: 'prac.' + p[0] + '.att', text: p[1] + ': aanwezig en meegedaan' });
        out.push({ id: 'prac.' + p[0] + '.post', text: p[1] + ': post-assessment ≥ 80%' });
      });
    return out;
  }

  DS.deadlines = [
    { id: 'py1', start: '2026-11-24', title: 'Python-opdracht 1 inleveren', kind: 'deliverable' },

    /* prep: de planning zet deze hoofdstukken en lessen vóór de toets (volgens de leeruitkomsten van het vak);
       u07.l1 en u07.l2 zijn massa-veer-demper en elektrische systemen */
    { id: 'modelexam', start: '2026-12-15', title: 'Tentamen modelleren', kind: 'exam',
      prep: ['u02', 'u03', 'u04', 'u07.l1', 'u07.l2', 'u08', 'u14', 'u15'], label: 'het tentamen modelleren (15 dec)',
      note: 'Tijd en lokaal: zie je digirooster.',
      /* het tentamenpad op het tabblad Leerpad, in de volgorde van de leeruitkomsten */
      path: [
        { title: 'Wat is een differentiaalvergelijking?', goals: 'leerdoel 1 en 8', color: '#1CB0F6', lessons: ['u02.l1', 'u02.l2', 'u02.l5', 'u02.l6'] },
        { title: 'Zelf een model opstellen', goals: 'leerdoel 2', color: '#00A98F', lessons: ['u02.l3', 'u02.l4', 'u07.l1', 'u07.l2', 'u08.l1', 'u08.l2', 'u08.l3'] },
        { title: 'Eerste orde oplossen', goals: 'leerdoel 3', color: '#A560E8', lessons: ['u03.l1', 'u03.l2', 'u03.l3', 'u03.l4', 'u03.l5'] },
        { title: 'Tweede orde oplossen', goals: 'leerdoel 4 en 5', color: '#E58600', lessons: ['u04.l1', 'u04.l2', 'u04.l3', 'u04.l4'] },
        { title: 'Lineariseren', goals: 'leerdoel 6', color: '#6A7BD1', lessons: ['u14.l1', 'u14.l2', 'u14.l3', 'u14.l4', 'u14.l5'] },
        { title: 'Numerieke methoden', goals: 'leerdoel 7', color: '#E04848', lessons: ['u15.l1', 'u15.l2', 'u15.l3', 'u15.l4'] },
        { title: 'Als je tijd over hebt', extra: true, color: '#5B7280', lessons: ['u04.l5', 'u08.l4', 'u15.l5', 'u15.l6'] }
      ] },

    { id: 'lec4', start: '2026-12-17', title: 'College: systeemkarakteristieken', kind: 'lecture' },
    { id: 'lec5', start: '2027-01-05', title: 'College: frequentie-analyse', kind: 'lecture' },
    { id: 'lec6', start: '2027-01-12', title: 'College: PID-tuning (Ziegler–Nichols)', kind: 'lecture' },
    { id: 'lec7', start: '2027-01-19', title: 'College: regelsysteem ontwerpen', kind: 'lecture' },

    { id: 'prac', start: '2026-12-31T23:59', title: 'Alle 5 practica afgerond', kind: 'practical',
      note: 'Volgens Brightspace: afronden vóór 2027.', checklist: practicalChecklist() },
    { id: 'py2', start: '2027-01-06T23:59', title: 'Python-opdracht 2 inleveren', kind: 'deliverable',
      checklist: [
        { id: 'py2.code', text: 'Dashboard werkt en ik kan elke regel uitleggen' },
        { id: 'py2.zip', text: 'Repository gezipt' },
        { id: 'py2.invite', text: 'Practicumdocent uitgenodigd op GitHub' },
        { id: 'py2.submit', text: 'Ingeleverd op Brightspace' }
      ] },
    { id: 'py2oral', start: '2027-01-04', end: '2027-01-10', title: 'Python mondelinge beoordeling', kind: 'presentation',
      note: 'Ergens in week 1: zie je digirooster.' },
    { id: 'mid', start: '2027-01-12', title: 'Tussentijdse oplevering (mechanica werkt)', kind: 'presentation',
      note: 'Hele projectgroep aanwezig. Elektronica hoeft nog niet. Geef en ontvang actief feedback.',
      slots: [
        slot('nl', [1, 2, 5, 6, 9, 10], '2027-01-12T12:30', '2027-01-12T13:30'),
        slot('nl', [3, 4, 7, 8, 11, 12, 26], '2027-01-12T13:30', '2027-01-12T14:30'),
        slot('en', [13, 14, 17, 18, 21, 22], '2027-01-12T10:30', '2027-01-12T11:30'),
        slot('en', [15, 16, 19, 20, 23, 24], '2027-01-12T11:30', '2027-01-12T12:30')
      ],
      checklist: [{ id: 'mid.mech', text: 'Mechanisch systeem af en werkend' }] },
    { id: 'sim', start: '2027-01-18T09:00', title: 'Simulatie-notebook inleveren + presenteren', kind: 'deliverable',
      checklist: [
        { id: 'sim.time', text: 'Tijddomein: niet-lineair én lineair, alleen NumPy en Matplotlib' },
        { id: 'sim.inputs', text: 'Minstens 2 ingangen, stapgrootte en parameters onderzocht' },
        { id: 'sim.s', text: 's-domein: plant, regelaar en gesloten lus' },
        { id: 'sim.pz', text: 'Pool-nulpuntplot en karakteristieken uitgelegd' },
        { id: 'sim.md', text: 'Uitleg in markdown en commentaar bij alle code' },
        { id: 'sim.submit', text: 'Notebook ingeleverd' }
      ] },
    { id: 'testplan', start: '2027-01-20', title: 'Testplan inleveren en bespreken', kind: 'deliverable',
      note: 'Telt voor 10% van het projectcijfer. De les is gesplitst per klas, kijk in je rooster.',
      slots: [
        slot('nl', range(1, 12).concat([26]), '2027-01-20', null),
        slot('en', range(13, 24), '2027-01-22', null)
      ],
      checklist: [{ id: 'testplan.doc', text: 'Testplan ingeleverd op Brightspace' }] },
    { id: 'exam', start: '2027-01-27', title: 'ANS-tentamen regeltechniek', kind: 'exam',
      note: 'Neem mee: studentenkaart/ID, wetenschappelijke (niet-grafische) rekenmachine, pen. Het formuleblad is digitaal beschikbaar.' },
    { id: 'docs', start: '2027-02-01T09:00', title: 'Eindoplevering: documentatie inleveren', kind: 'deliverable',
      checklist: [{ id: 'docs.submit', text: 'Eén groepslid heeft alles ingeleverd' }] },
    { id: 'demo', start: '2027-02-02', title: 'Eindoplevering: demonstratie', kind: 'presentation',
      note: 'Hele groep aanwezig, product werkt.',
      slots: [
        slot('nl', range(1, 6).concat([26]), '2027-02-02T10:30', '2027-02-02T12:30'),
        slot('nl', range(7, 12), '2027-02-02T12:30', '2027-02-02T14:30'),
        slot('en', range(13, 18), '2027-02-04T08:30', '2027-02-04T10:30'),
        slot('en', range(19, 24), '2027-02-04T10:30', '2027-02-04T12:30')
      ] },
    { id: 'reflect', start: null, title: 'Persoonlijke reflectie inleveren', kind: 'personal',
      note: '24 uur vóór je laatste coachingsessie. Vul de datum van die sessie in bij Profiel.',
      checklist: [{ id: 'reflect.submit', text: 'Reflectie (± halve pagina) ingeleverd' }] },

    { id: 'mid.re', resit: true, start: '2027-01-18', end: '2027-01-31', title: 'Herkansing tussentijdse oplevering', kind: 'resit',
      note: 'Tijdens je coachingsessie in week 3 of 4.' },
    { id: 'py.re', resit: true, start: '2027-01-25', end: '2027-01-29', title: 'Herkansing Python', kind: 'resit' },
    { id: 'prac.re', resit: true, start: '2027-01-25', end: '2027-01-31', title: 'Inhaalmoment gemiste practica', kind: 'resit',
      note: 'Week 4: laat zien dat je de gemiste practica zelf hebt gedaan.' },
    { id: 'sim.re', resit: true, start: '2027-02-01T09:00', title: 'Herkansing simulatie-notebook', kind: 'resit' },
    { id: 'docs.re', resit: true, start: '2027-02-07T09:00', title: 'Herkansing documentatie', kind: 'resit',
      note: 'Let op: de Nederlandse pagina zegt ma 8 feb, de Engelse "Monday Feb 7" (dat is een zondag). Houd 7 feb aan en vraag het na.' },
    { id: 'demo.re', resit: true, start: '2027-02-08', end: '2027-02-14', title: 'Herkansing demonstratie', kind: 'resit',
      note: 'Week 6: zie digirooster.' },
    { id: 'exam.re', resit: true, start: '2027-02-19', title: 'Herkansing ANS-tentamen', kind: 'resit' },
    { id: 'reflect.re', resit: true, start: '2027-02-21', title: 'Herkansing reflectie: gesprek afgerond', kind: 'resit',
      note: 'Uiterlijk eind week 7.' }
  ];
})();
