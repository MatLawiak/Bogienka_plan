/* Plan Bogny: karty, ogród w tle, narzędzia. Bez bibliotek i bez wysyłania danych. */
(() => {
'use strict';
const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const C = { deep:'#22382C', green:'#4A6B52', sage:'#8FA58A', mist:'#DBE3D2', paper:'#FBF8F1', beige:'#F1EBDD', sand:'#D9CBB0', terra:'#A94A28', water:'#C6D5D2' };

/* ============ zapis w przeglądarce ============ */
const KEY = 'bogna-plan-v1';
const blank = () => ({ days: {}, chk: {}, wheel: {}, seen: {}, mail: {}, last: null, anim: null, fun: true });
let db = blank();
try { db = Object.assign(db, JSON.parse(localStorage.getItem(KEY)) || {}); } catch { /* prywatne okno */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* bez zapisu też działa */ } };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const anim = () => db.anim === null ? !calm : db.anim;
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => iso(new Date());
const daysTo = (y, m, d) => { const n = new Date(); return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5); };
const plDays = n => n === 1 ? 'dzień' : 'dni';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nb = s => s.replace(/(^|[\s(„>])([wziaouWZIAOU]) (?=\S)/g, '$1$2 ');
const link = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const tel = (n, t) => `<a href="tel:${n}">${t}</a>`;

/* ============ rysunki ============ */
let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
function tree(x, y, r, t) { // t: 0 = grudzień, 1 = maj
  const n = 8 + Math.floor(rnd() * 5), off = rnd() * 6; let d = '';
  for (let i = 0; i < n; i++) { const a = off + i * 6.283 / n, l = r * (.6 + rnd() * .34); d += `M${x} ${y}l${(Math.cos(a) * l).toFixed(1)} ${(Math.sin(a) * l).toFixed(1)}`; }
  const bloom = t > .62 && rnd() > .72;
  const fill = bloom ? mix(C.sand, '#D98F6F', t * .7) : mix('#EEF1EC', C.sage, Math.min(1, t * 1.25));
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" fill-opacity="${(.35 + t * .5).toFixed(2)}" stroke="${C.deep}" stroke-width="2" stroke-opacity="${(.35 + t * .5).toFixed(2)}"/><path d="${d}" stroke="${C.deep}" stroke-width="1.6" fill="none" opacity=".65"/>`;
}

const manat = (prop = '') => {
  const p = {
    kask: `<path d="M196 62a42 36 0 0 1 82 4l12 5-104 0z" fill="${C.terra}" stroke="${C.deep}" stroke-width="4" stroke-linejoin="round"/><path d="M230 32q6-7 14 0v36h-14z" fill="#C96A45" stroke="${C.deep}" stroke-width="3"/>`,
    okulary: `<g fill="rgba(255,255,255,.55)" stroke="${C.deep}" stroke-width="4"><circle cx="234" cy="92" r="16"/><circle cx="272" cy="90" r="13"/><path d="M250 91h9M218 90l-26-8" fill="none"/></g>`,
    szalik: `<path d="M184 48q-14 56 8 112l20-6q-18-54-6-106z" fill="${C.terra}" stroke="${C.deep}" stroke-width="4"/><path d="M194 150l-12 46 22 4 8-48z" fill="${C.terra}" stroke="${C.deep}" stroke-width="4"/><path d="M186 84l22-2M188 120l20-5M188 180l20 4" stroke="${C.sand}" stroke-width="5"/>`,
    kwiat: `<g transform="translate(214 50)"><path d="M0 4q-4 14 4 22" stroke="${C.green}" stroke-width="5" fill="none"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-12" rx="8" ry="12" fill="#D98F6F" stroke="${C.deep}" stroke-width="2.5" transform="rotate(${a})"/>`).join('')}<circle r="6" fill="${C.sand}" stroke="${C.deep}" stroke-width="2.5"/></g>`,
    krawat: `<path d="M232 152l14-2 4 12-6 42-13 8-10-14 8-34z" fill="${C.terra}" stroke="${C.deep}" stroke-width="4" stroke-linejoin="round"/>`,
    recznik: `<path d="M190 60q36-38 80 2l-6 14q-34-18-70 0z" fill="${C.paper}" stroke="${C.deep}" stroke-width="4"/><path d="M204 58q26-20 52 0" stroke="${C.terra}" stroke-width="5" fill="none"/>`
  }[prop] || '';
  return `<svg viewBox="0 0 320 220" aria-hidden="true"><g class="m-all"><g class="m-tail"><path d="M66 112Q34 66 12 84Q-4 112 12 140Q34 156 66 116Z" fill="#8D9B92" stroke="${C.deep}" stroke-width="4"/></g><path d="M50 112C72 58 150 36 214 48C268 54 300 84 300 118C300 152 262 166 222 170C146 180 78 160 50 112Z" fill="#A3B0A6" stroke="${C.deep}" stroke-width="4"/><path d="M96 150C138 168 200 168 240 156C200 182 130 178 96 150Z" fill="#C4CEC4"/><path d="M112 74q-8 14-4 30M134 66q-8 14-4 30" stroke="${C.deep}" stroke-width="2.5" fill="none" opacity=".4"/><ellipse cx="276" cy="126" rx="34" ry="27" fill="#C4CEC4" stroke="${C.deep}" stroke-width="4"/><path d="M256 140q20 12 42-2" stroke="${C.deep}" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="274" cy="114" rx="3.5" ry="5" fill="${C.deep}"/><ellipse cx="290" cy="113" rx="3.5" ry="5" fill="${C.deep}"/><path d="M262 126l-14-2M262 132l-13 4M298 124l12-4M299 130l12 1" stroke="${C.deep}" stroke-width="2"/><circle cx="234" cy="92" r="6.5" fill="${C.deep}"/><circle cx="236.500" cy="89.500" r="2" fill="#fff"/><circle cx="272" cy="90" r="5" fill="${C.deep}"/><rect class="lid" x="225" y="83" width="18" height="18" fill="#A3B0A6"/><ellipse cx="222" cy="114" rx="11" ry="6" fill="${C.terra}" opacity=".28"/>${p}<g class="m-fl"><path d="M166 142Q150 176 168 202Q190 208 196 150Z" fill="#8D9B92" stroke="${C.deep}" stroke-width="4" stroke-linejoin="round"/><path d="M168 194l4 6M176 196l2 6" stroke="${C.deep}" stroke-width="2.500"/></g></g></svg>`;
};
const golab = (prop = '') => {
  const p = {
    stempel: `<g transform="translate(112 46) rotate(18)"><rect x="-4" y="-18" width="9" height="18" rx="4" fill="${C.terra}" stroke="${C.deep}" stroke-width="3"/><rect x="-13" y="-2" width="27" height="10" rx="2" fill="${C.terra}" stroke="${C.deep}" stroke-width="3"/></g>`,
    list: `<g transform="translate(116 46) rotate(-8)"><rect x="-13" y="-8" width="32" height="22" fill="${C.paper}" stroke="${C.deep}" stroke-width="3"/><path d="M-13-8l16 13 16-13" fill="none" stroke="${C.deep}" stroke-width="3"/></g>`,
    rogal: `<path d="M102 40q16-12 30 4q4 8-2 12q-6-16-24-8q-8-2-4-8z" fill="#D9A05B" stroke="${C.deep}" stroke-width="3"/><path d="M112 38l4 8M122 40l1 8" stroke="${C.paper}" stroke-width="3"/>`,
    krawat: `<path d="M88 62l9 0 4 22-8 8-7-9z" fill="${C.terra}" stroke="${C.deep}" stroke-width="3"/>`,
    czapka: `<path d="M72 22q12-22 30 0z" fill="${C.terra}" stroke="${C.deep}" stroke-width="3"/><circle cx="87" cy="8" r="5" fill="${C.paper}" stroke="${C.deep}" stroke-width="2.500"/><path d="M70 23h34" stroke="${C.paper}" stroke-width="7"/><path d="M70 19h34M70 27h34" stroke="${C.deep}" stroke-width="2"/>`
  }[prop] || '';
  return `<svg viewBox="0 0 130 120" aria-hidden="true"><g class="g-all"><g stroke="${C.terra}" stroke-width="5" stroke-linecap="round" fill="none"><path class="leg1" d="M54 88v22h10"/><path class="leg2" d="M66 88v22h10"/></g><path d="M4 82L34 60L40 78Z" fill="#6F7E86" stroke="${C.deep}" stroke-width="3" stroke-linejoin="round"/><path d="M26 66C34 44 66 44 84 54C98 66 92 92 66 94C42 96 24 84 26 66Z" fill="#9DABB2" stroke="${C.deep}" stroke-width="3.500"/><path class="g-wing" d="M34 62C50 52 70 60 72 70C62 86 42 84 30 76Z" fill="#7D8C94" stroke="${C.deep}" stroke-width="3"/><path d="M42 72l22-4M44 78l16-2" stroke="${C.deep}" stroke-width="2.500"/><g class="g-head"><path d="M68 58C68 40 72 22 88 22C104 22 106 40 98 52C96 60 92 66 86 68Z" fill="#7C9A86" stroke="${C.deep}" stroke-width="3.500"/><path d="M72 34C74 24 82 20 90 22C102 24 104 36 99 44C90 48 78 46 72 34Z" fill="#9DABB2"/><path d="M102 34l15 5-15 6z" fill="${C.sand}" stroke="${C.deep}" stroke-width="3" stroke-linejoin="round"/><circle cx="90" cy="34" r="6" fill="#E08A4F" stroke="${C.deep}" stroke-width="2.500"/><circle cx="91" cy="34" r="2.300" fill="${C.deep}"/>${p}</g></g></svg>`;
};

/* ============ dane ============ */
const STEPS = {
  ruch: { 5: 'Wstań i przez 5 minut rozciągaj plecy i szyję.', 15: 'Idź na 15 minut spaceru, najlepiej zanim się ściemni.', 60: 'Joga albo długi spacer. Telefon zostaje w kieszeni.' },
  ziemia: { 5: 'Podlej rośliny i obejrzyj jeden liść z bliska.', 15: 'Wysiej rzeżuchę albo rzodkiewkę na parapecie.', 60: 'Rozrysuj jedną grządkę na wiosnę. Ołówkiem, na kalce.' },
  ludzie: { 5: 'Napisz do jednej osoby: „Co u Ciebie?”', 15: 'Zadzwoń do kogoś, z kim nie rozmawiasz o pracy.', 60: 'Umów się z kimś na herbatę, dziś albo w tym tygodniu.' },
  cisza: { 5: 'Zanieś telefon do innego pokoju i 5 minut patrz przez okno.', 15: 'Zrób herbatę i wypij ją bez ekranu.', 60: 'Zamknij komputer. Dzisiejszy wieczór jest wolny.' },
  praca: { 5: 'Ustaw budzik na 17:00. Wtedy kończysz pracę, bez wyjątków.', 15: 'Zapisz trzy rzeczy, które przejęłaś w ostatnich dwóch latach. Przydadzą się w rozmowie o podwyżce.', 60: 'Zbierz umowę, aneksy i paski płac w jednym folderze.' },
  egzamin: { 5: 'Przeczytaj jeden artykuł Prawa budowlanego. Jeden.', 15: 'Rozwiąż 10 pytań testowych i sprawdź błędy.', 60: 'Jeden rozdział ustawy i pytania do niego. Potem koniec na dziś.' },
  szukanie: { 5: 'Otwórz stronę jednej poznańskiej pracowni i zapisz, który projekt Ci się podoba.', 15: 'Przerób jeden wpis w CV. Wzory są na karcie o CV.', 60: 'Przygotuj i wyślij jeden mail. Karta z mailem zrobi połowę roboty.' }
};
const GOTO = { egzamin: 'test', szukanie: 'mapa', praca: 'podwyzka', ziemia: 'zima', cisza: 'oddech', ruch: 'tydzien' };
const QS = [
  { k: 'energy', q: 'Ile masz dziś siły?', a: [['1', 'Resztki'], ['2', 'Trochę'], ['3', 'Sporo']] },
  { k: 'topic', q: 'Co dziś najbardziej ciąży?', a: [['praca', 'Praca i szef'], ['egzamin', 'Egzamin'], ['szukanie', 'Szukanie pracy'], ['ciezko', 'Nic konkretnego, po prostu ciężko']] },
  { k: 'need', q: 'Czego Ci brakuje?', a: [['ruch', 'Ruchu'], ['ziemia', 'Ziemi i zieleni'], ['ludzie', 'Ludzi'], ['cisza', 'Ciszy']] },
  { k: 'time', q: 'Ile masz na to czasu?', a: [['5', '5 minut'], ['15', 'Kwadrans'], ['60', 'Godzinę']] }
];
const MONTHS = [
  ['grudzień', 12, ['Podpisy pod praktyką: projekty i budowa', 'Mail do Garte, mają otwartą rekrutację', 'Prawo budowlane, 6 godzin w tygodniu']],
  ['styczeń', 1, ['Rozmowa o podwyżce', 'Portfolio, potem dwie pracownie w tygodniu', 'Od 18 stycznia składasz komplet wniosku']],
  ['luty', 2, ['11 lutego wniosek leży w izbie', 'Dalej dwie pracownie w tygodniu', 'Nauka: planowanie, KPA i BHP']],
  ['marzec', 3, ['Około połowy miesiąca izba podaje wykaz aktów', 'Rozmowy i oferty. Nowa umowa, potem wypowiedzenie', 'Pełny test na czas w każdą sobotę']],
  ['kwiecień', 4, ['Do 30 kwietnia druga rata, 1950 zł', 'Odpowiadasz na głos, jak na ustnym', 'Pierwsze grządki zamiast drugiej powtórki']],
  ['maj', 5, ['14 maja egzamin', 'W ostatnim tygodniu żadnych nowych tematów', 'Nie zaczynaj wtedy nowej pracy']]
];
const T0 = Date.UTC(2026, 11, 14), T1 = Date.UTC(2027, 4, 24);
const tx = (m, d) => (Date.UTC(m > 6 ? 2026 : 2027, m - 1, d) - T0) / (T1 - T0) * 100;
const TRACKS = [
  ['Umowa', [[12, 14, 1, 9], [1, 11, 2, 2], [3, 1, 4, 1]]], ['Izba', [[12, 14, 1, 16], [1, 18, 2, 10], [2, 13, 4, 29]]],
  ['Portfolio', [[12, 19, 1, 10], [1, 11, 2, 2]]], ['Firmy', [[12, 14, 1, 5], [1, 11, 2, 27], [3, 1, 4, 1]]], ['Nauka', [[12, 14, 2, 14], [2, 16, 3, 14], [3, 16, 5, 12]]]
];
const BRIDGE = [
  ['10 lat w projektach', 'Lista obiektów z Twoją rolą i etapem', 'Pracownia dostaje kogoś, kto sam poprowadzi temat.'],
  ['Pisma i procedury', 'Trzy sprawy w urzędzie: co, gdzie i jak długo', 'Uzgodnienia bez utraty tygodni.'],
  ['Przepisy i plany', 'Jedna strona analizy MPZP wybranej działki', 'Mniej poprawek na etapie zagospodarowania terenu.'],
  ['Agencja marketingowa', 'Plansza, którą rozumie laik', 'Czytelne plansze na konkurs i konsultacje z mieszkańcami.'],
  ['Własna działka', 'Zdjęcia nasadzeń po dwóch sezonach', 'Dobór roślin, które przeżyją.']
];
const GR = { k: ['Krajobraz', C.green], a: ['Architektura i place', C.terra], u: ['Urbanistyka', '#7A6A45'], m: ['Urzędy i miasto', C.deep] };
const FIRMS = [
  { n: 'Garte', g: 'k', x: 41, y: 86, f: 3, u: 'https://garte.pl/pl/aktualne-oferty', w: 'Swarzędz. Projektują, budują i pielęgnują zieleń: Park Piastowski w Gnieźnie, Rynek w Starym Koninie, Pobiedziska.', a: '„Przejmę stronę formalną parków i rynków, od uzgodnień po opis do przetargu.”', s: 'Otwarta rekrutacja: rekrutacja@garte.pl. Etat juniorski za 33 zł brutto/h pomiń.' },
  { n: 'Strefa Zieleni', g: 'k', x: 20, y: 74, f: 3, u: 'https://strefa-zieleni.com.pl/', w: 'Poznań i Wielkopolska. Parki zabytkowe w Kopaszewie i Kłóbce, inwentaryzacje drzew, konkursy.', a: '„Pisma do konserwatora wezmę na siebie i złożę plansze na konkurs.”', s: 'Bez zakładki kariera. Zaproponuj jeden projekt: biuro@strefa-zieleni.com.pl.' },
  { n: 'Rock & Flower', g: 'k', x: 9, y: 91, f: 2, u: 'https://rfstudio.pl/projekty-publiczne/', w: 'Pracownia założona w Poznaniu. City Park w Poznaniu, Country Park w Tarnowie Podgórnym, osiedla.', a: '„Połączę zieleń z projektem budynku, bo znam stronę architekta.”', s: 'Bez ogłoszeń. Kontakt do współzałożycielki: honorata@rfstudio.pl.' },
  { n: 'Starzak Strebicki', g: 'a', x: 65, y: 76, f: 3, u: 'https://www.starzakstrebicki.eu/', w: 'Poznań, Botaniczna 14. Place i urbanistyka: plac Mickiewicza w Poznaniu, plac Juranda w Szczytnie.', a: '„Umiem wytłumaczyć projekt mieszkańcom i urzędowi.”', s: 'Ogłaszają tylko staże, więc pisz wprost o współpracy: info@starzakstrebicki.eu.' },
  { n: 'APA Jacek Bułat', g: 'a', x: 58, y: 93, f: 2, u: 'https://tup.org.pl/xvi-konkurs-na-najlepiej-zagospodarowana-przestrzen-publiczna-w-polsce/', l: 'nagroda TUP', w: 'Rynek Łazarski w Poznaniu, nagroda Towarzystwa Urbanistów Polskich.', a: '„Rynek w środku miasta to dziesiątki uzgodnień. W tym jestem dobra.”', s: 'Strony pracowni nie udało się znaleźć. Kontakt przez izbę lub SARP.' },
  { n: 'Studio ADS', g: 'a', x: 83, y: 90, f: 1, u: 'https://studioads.pl/kontakt/', w: 'Poznań. Głównie budynki, z przestrzeni publicznej koncepcja placu Kolegiackiego.', a: '„Poprowadzę zagospodarowanie terenu i formalności przy waszych budynkach.”', s: 'Przyjmują zgłoszenia: praca@studioads.pl. Opcja zapasowa.' },
  { n: 'ZZM', g: 'm', x: 33, y: 37, f: 3, u: 'https://bip.poznan.pl/bip/zarzad-zieleni-miejskiej,61/oferty-pracy/', w: 'Zarząd Zieleni Miejskiej. Parki, skwery i place zabaw w Poznaniu.', a: '„Sprawdzę dokumentację od projektantów i poprowadzę uzgodnienia.”', s: '12 grudnia nie było naborów. Zaglądaj do BIP raz w tygodniu.' },
  { n: 'PIM', g: 'm', x: 54, y: 44, f: 2, u: 'https://pim.poznan.pl/oferty-pracy/aktualne', w: 'Poznańskie Inwestycje Miejskie. Ulice, szkoły, zielono-niebieska infrastruktura.', a: '„Koordynacja, pisma i terminy w jednej osobie.”', s: '12 grudnia nie było ofert.' },
  { n: 'Biuro rewitalizacji', g: 'm', x: 67, y: 30, f: 2, u: 'https://bip.poznan.pl/bip/oferty-pracy/', w: 'Urząd Miasta Poznania. Projekty miejskie z pieniędzy unijnych.', a: '„Mam rozliczony projekt unijny i przygotowany przetarg.” Tylko jeśli to prawda.', s: 'Dwa nabory do 14 grudnia 2026. Wymagały roku przy projektach z UE.' },
  { n: 'MPU', g: 'm', x: 80, y: 14, f: 3, u: 'https://www.mpu.pl/mim/wortals/mpu/-,p,56995,58171,59176.html', w: 'Miejska Pracownia Urbanistyczna. Plany miejscowe i plan ogólny Poznania.', a: '„Dziesięć lat czytałam plany od strony projektanta. Wiem, które zapisy blokują inwestycję.”', s: '12 grudnia nie było naborów. Jesienią wymagali architektury, GIS i SketchUpa.' },
  { n: 'WBPP', g: 'm', x: 93, y: 27, f: 2, u: 'https://wbpp.poznan.pl/', w: 'Wielkopolskie Biuro Planowania Przestrzennego. Plan województwa i audyt krajobrazowy.', a: '„Przełożę przepisy na język zrozumiały dla gmin.”', s: 'Na stronie nie ma naborów. Zadzwoń: 61 64 15 700.' },
  { n: 'Koncept', g: 'u', x: 53, y: 17, f: 2, u: 'https://wielen.pl/aktualnosci/podpisanie-umowy-na-sporzadzenie-planu-ogolnego-gminy-wielen.html', l: 'umowa z Wieleniem', w: 'Pracownia urbanistyczna Michała Chlebowskiego z Poznania. Plany ogólne gmin, na przykład Wielenia.', a: '„Procedura planistyczna i pisma do gmin wiejskich od pierwszego dnia.”', s: 'Strony WWW nie udało się znaleźć. Sprawdź w rejestrze firm.' }
];
const MAILS = [
  ['Garte', 'rekrutacja@garte.pl', 'Park Piastowski w Gnieźnie'], ['Atelier Starzak Strebicki', 'info@starzakstrebicki.eu', 'plac Mickiewicza w Poznaniu'],
  ['Strefa Zieleni', 'biuro@strefa-zieleni.com.pl', 'rewitalizacja parku w Kopaszewie'], ['Rock & Flower Studio', 'honorata@rfstudio.pl', 'Country Park w Tarnowie Podgórnym']
];
const CV = [
  ['Przygotowywanie dokumentacji i pism', 'Prowadziłam wnioski i uzgodnienia dla [liczba] inwestycji: warunki zabudowy, pozwolenia, gestorzy sieci, konserwator.'],
  ['Znajomość prawa budowlanego', 'Sprawdzałam zgodność projektów z MPZP i warunkami technicznymi, od analizy działki po zagospodarowanie terenu.'],
  ['Praca w agencji marketingowej', 'Przygotowywałam plansze i prezentacje, na podstawie których inwestor podejmował decyzje.'],
  ['Obsługa programów graficznych', '[AutoCAD, SketchUp, Photoshop, Lumion]: projekty zagospodarowania terenu i wizualizacje.'],
  ['Zainteresowania: ogród', 'Od [liczba] lat prowadzę własną działkę: dobór roślin, nasadzenia, pielęgnacja przez cały sezon.']
];
const PF = [
  ['Wizytówka', 'Jedna strona: kim jesteś, co prowadzisz samodzielnie, kiedy egzamin.'],
  ['Zagospodarowanie terenu', 'Dwa projekty, w których najważniejszy jest teren wokół budynku. Pokaż PZT w czytelnej skali.'],
  ['Jedna sprawa od A do Z', 'Schemat procedury z datami: wniosek, wezwanie, uzgodnienie, decyzja. Prawie nikt tego nie pokazuje.'],
  ['Miejsce przed i po', 'Wybierz zaniedbany skwer w Poznaniu i zrób własną koncepcję na dwóch planszach.'],
  ['Twoja działka', 'Rzut, lista roślin i zdjęcia z dwóch sezonów. Dowód, że znasz rośliny z ziemi, a nie z katalogu.']
];
const SAFE = [
  ['Policz poduszkę', 'Trzy miesiące stałych wydatków na osobnym koncie, zanim złożysz wypowiedzenie.'],
  ['Zachowaj dowody', 'Umowa, aneksy, paski płac i potwierdzenia przelewów z dwóch lat. Kopia poza komputerem służbowym.'],
  ['Sprawdź rozliczenia', 'Pensja, nadgodziny, urlop. Roszczenia z pracy przedawniają się po 3 latach.'],
  ['Policz okres wypowiedzenia', 'Po trzech latach stażu to 3 miesiące, liczone do końca miesiąca. Wypowiedzenie z marca kończy umowę 30 czerwca.'],
  ['Uprzedź nową firmę', 'Po wypowiedzeniu strony mogą uzgodnić wcześniejszą datę odejścia. Nie zaczynaj nowej pracy w tygodniu egzaminu.']
];
const DONT = ['Aneks z niższą pensją „na chwilę”', 'Przejście na B2B u obecnego pracodawcy', 'Porozumienie bez daty i kwoty za urlop', 'Oświadczenie, że nie masz roszczeń', 'Pożyczka, poręczenie albo weksel dla firmy', 'Dokument z datą wsteczną', 'Zakaz konkurencji bez odszkodowania'];
const W = { r: ['o', '7:00', 'Rośliny, 15 minut'], p: ['p', '8:00–16:00', 'Praca'], s: ['c', '12:00', 'Spacer za dnia'] };
const WEEK = [['poniedziałek', [W.r, W.p, W.s, ['n', '18:00–19:30', 'Nauka']]], ['wtorek', [W.r, W.p, W.s, ['r', '18:00–19:30', 'CV, maile, portfolio']]], ['środa', [W.r, W.p, W.s, ['n', '18:00–19:30', 'Nauka']]], ['czwartek', [W.r, W.p, W.s, ['r', '18:00–19:00', 'Telefony, notatki'], ['c', '19:15', 'Joga']]], ['piątek', [W.r, W.p, W.s, ['f', 'wieczór', 'Wolne']]], ['sobota', [['n', '9:00–12:00', 'Nauka: test i błędy'], ['o', '13:00–15:00', 'Zimowy ogród'], ['f', 'potem', 'Wolne']]], ['niedziela', [['c', '10:00', 'Joga'], ['f', 'reszta dnia', 'Bez planu']]]];
const WINTER = [
  ['Grudzień', ['Mikrolistki na parapecie. Rzodkiewka i groch są gotowe po 1–2 tygodniach', 'Hiacynt lub amarylis w doniczce', 'Karmnik i stałe dosypywanie ziarna']],
  ['Styczeń', ['Rzut działki 1:50, ręcznie, na kalce', 'Przegląd nasion i test kiełkowania na ręczniku papierowym', 'Ostrzenie i olejowanie narzędzi']],
  ['Luty', ['Wysiew papryki, selera i pora', 'Sadzonki z roślin domowych', 'Cięcie jabłoni w suchy dzień bez mrozu']],
  ['Marzec', ['Pomidory na parapecie', 'Groch, bób i szpinak do gruntu', 'Pierwsza sobota na działce zamiast przed ekranem']]
];
const AREAS = [['Sen', 'Ustawa zamknięta o 21. Artykuły nie uciekną.'], ['Ruch', 'Spacer w południe, bo po pracy jest już ciemno.'], ['Ludzie', 'Jedno umówione spotkanie, najlepiej nie o pracy.'], ['Pieniądze', 'Spisz stałe wydatki. Jedna kartka, bez oceniania.'], ['Praca', 'Wybierz dzień, w którym kończysz punktualnie.'], ['Nauka', 'Zostaw tylko sobotnią naukę. Resztę odpuść na tydzień.'], ['Ogród', 'Posadź coś w domu, nawet rzeżuchę.'], ['Odpoczynek', 'Jeden wieczór bez ekranu.']];
const FIRST = [['pon. 14.12', 'Mail do komisji WPOIA: termin wniosku i potwierdzenie roku na budowie'], ['wt. 15.12', 'Lista projektów i budów: daty, godziny, kto Cię prowadził'], ['śr. 16.12', 'Rozmowa o podpisie z obecnym szefem i kontakt do kierowników budów'], ['czw. 17.12', 'Telefon do komisji, 15–18. Mail do poprzedniego pracodawcy'], ['pt. 18.12', 'CV i mail do Garte. Wieczór wolny'], ['sob. 19.12', 'Pierwszy wysiew i 3 godziny nauki'], ['niedz. 20.12', 'Nic. To też jest punkt planu']];
const DOCS = ['Oświadczenie o praktyce projektowej, podpisane przez projektanta', 'Oświadczenie o praktyce na budowie, podpisane przez kierownika', 'Dwa zestawienia prac: projekty osobno, budowa osobno', 'Od podpisujących: kopia uprawnień i zaświadczenie z izby za cały okres', 'Odpis dyplomu, suplement i życiorys zawodowy', 'Dwie prace projektowe o różnych funkcjach, poświadczone', 'Dowód wpłaty pierwszej raty: 1950 zł'];

/* ============ karty ============ */
const CH = ['Brama', 'Egzamin', 'Pracownie', 'Umowa', 'Ogród', 'Ławka'];
const tabs = (arr, cls = 'chip') => arr.map((t, i) => `<button type="button" class="${cls}" role="tab" aria-selected="${!i}" data-i="${i}">${t}</button>`).join('');
const thumb = k => `<svg viewBox="0 0 234 130" aria-hidden="true"><rect x="2" y="2" width="230" height="126" fill="${C.paper}" stroke="${C.deep}" stroke-width="3"/>${[
  `<rect x="18" y="20" width="66" height="90" fill="${C.sand}"/><path d="M102 32h106M102 54h86M102 76h106M102 98h56" stroke="${C.deep}" stroke-width="6"/>`,
  `<path d="M12 66C80 30 130 100 222 56" stroke="${C.sand}" stroke-width="22" fill="none"/>${tree(52, 100, 18, .8)}${tree(112, 30, 17, .8)}${tree(180, 98, 20, .8)}`,
  `<path d="M34 65h168" stroke="${C.green}" stroke-width="5"/>${[34, 90, 146, 202].map((x, i) => `<circle cx="${x}" cy="65" r="14" fill="${i === 3 ? C.terra : C.paper}" stroke="${C.deep}" stroke-width="4"/>`).join('')}`,
  `<rect x="18" y="22" width="94" height="86" fill="${C.sand}"/><rect x="122" y="22" width="94" height="86" fill="${C.mist}"/>${tree(169, 65, 30, .9)}`,
  [0, 1, 2, 3].map(i => `<path d="M26 ${32 + i * 23}h184" stroke="${C.green}" stroke-width="9" stroke-dasharray="${i % 2 ? '1 16' : '16 13'}" stroke-linecap="round"/>`).join('')
][k]}</svg>`;

const CARDS = [
{ id: 'start', ch: 0, t: 'Początek', cls: 'deep center', who: ['m', 'szalik', 'Jestem Manat. Najwolniejszy doradca w Poznaniu. Nigdzie nam się nie spieszy.'],
  h: `<h2 class="say type">Bogna, to jest spacer. Nie musisz dziś dojść do końca.</h2><div class="later"><p class="sub">Krótkie karty o egzaminie, pracy i zimie bez działki. Idziesz przyciskiem „Dalej” albo strzałkami. Możesz wyjść w każdej chwili, strona pamięta miejsce.</p><div class="row"><button class="btn" type="button" data-next>Idziemy</button><button class="btn line" type="button" data-go="dzis">Mam tylko 2 minuty</button><button class="btn line" type="button" id="resume" hidden>Wróć tam, gdzie skończyłam</button></div></div>` , init: startInit },
{ id: 'dzis', ch: 0, t: 'Jak dziś? Jeden mały krok', cls: 'center', who: ['m', '', 'Odpowiedz szczerze. Ja na każde pytanie odpowiadam „sałata”.'], h: `<div id="check"></div>`, init: checkInit },
{ id: 'fakty', ch: 0, t: 'Trzy fakty na start', who: ['g', 'list', 'Gruchu. Niosę dobrą wiadomość i okruszek. Okruszek jest mój.'],
  h: `<h2 class="type">Egzamin jest 14 maja, a nie w marcu. Masz dwa miesiące więcej.</h2><div class="split later"><div class="facts"><div><b>11 lutego</b>Bezpieczny termin na wniosek do izby.</div><div><b>Rok na budowie</b>Podpisuje go kierownik budowy. Sprawdź to najpierw.</div><div><b>Dwa lata bez podwyżki</b>Dobry powód, żeby porozmawiać i rozejrzeć się po rynku.</div></div><div class="box"><p class="mute">Do wniosku zostało</p><p class="big" data-count="w"></p><p class="mute mt">Do egzaminu zostało</p><p class="big" data-count="e"></p></div></div>`, init: countInit },

{ id: 'os', ch: 1, t: 'Oś czasu do maja', who: ['m', 'okulary', 'Pięć torów, trzy terminy. U manatów jest jeden tor i jest to drzemka.'],
  h: `<h2>Od grudnia do egzaminu</h2><div class="gantt" data-in aria-hidden="true">${TRACKS.map(([n, b], r) => `<div class="gl"><span>${n}</span><div class="gt">${b.map((v, i) => `<i class="gb" style="left:${tx(v[0], v[1])}%;width:${tx(v[2], v[3]) - tx(v[0], v[1])}%;--i:${r * 2 + i}" data-a="${tx(v[0], v[1])}" data-b="${tx(v[2], v[3])}"></i>`).join('')}</div></div>`).join('')}<div class="gm"><i style="left:${tx(2, 11)}%"><b>11 lutego</b></i><i style="left:${tx(4, 30)}%"><b style="transform:translateX(-82%)">30 kwietnia</b></i><i style="left:${tx(5, 14)}%"><b style="transform:translateX(-30%)">14 maja</b></i></div></div><div class="chips" role="tablist">${tabs(MONTHS.map(m => m[0]))}</div><div class="box out" data-out></div>`,
  init: e => picker(e, i => { const [, m, l] = MONTHS[i], a = m === 12 ? 0 : tx(m, 1), b = m === 5 ? 100 : tx(m === 12 ? 1 : m + 1, 1); $$('.gb', e).forEach(g => g.classList.toggle('hit', +g.dataset.a < b - 1 && +g.dataset.b > a + 1)); return `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`; }, monthNow([12, 1, 2, 3, 4, 5])) },
{ id: 'izba', ch: 1, t: 'Co potwierdziła izba', who: ['g', 'stempel', 'Wniosek przyjęty. Proszę czekać trzy miesiące. Gruchu.'],
  h: `<h2>Co wiadomo, a o co trzeba zapytać</h2><div class="chips" role="tablist">${tabs(['Potwierdzone', 'Do sprawdzenia', 'Kontakt', 'Inżynierowie'])}</div><div class="box out" data-out></div>`,
  init: e => picker(e, i => [
    `<div class="facts"><div><b>14 maja 2027</b>sesja wiosenna dla architektów (${link('https://www.izbaarchitektow.pl/kategoria/krajowa_komisja_kwalifikacyjna_egzamin_na_uprawnienia_budowlane_w_specjalnosci_architektonicznej,328', 'IARP')}). Następna 19 listopada</div><div><b>3 miesiące wcześniej</b>składa się wniosek (${link('https://wielkopolska.iarp.pl/egzamin-zawodowy/', 'WPOIA')})</div><div><b>1950 zł + 1950 zł</b>uprawnienia do projektowania. Druga rata najpóźniej 14 dni przed egzaminem (${link('https://wielkopolska.iarp.pl/oplaty-3/', 'opłaty')})</div></div>`,
    `<ul><li>Dokładny dzień zamknięcia wniosków. Poznańska izba pokazywała w grudniu jeszcze daty z 2026 roku. Stąd ostrożny 11 lutego.</li><li>Dyżury komisji w okresie świąt.</li><li>Czy Twoja praktyka z budowy wystarczy. Zapytaj, zanim zbierzesz podpisy.</li></ul>`,
    `<h3>Komisja kwalifikacyjna WPOIA</h3><p>Stary Rynek 56, Poznań<br>${tel('+48538955578', '538 955 578')}<br><a href="mailto:wp.okk@izbaarchitektow.pl">wp.okk@izbaarchitektow.pl</a></p><p class="mt">Dyżur w poniedziałek 10–13 i w czwartek 15–18.</p>`,
    `<p>Izba inżynierów ma osobny kalendarz: wnioski od 4 do 25 stycznia (${link('https://woiib.org.pl/uprawnienia/aktualnosci-okk-m', 'WOIIB')}), sesja 21 maja (${link('https://www.piib.org.pl/organy/krajowa-komisja-kwalifikacyjna/terminarz-posiedzen-kkk', 'PIIB')}).</p><p class="mt">Dotyczy innych specjalności, na przykład konstrukcyjnej czy drogowej. Ciebie obowiązuje izba architektów.</p>`][i]) },
{ id: 'praktyka', ch: 1, t: 'Maj czy listopad?', who: ['m', 'kask', 'Jestem kierownikiem budowy. Podpisałbym, ale mam płetwy.'],
  h: `<h2 class="type">Czy kierownik budowy podpisze Ci rok praktyki?</h2><div class="later"><div class="tiles" role="tablist">${tabs(['Tak, cały rok', 'Brakuje do 7 miesięcy', 'Brakuje więcej', 'Jeszcze nie wiem'], 'tile')}</div><div class="box out mt" data-out></div><p class="sm mute mt">Rok przy projektach podpisuje projektant, pod którym pracowałaś. Rok na budowie tylko kierownik tej budowy lub robót. Inspektor nadzoru nie może, szef biura też nie, jeśli sam nią nie kierował. Rok to 52 tygodnie po 40 godzin. (${link('https://wielkopolska.iarp.pl/praktyka-zawodowa/', 'WPOIA')})</p></div>`,
  init: e => picker(e, i => [`<p class="big">maj 2027</p><p>Zbierz oba podpisy do końca stycznia i złóż wniosek do 11 lutego.</p>`, `<p class="big">listopad 2027</p><p>Uzupełniasz praktykę, wniosek składasz do 19 sierpnia. Nauka z zimy zostaje w głowie.</p>`, `<p class="big">maj 2028</p><p>Szukaj pracy, w której wejdziesz na budowę. Garte buduje to, co projektuje.</p>`, `<p class="big">jeden telefon</p><p>Zadzwoń do komisji w czwartek między 15 a 18: ${tel('+48538955578', '538 955 578')}. Zapytaj, kto może podpisać budowę.</p>`][i], 3) },
{ id: 'papiery', ch: 1, t: 'Siedem papierów', who: ['g', 'stempel', 'Brakuje załącznika 7b. Żartuję. Chyba.'],
  h: `<h2>Siedem papierów do wniosku</h2><div data-in>${DOCS.map((d, i) => chk('d' + i, d)).join('')}</div><p class="sm mute mt">Podpisy zbierz, zanim złożysz wypowiedzenie. Oświadczenie składa się pod odpowiedzialnością karną, więc daty i zakres muszą być prawdziwe.</p>`, init: chkInit },
{ id: 'test', ch: 1, t: 'Test: 45 z 60', who: ['m', 'okulary', '60 pytań i 90 minut. Ja w 90 minut zjadam jedną sałatę, za to dokładnie.'],
  h: `<h2>Potrzebujesz 45 dobrych odpowiedzi z 60</h2><div class="split"><div class="q60" role="img" aria-label="42 pytania z prawa, 12 z BHP, 6 z postępowania administracyjnego. Próg to 45.">${Array.from({ length: 60 }, (_, i) => `<i style="--i:${i}" class="${i < 42 ? '' : i < 54 ? 'b' : 'k'}${i === 44 ? ' lim' : ''}"></i>`).join('')}</div><div><ul class="key" data-in><li><i style="background:${C.deep}"></i>42 z Prawa budowlanego i ustaw pokrewnych</li><li><i style="background:${C.sage}"></i>12 z BHP na budowie</li><li><i style="background:${C.sand}"></i>6 z postępowania administracyjnego</li></ul><div class="chips mt" role="tablist">${tabs(['Do 14 lutego', 'Do 14 marca', 'Do egzaminu'])}</div><div class="box out" data-out></div></div></div>`,
  init: e => picker(e, i => ['<p>Prawo budowlane i warunki techniczne. Po każdym rozdziale od razu pytania.</p>', '<p>Planowanie, BHP i KPA. Zacznij od BHP, bo to dwa razy więcej punktów niż KPA, a KPA znasz z pism.</p>', '<p>W sobotę pełny test na czas. W tygodniu odpowiadasz na głos. Na ustnym jest 5 pytań i trzeba zaliczyć wszystkie. Zdany test jest ważny 3 lata.</p>'][i]) },

{ id: 'masz', ch: 2, t: 'Masz już dużo', cls: 'deep center', who: ['g', 'krawat', 'Mam 10 lat doświadczenia na Rynku. Specjalizacja: okruchy i nawierzchnie.'],
  h: `<h2 class="say type">Dziesięć lat pracy już masz. Trzeba je tylko inaczej opowiedzieć.</h2><div class="later"><p class="sub">Na następnych kartach: most od Twojego doświadczenia do parków i placów, mapa poznańskich firm i mail gotowy do wysłania.</p></div>` },
{ id: 'most', ch: 2, t: 'Most kompetencji', who: ['m', 'kask', 'Most odebrany. Przepłynąłem pod spodem, wszystko się trzyma.'],
  h: `<h2>Zbuduj most do parków i placów</h2><svg id="bridge" viewBox="0 0 900 190" aria-hidden="true"><path d="M0 60H130V190H0ZM770 60H900V190H770Z" fill="${C.deep}"/><rect x="130" y="172" width="640" height="18" fill="${C.water}"/><path d="M130 178Q450 60 770 178" fill="none" stroke="${C.deep}" stroke-width="7"/>${Array.from({ length: 11 }, (_, i) => { const t = (i + 1) / 12; return `<path d="M${130 + t * 640} 82V${178 - 236 * t * (1 - t)}" stroke="${C.deep}" stroke-width="3"/>`; }).join('')}${BRIDGE.map((_, i) => `<rect class="plank" x="${132 + i * 127.6}" y="60" width="124" height="22" rx="3" fill="${C.sand}" stroke="${C.deep}" stroke-width="3"/>`).join('')}<text x="65" y="130" text-anchor="middle" fill="#fff" font-family="Fraunces,serif" font-size="30" font-weight="600">Ty</text>${tree(835, 125, 38, 1)}</svg><div class="tiles" role="tablist">${tabs(BRIDGE.map(b => b[0]), 'tile')}</div><div class="box out mt" data-out></div>`,
  init: e => { const on = new Set(); picker(e, i => { on.add(i); $$('.plank', e).forEach((p, j) => p.classList.toggle('on', on.has(j))); return `<p class="mute">Czym to pokażesz</p><h3>${BRIDGE[i][1]}</h3><p>${BRIDGE[i][2]}</p>${on.size === 5 ? '<p class="mt"><b>Most stoi. Można przechodzić.</b></p>' : ''}`; }); } },
{ id: 'mapa', ch: 2, t: 'Mapa poznańskich firm', who: ['g', 'rogal', 'Znam te place od podszewki. Polecam okolice piekarni.'],
  h: `<h2>Kto w Poznaniu robi to, czego szukasz</h2><div class="split wide"><div><div class="chips">${Object.entries(GR).map(([k, v]) => `<button type="button" class="chip" aria-pressed="false" data-g="${k}"><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${v[1]};box-shadow:0 0 0 2px #fff;margin-right:8px"></span>${v[0]}</button>`).join('')}</div><div class="map">${FIRMS.map((f, i) => `<button type="button" class="dot" aria-pressed="false" data-i="${i}" aria-label="${esc(f.n)}" style="left:${f.x}%;top:${f.y}%;--s:${[0, 14, 20, 28][f.f]}px;--k:${GR[f.g][1]};--i:${i}"><i></i><span>${esc(f.n)}</span></button>`).join('')}<span class="ax" style="left:0;bottom:-24px">ogród</span><span class="ax" style="right:0;bottom:-24px">miasto, region</span><span class="ax" style="left:-24px;bottom:0;writing-mode:vertical-rl;transform:rotate(180deg)">projekty</span><span class="ax" style="left:-24px;top:0;writing-mode:vertical-rl;transform:rotate(180deg)">planowanie</span></div></div><div class="box" data-out aria-live="polite"></div></div>`, init: mapInit },
{ id: 'mail', ch: 2, t: 'Mail do pracowni', who: ['g', 'list', 'Dostarczę osobiście. Kiedyś to był poważny zawód.'],
  h: `<h2>Ułóż mail i wyślij</h2><div class="split"><div><label class="field">Do kogo<select id="mTo">${MAILS.map((m, i) => `<option value="${i}">${esc(m[0])}</option>`).join('')}</select></label><label class="field">Co podoba Ci się w tym projekcie?<input id="mWhy" maxlength="120" placeholder="np. ławki wśród starych drzew"></label><label class="field">Sprawa, którą doprowadziłaś do końca<input id="mCase" maxlength="140" placeholder="np. pozwolenie na budowę w 4 miesiące"></label><label class="chk"><input type="checkbox" id="mEx"><span style="text-decoration:none;color:inherit">Mam pewne podpisy, wspomnij o egzaminie w maju</span></label></div><div><div class="box sm" id="mOut" style="white-space:pre-line;max-height:44vh;overflow:auto" tabindex="0" aria-label="Treść maila"></div><div class="row"><button class="btn" type="button" id="mCopy">Kopiuj treść</button><a class="btn line" id="mSend" href="#">Otwórz w poczcie</a></div></div></div><p class="sm mute mt">Po tygodniu zadzwoń. O obecnej firmie pisz dobrze albo wcale.</p>`, init: mailInit },
{ id: 'cv', ch: 2, t: 'CV po nowemu', who: ['m', 'krawat', 'W moim CV jest jedna linijka: „Unosi się. Niezawodnie”.'],
  h: `<h2>CV: te same lata, lepsze zdania</h2><div class="split"><div class="tiles" style="grid-template-columns:1fr" role="tablist">${tabs(CV.map(c => c[0]), 'tile')}</div><div class="box"><p class="mute">Napisz tak</p><h3 class="cvout" data-out style="font-size:clamp(22px,2.3vw,30px);line-height:1.25;min-height:5.2em"></h3><p class="sm mute mt">Przestrzeń publiczna i PZT na górze, wnętrza i marketing na dole. Wpisz tylko to, co obronisz na rozmowie.</p></div></div>`,
  init: e => picker(e, (i, first) => { const o = $('[data-out]', e); o.innerHTML = esc(nb(CV[i][1])); if (!first && anim()) type(o); return null; }) },
{ id: 'portfolio', ch: 2, t: 'Portfolio w pięciu projektach', who: ['g', 'krawat', 'Moje portfolio leży na pomniku. Ludzie nie doceniają.'],
  h: `<h2>Portfolio: pięć projektów, najwyżej 15 stron</h2><div class="split"><div data-pic></div><div><div class="chips" role="tablist">${tabs(['1', '2', '3', '4', '5'])}</div><div class="out" data-out></div><p class="sm mute mt">Przy projektach z biur napisz, co zrobiłaś sama, i zapytaj o zgodę na publikację. Dane inwestora zamaż.</p></div></div>`,
  init: e => picker(e, i => { $('[data-pic]', e).innerHTML = thumb(i); return `<h3>${PF[i][0]}</h3><p>${PF[i][1]}</p>`; }) },

{ id: 'najpierw', ch: 3, t: 'Najpierw nowa umowa', cls: 'deep center', who: ['m', '', 'Zanim puszczę jedną sałatę, trzymam już drugą. To cała strategia.'],
  h: `<h2 class="say type">Najpierw nowa umowa. Dopiero potem wypowiedzenie.</h2><div class="later"><p class="sub">Szukasz spokojnie, z pensją na koncie. Trzy karty o pieniądzach i papierach.</p></div>` },
{ id: 'podwyzka', ch: 3, t: 'Rozmowa o podwyżce', who: ['g', 'krawat', 'Moja stawka to bułka za godzinę. Negocjuję drugą.'],
  h: `<h2>Dwa lata bez podwyżki. Co powiedzieć?</h2><div class="split"><div><p class="mute">Architekt krajobrazu, brutto miesięcznie</p><div data-in style="position:relative;height:118px;margin:34px 0 8px"><div style="position:absolute;left:20%;width:69.2%;height:46px;border-radius:8px;background:${C.sage};display:flex;justify-content:space-between;align-items:center;padding:0 12px;font-weight:600"><span>6000 zł</span><span>9460 zł</span></div><div style="position:absolute;left:51.4%;top:-8px;width:6px;height:62px;background:${C.deep}"></div><b style="position:absolute;left:51.4%;top:-36px;transform:translateX(-50%);white-space:nowrap">mediana 7570 zł</b><b style="position:absolute;left:66.4%;top:62px;transform:translateX(-50%);color:${C.terra};white-space:nowrap;font-size:16px">architekt budynków: 8320 zł</b></div><p class="sm mute">Słabe dane: próba 60 osób, inny portal podaje medianę 6810 zł. Do orientacji wystarczą. Przy 10 latach stażu celuj w prawą część.</p></div><div><div class="chips" role="tablist">${tabs(['Zacznij tak', 'Gdy słyszysz „nie teraz”', 'Przed rozmową'])}</div><div class="box out" data-out></div></div></div>`,
  init: e => picker(e, i => [`<h3>„Od dwóch lat mam tę samą pensję, a prowadzę więcej spraw. Chcę zarabiać [kwota] od lutego. Co musi się stać, żeby to było możliwe?”</h3>`, `<p>Poproś o czas na naukę albo o wyjścia na budowę. Praktyka może być dla Ciebie warta więcej niż mała podwyżka. Umów się na odpowiedź w dwa tygodnie.</p>`, `<p>Jedna kartka: co przejęłaś przez dwa lata, ile spraw domknęłaś, jaka kwota. Podaj liczbę pierwsza.</p>`][i]) },
{ id: 'zmiana', ch: 3, t: 'Bezpieczna zmiana pracy', who: ['m', 'kask', 'Bezpieczeństwo przede wszystkim. Kask mam nawet w wannie.'],
  h: `<h2>Pięć kroków, zanim odejdziesz</h2><div class="split"><div class="tiles" style="grid-template-columns:1fr" role="tablist">${tabs(SAFE.map((s, i) => `${i + 1}. ${s[0]}`), 'tile')}</div><div class="box out" data-out></div></div><p class="sm mute mt">Gdy wypłata się spóźnia: pisemne wezwanie, potem skarga do ${link('https://www.pip.gov.pl', 'inspekcji pracy')}. Przy ciężkim naruszeniu można odejść bez wypowiedzenia. Masz na to miesiąc, wcześniej zapytaj prawnika. (${link('https://hr-legal.pl/niewyplacone-wynagrodzenie-co-zrobic/', 'opis')})</p>`,
  init: e => picker(e, i => `<h3>${SAFE[i][0]}</h3><p>${SAFE[i][1]}</p>`) },
{ id: 'nie', ch: 3, t: 'Tego nie podpisuj', cls: 'deep', who: ['g', 'stempel', 'Pożycz stempel. Przybij „NIE” na każdym, od razu lżej.'],
  h: `<h2>Tego nie podpisuj. Przybij stempel.</h2><div class="dont" data-in>${DONT.map(d => `<button type="button" aria-pressed="false">${d}</button>`).join('')}</div><p class="mt" id="dontMsg" aria-live="polite">&nbsp;</p>`,
  init: e => $$('.dont button', e).forEach(b => b.onclick = () => { const h = b.classList.toggle('hit'); b.setAttribute('aria-pressed', h); $('#dontMsg').textContent = $$('.dont .hit', e).length === DONT.length ? 'Siedem razy „nie”. Świetna robota urzędowa.' : ' '; }) },

{ id: 'tydzien', ch: 4, t: 'Tydzień do utrzymania', who: ['m', 'szalik', 'Niedziela bez planu. Wreszcie coś, w czym jestem ekspertem.'],
  h: `<h2>Tydzień, który da się utrzymać</h2><div class="chips dpick">${WEEK.map((d, i) => `<button type="button" class="chip" data-d="${i}" aria-pressed="false">${['pn', 'wt', 'śr', 'cz', 'pt', 'so', 'nd'][i]}</button>`).join('')}</div><div class="week">${WEEK.map((d, i) => `<div class="day" data-in style="--i:${i}"><h3>${d[0]}</h3><ol>${d[1].map(x => `<li class="t-${x[0]}"><small>${x[1]}</small>${x[2]}</li>`).join('')}</ol></div>`).join('')}</div><p class="sm mute mt">Nauka 6 godzin, szukanie pracy 2,5 godziny. Gdy tydzień się sypie, zostaw sobotnią naukę i spacery. Resztę odpuść bez żalu.</p>`,
  init: e => { const set = i => { $$('.day', e).forEach((d, j) => d.classList.toggle('on', i === j)); $$('[data-d]', e).forEach((d, j) => d.setAttribute('aria-pressed', i === j)); }; $$('[data-d]', e).forEach(b => b.onclick = () => set(+b.dataset.d)); set((new Date().getDay() + 6) % 7); } },
{ id: 'zima', ch: 4, t: 'Zima zamiast działki', cls: 'mist', who: ['m', 'kwiat', 'Posadziłaś sałatę? Pytam dla kolegi. Kolega jest manatem.'],
  h: `<h2>Działka śpi, ogrodniczka nie musi</h2><div class="chips" role="tablist">${tabs(WINTER.map(w => w[0]))}</div><div class="split"><svg id="sown" class="sown" viewBox="0 0 420 210" aria-hidden="true"></svg><div class="out" data-out></div></div><p class="sm mt"><b>Codziennie 15 minut</b> przy roślinach i jedno zdanie w zeszycie. Do marca będzie z tego strona do portfolio. Wśród ludzi: ${link('https://www.starzakstrebicki.eu/projekt/kolektyw-kapielisko', 'Kolektyw Kąpielisko')} w parku Kasprowicza, sprawdź, czy działa zimą. Palmiarnia jest w przebudowie.</p>`,
  init: e => picker(e, i => { sow(i); return `<ul>${WINTER[i][1].map(x => `<li>${x}</li>`).join('')}</ul>`; }, monthNow([12, 1, 2, 3])) },
{ id: 'kolo', ch: 4, t: 'Koło równowagi', who: ['m', '', 'Moje koło jest idealnie okrągłe. Ja też.'],
  h: `<h2>Gdzie ucieka energia?</h2><div class="split"><svg id="wheel" viewBox="-400 -315 800 630" role="group" aria-label="Koło równowagi: osiem obszarów, skala od 1 do 5"></svg><div><p>Kliknij w każdym obszarze, na ile dziś: od 1 w środku do 5 na brzegu. Wracaj do tego w niedziele.</p><div class="box out mt" id="wheelOut" aria-live="polite"></div><div class="row"><button class="btn line" type="button" id="wheelClr">Wyczyść koło</button></div></div></div>`, init: wheelInit },

{ id: 'oddech', ch: 5, t: 'Oddychaj z manatem', cls: 'deep center', who: null,
  h: `<div class="breath"><div class="mm">${manat('recznik')}</div><p class="cue" aria-live="polite">Minuta przerwy?</p><div class="row"><button class="btn" type="button" id="brGo">Oddychamy</button></div><p class="sm mute mt">Wdech, gdy manat rośnie. Wydech, gdy maleje. Jeśli kręci Ci się w głowie, oddychaj po swojemu.</p></div>`, init: breathInit },
{ id: 'wsparcie', ch: 5, t: 'Gdy jest ciężko', who: null,
  h: `<h2>Gdy sama rutyna nie wystarcza</h2><div class="sos"><div>${tel('800702222', '800 70 2222')}<p>Centrum Wsparcia. Całą dobę, bezpłatnie, też ${link('https://centrumwsparcia.pl/', 'czat').replace('<a ', '<a style="font:inherit;display:inline" ')}</p></div><div>${tel('116123', '116 123')}<p>Telefon zaufania. Całą dobę, bezpłatnie</p></div><div>${tel('+48509111508', '509 111 508')}<p>Interwencja kryzysowa, Poznań, Rybaki 18a. Całą dobę, można przyjść</p></div><div>${tel('112', '112')}<p>Gdy zagrożone jest życie</p></div></div><div class="split mt" style="align-items:start"><div><h3>Chcę z kimś porozmawiać</h3><p>Twarze Depresji: ${tel('+48222904442', '22 290 44 42')}, codziennie 9–21. (${link('https://twarzedepresji.pl/telefon-zaufania/', 'strona')})</p><p style="margin-top:8px">Fundacja ITAKA: ${tel('+48224848801', '22 484 88 01')}, poniedziałek i wtorek 15–20. (${link('https://stopdepresji.pl/antydepresyjny-telefon-zaufania/', 'strona')})</p></div><div><h3>To trwa ponad dwa tygodnie</h3><p>Centrum Zdrowia Psychicznego: ${tel('+48451404343', '45 140 43 43')}. Bystra 7 i św. Michała 100, bezpłatnie. Najpierw zadzwoń, bo obejmuje głównie Nowe Miasto i gminy na wschód. (${link('https://czp.poznan.pl/oferta/pomoc-doroslym', 'strona')})</p><p style="margin-top:8px">Możesz też zacząć od lekarza rodzinnego.</p></div></div>` },
{ id: 'tydzien1', ch: 5, t: 'Pierwszy tydzień', who: ['g', 'czapka', 'Siedem dni, siedem okruszków. Dziobiemy po jednym.'],
  h: `<h2>Po jednej rzeczy dziennie</h2><div data-in>${FIRST.map((f, i) => chk('t' + i, `<b>${f[0]}</b> ${f[1]}`)).join('')}</div><p class="sm mute mt">Zaczynasz później? Daty są tylko propozycją, kolejność zostaje.</p>`, init: chkInit },
{ id: 'rytm', ch: 5, t: 'Mój rytm', who: ['m', 'kwiat', 'Nawet kiełek się liczy. Zwłaszcza kiełek.'],
  h: `<h2>Twój ogród z ostatnich dwóch tygodni</h2><div class="bed" id="bed"></div><div class="split" style="align-items:start"><div class="box out" id="bedOut"></div><div><label class="field">Jedno zdanie na dziś<textarea id="note" rows="2" maxlength="240" placeholder="Co wzeszło, co odpuściłam"></textarea></label><button class="btn" type="button" data-go="dzis">Zapytaj, jak dziś</button></div></div><p class="sm mute mt">Zapis zostaje w tej przeglądarce i nigdzie nie jest wysyłany. Wyczyścisz go w spisie kart.</p>`, init: () => { $('#note').oninput = e => { const d = day(); d.note = e.target.value; save(); }; }, show: rhythm },
{ id: 'zrodla', ch: 5, t: 'Źródła', who: ['g', 'rogal', 'Koniec trasy. Rogal jest nasz wspólny. Poniekąd.'],
  h: `<h2>Skąd to wiadomo</h2><div class="split" style="align-items:start"><div class="sm"><h3>Źródła z 12 grudnia 2026</h3><ul><li>${link('https://www.izbaarchitektow.pl/kategoria/krajowa_komisja_kwalifikacyjna_egzamin_na_uprawnienia_budowlane_w_specjalnosci_architektonicznej,328', 'Izba Architektów RP')}: terminy i regulamin</li><li>${link('https://wielkopolska.iarp.pl/egzamin-zawodowy/', 'Izba wielkopolska')} i ${link('https://www.mpoia.pl/index.php/ksztalcenie/uprawnienia', 'małopolska')}: praktyka, opłaty</li><li>${link('https://bip.poznan.pl/bip/oferty-pracy/', 'BIP Poznań')}: nabory, ${link('https://www.aplikuj.pl/oferta/3401211/mlodszy-architekt-mlodsza-architektka-krajobrazu-umowa-o-prace-garte-polska-sp-z-o-o', 'Aplikuj.pl')}: oferta Garte</li><li>${link('https://tips-and-tricks.pl/ile-zarabia-architekt-krajobrazu/', 'Tips and Tricks')} i ${link('https://networkingwpolsce.pl/ile-zarabia-architekt-sprawdz-srednie-zarobki-w-branzy/', 'Networking w Polsce')}: płace, orientacyjnie</li><li>${link('https://wielkopolska.policja.gov.pl/wlk/dzialania-policji/prewencja/porady-prewencyjne/276732,CENTRUM-INTERWENCJI-KRYZYSOWEJ.html', 'Policja')}: adres interwencji kryzysowej</li></ul></div><div class="box sm"><h3>Bez potwierdzenia</h3><ul><li>Dzień zamknięcia wniosków w Poznaniu</li><li>Strony pracowni Bułat i Koncept</li><li>Czy firmy bez ogłoszeń kogoś szukają</li><li>Manat nie ma uprawnień. Nawet ograniczonych</li></ul><p class="mt">Daty i nabory się zmieniają, sprawdź je przed wysłaniem. W sporze z pracodawcą potrzebny jest prawnik.</p></div></div>` }
];

function chk(k, html) { return `<label class="chk"><input type="checkbox" data-k="${k}"><span>${html}</span></label>`; }
function chkInit(e) {
  $$('[data-k]', e).forEach(c => { c.checked = !!db.chk[c.dataset.k]; c.onchange = () => { db.chk[c.dataset.k] = c.checked; save(); if (c.checked) { const all = $$('[data-k]', e).every(x => x.checked); all ? party(c, 46) : party(c, 9); if (all) talk(e.id === 'c-papiery' ? 'Komplet. Nawet ja nie mam się do czego przyczepić. Gruchu.' : 'Cały tydzień zrobiony. Oddaję Ci pół okruszka.'); } }; });
}
const monthNow = l => { const i = l.indexOf(new Date().getMonth() + 1); return i < 0 ? 0 : i; };
function picker(e, fn, start = 0) {
  const t = $$('[role=tab]', e), o = $('[data-out]', e);
  const set = (i, first) => { t.forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; }); const h = fn(i, first); if (h !== null) { o.innerHTML = h; tidy(o); if (!first) { o.classList.remove('pop'); void o.offsetWidth; o.classList.add('pop'); } } };
  if (o) o.setAttribute('aria-live', 'polite');
  t.forEach((b, i) => { b.onclick = () => set(i); b.onkeydown = ev => { const d = { ArrowDown: 1, ArrowUp: -1 }[ev.key]; if (d) { ev.preventDefault(); const n = (i + d + t.length) % t.length; set(n); t[n].focus(); } }; });
  set(start, true);
}
function tidy(root) { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode, v = nb(n.nodeValue).replace(/(\d) (?=\d{2,3}\b)/g, '$1 ').replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060').replace(/(\d) (zł|dni|lat|minut)/g, '$1 $2'); if (v !== n.nodeValue) n.nodeValue = v; } }

/* ============ narzędzia na kartach ============ */
function startInit(e) { const r = $('#resume', e), c = CARDS.find(x => x.id === db.last); if (c && c.id !== 'start') { r.hidden = false; r.onclick = () => go(CARDS.indexOf(c)); } }
function countInit(e) { const put = (k, n) => { $(`[data-count=${k}]`, e).textContent = n > 0 ? `${n} ${plDays(n)}` : n === 0 ? 'to dziś' : 'już za Tobą'; }; put('w', daysTo(2027, 2, 11)); put('e', daysTo(2027, 5, 14)); }
const day = () => db.days[today()] || (db.days[today()] = {});

function checkInit(e) {
  const box = $('#check', e); let ans = {}, n = 0;
  const pickKey = () => ans.topic === 'ciezko' || ans.energy === '1' ? ans.need : ans.topic;
  const ask = () => {
    const q = QS[n];
    box.innerHTML = `<p class="mute">Pytanie ${n + 1} z ${QS.length}</p><h2 class="say type" style="font-size:clamp(32px,5vw,62px);margin:8px 0 28px">${q.q}</h2><div class="tiles">${q.a.map(a => `<button type="button" class="tile" data-v="${a[0]}" aria-pressed="${ans[q.k] === a[0]}" style="min-height:72px;font-size:19px">${a[1]}</button>`).join('')}</div>${n ? '<div class="row"><button type="button" class="btn line" data-back>Poprzednie pytanie</button></div>' : ''}`;
    tidy(box); const h = $('h2', box); if (anim()) type(h, 16);
    $$('[data-v]', box).forEach(b => b.onclick = () => { ans[q.k] = b.dataset.v; n++; n < QS.length ? ask() : result(); $('button', box)?.focus({ preventScroll: true }); });
    const bk = $('[data-back]', box); if (bk) bk.onclick = () => { n--; ask(); };
  };
  const result = key => {
    const k = key || pickKey(), step = STEPS[k][ans.time], d = day();
    Object.assign(d, ans, { step, key: k, done: false }); save();
    const low = ans.energy === '1' || ans.topic === 'ciezko';
    box.innerHTML = `<p class="mute">Na dziś wystarczy jedna rzecz</p><h2 class="say" style="font-size:clamp(30px,4.6vw,58px);margin:8px 0 0">${step}</h2><div class="later"><div class="row"><button type="button" class="btn" data-done>Zrobione</button>${GOTO[k] ? `<button type="button" class="btn line" data-go="${GOTO[k]}">Pomoc na karcie: ${CARDS.find(c => c.id === GOTO[k]).t}</button>` : ''}<button type="button" class="btn line" data-other>Inny pomysł</button><button type="button" class="btn line" data-again>Od nowa</button></div>${low ? `<p class="sub" style="font-size:18px">Jeśli ciężkie dni trwają już około dwóch tygodni, nie zostawaj z tym sama. <button type="button" data-go="wsparcie" style="text-decoration:underline;text-underline-offset:3px;font-weight:600">Tu są telefony</button>.</p>` : ''}</div>`;
    tidy(box); if (anim()) type($('h2', box), 20);
    $('[data-done]', box).onclick = ev => { day().done = true; save(); party(ev.target, 30); ev.target.textContent = 'Brawo. Na dziś koniec'; ev.target.disabled = true; if (!low) talk('Brawo! Biłbym brawo, ale wychodzi mi plusk.'); };
    $('[data-other]', box).onclick = () => { const pool = (low ? ['ruch', 'ziemia', 'ludzie', 'cisza'] : Object.keys(STEPS)).filter(x => x !== k); result(pool[Math.floor(Math.random() * pool.length)]); };
    $('[data-again]', box).onclick = () => { ans = {}; n = 0; ask(); };
  };
  const t = db.days[today()];
  if (t && t.step) { ans = { energy: t.energy, topic: t.topic, need: t.need, time: t.time }; const done = t.done; result(t.key); if (done) { day().done = true; save(); const b = $('[data-done]', box); b.textContent = 'Zrobione dzisiaj'; b.disabled = true; } $$('.typing', box).forEach(finish); }
  else ask();
}

function mapInit(e) {
  const o = $('[data-out]', e); let g = null;
  const show = i => { const f = FIRMS[i]; $$('.dot', e).forEach((d, j) => d.setAttribute('aria-pressed', i === j)); o.innerHTML = `<h3>${esc(f.n)}</h3><p class="sm">${f.w}</p><p class="mt"><b style="color:${C.terra}">Twój argument</b><br>${f.a}</p><p class="sm mt">${f.s}</p><p class="mt" style="font-weight:600">${link(f.u, f.l || 'Otwórz stronę')}</p>`; tidy(o); };
  $$('.dot', e).forEach((d, i) => d.onclick = () => show(i));
  $$('[data-g]', e).forEach(b => b.onclick = () => { g = g === b.dataset.g ? null : b.dataset.g; $$('[data-g]', e).forEach(x => x.setAttribute('aria-pressed', x.dataset.g === g)); $$('.dot', e).forEach((d, i) => { const off = g && FIRMS[i].g !== g; d.classList.toggle('off', !!off); d.disabled = !!off; }); if (g) show(FIRMS.findIndex(f => f.g === g)); });
  show(0);
}

function mailInit(e) {
  const f = { to: $('#mTo', e), why: $('#mWhy', e), cs: $('#mCase', e), ex: $('#mEx', e) };
  f.to.value = db.mail.to || 0; f.why.value = db.mail.why || ''; f.cs.value = db.mail.cs || ''; f.ex.checked = !!db.mail.ex;
  let body = ''; const subj = 'Architektka od procedur i przestrzeni publicznej, 10 lat praktyki';
  const draw = () => {
    const m = MAILS[f.to.value], why = f.why.value.trim().replace(/[.\s]+$/, ''), cs = f.cs.value.trim().replace(/[.\s]+$/, '');
    body = `Dzień dobry,\n\nchcę pracować przy parkach i placach, a w Państwa portfolio jest ${m[2]}. Zwróciło moją uwagę: ${why || '[co Ci się podoba]'}.\n\nOd 10 lat pracuję w architekturze. Najmocniejsza jestem tam, gdzie projekt spotyka się z urzędem: wnioski, uzgodnienia, odpowiedzi na wezwania. Ostatnio doprowadziłam do końca taką sprawę: ${cs || '[Twoja sprawa]'}.${f.ex.checked ? ' W maju podchodzę do egzaminu na uprawnienia.' : ''}\n\nPracowałam też w agencji, więc przygotuję plansze i prezentacje dla inwestora albo mieszkańców.\n\nCzy możemy porozmawiać 20 minut w przyszłym tygodniu? W załączniku przesyłam CV i dwa projekty.\n\nBogna [nazwisko, telefon]`;
    $('#mOut', e).textContent = body; $('#mSend', e).href = `mailto:${m[1]}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    db.mail = { to: f.to.value, why: f.why.value, cs: f.cs.value, ex: f.ex.checked }; save();
  };
  f.to.onchange = () => { f.why.value = ''; draw(); }; f.ex.onchange = draw; f.why.oninput = draw; f.cs.oninput = draw; draw();
  $('#mCopy', e).onclick = async ev => { const b = ev.target; let ok = true; try { await navigator.clipboard.writeText(body); } catch { const t = document.createElement('textarea'); t.value = body; e.append(t); t.select(); ok = document.execCommand('copy'); t.remove(); b.focus(); } b.textContent = ok ? 'Skopiowane' : 'Zaznacz tekst ręcznie'; setTimeout(() => b.textContent = 'Kopiuj treść', 2200); };
}

function sow(i) {
  const s = $('#sown'); let h = `<path d="M6 190h408" stroke="${C.deep}" stroke-width="5"/>`;
  for (let k = 0; k < 7; k++) { const x = 36 + k * 58; let p = '';
    if (i === 0) p = `<path d="M${x} 190v-46M${x} 160q-20-4-23-26q22 2 23 26M${x} 152q20-4 23-26q-22 2-23 26" fill="${C.sage}" stroke="${C.deep}" stroke-width="3"/>`;
    if (i === 1) { if (k > 4) continue; p = [`<rect x="30" y="30" width="210" height="150" fill="${C.paper}" stroke="${C.deep}" stroke-width="4"/><path d="M30 105h210M130 30v150" stroke="${C.sand}" stroke-width="11"/>`, tree(78, 66, 22, .8), tree(188, 142, 24, .8), `<path d="M300 186V70l-14-34h28l-14 34" fill="${C.sand}" stroke="${C.deep}" stroke-width="5"/>`, `<path d="M366 186V80M346 40v30q20 18 40 0V40M366 40v38" fill="none" stroke="${C.deep}" stroke-width="6"/>`][k]; }
    if (i === 2) p = k % 1 || k > 5 ? '' : `<path d="M${x - 22} 144h50l-8 46h-34z" fill="${C.terra}" stroke="${C.deep}" stroke-width="3"/><path d="M${x + 3} 144v${-22 - k * 5}q0 8 16-12q-16-4-16 12" fill="${C.sage}" stroke="${C.deep}" stroke-width="3"/>`;
    if (i === 3) { const t = 96 + (k * 37 % 50); p = `<path d="M${x} 190V${190 - t}M${x} 160q-18-2-22-18M${x} 150q18-2 22-18" fill="none" stroke="${C.green}" stroke-width="5"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${178 - t}" rx="8" ry="12" fill="#D98F6F" stroke="${C.deep}" stroke-width="2" transform="rotate(${a} ${x} ${190 - t})"/>`).join('')}<circle cx="${x}" cy="${190 - t}" r="6" fill="${C.sand}" stroke="${C.deep}" stroke-width="2"/>`; }
    h += `<g class="plant" style="--i:${k}">${p}</g>`; }
  s.innerHTML = h;
}

function wheelInit(e) {
  const R = 250, s = $('#wheel', e); let h = '';
  const P = (r, a) => `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
  AREAS.forEach(([n], i) => { const a0 = -Math.PI / 2 + i * Math.PI / 4, a1 = a0 + Math.PI / 4, am = (a0 + a1) / 2;
    for (let v = 1; v <= 5; v++) { const r1 = R * (v + .6) / 5.6, r0 = v === 1 ? 0 : R * (v - .4) / 5.6; h += `<path class="pie" tabindex="0" role="button" aria-label="${n}: ${v} z 5" data-a="${i}" data-v="${v}" d="M${P(r0, a0)}L${P(r1, a0)}A${r1} ${r1} 0 0 1 ${P(r1, a1)}L${P(r0, a1)}${r0 ? `A${r0} ${r0} 0 0 0 ${P(r0, a0)}` : ''}Z"/>`; }
    const c = Math.cos(am); h += `<text x="${((R + 22) * c).toFixed()}" y="${((R + 32) * Math.sin(am) + 9).toFixed()}" font-size="27" font-weight="600" fill="${C.deep}" text-anchor="${c > 0 ? 'start' : 'end'}">${n}</text>`; });
  s.innerHTML = h;
  const draw = () => { $$('.pie', s).forEach(p => p.classList.toggle('f', +p.dataset.v <= (db.wheel[p.dataset.a] || 0)));
    const k = Object.keys(db.wheel), o = $('#wheelOut', e);
    if (k.length < 8) o.innerHTML = `<p>${k.length ? `Zostało obszarów: ${8 - k.length}.` : 'Zacznij od snu.'}</p>`;
    else { const min = k.reduce((a, b) => db.wheel[b] < db.wheel[a] ? b : a); o.innerHTML = db.wheel[min] > 3 ? '<h3>Dobry tydzień</h3><p>Nic nie poprawiaj. Zapamiętaj, co pomogło.</p>' : `<h3>Na ten tydzień: ${AREAS[min][0].toLowerCase()}</h3><p>${AREAS[min][1]}</p>`; }
    tidy(o); };
  const hit = p => { if (p?.dataset?.a) { db.wheel[p.dataset.a] = +p.dataset.v; save(); draw(); } };
  s.onclick = ev => hit(ev.target); s.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ev.stopPropagation(); hit(ev.target); } };
  $('#wheelClr', e).onclick = () => { db.wheel = {}; save(); draw(); }; draw();
}

let brT = [];
function breathStop() { brT.forEach(clearTimeout); brT = []; const m = $('.breath .mm'); if (m) { m.style.transform = ''; $('.breath .cue').textContent = 'Minuta przerwy?'; $('#brGo').textContent = 'Oddychamy'; } }
function breathInit(e) {
  const m = $('.mm', e), cue = $('.cue', e), b = $('#brGo', e);
  b.onclick = () => { if (brT.length) return breathStop(); b.textContent = 'Wystarczy';
    const at = (ms, f) => brT.push(setTimeout(f, ms));
    for (let i = 0; i < 6; i++) { at(i * 10000, () => { cue.textContent = 'Wdech'; m.style.transitionDuration = '4s'; if (anim()) m.style.transform = 'scale(1.16)'; }); at(i * 10000 + 4000, () => { cue.textContent = 'Wydech'; m.style.transitionDuration = '6s'; if (anim()) m.style.transform = 'scale(.9)'; }); }
    at(60000, () => { breathStop(); cue.textContent = 'Dobrze. Tyle wystarczy.'; }); };
}

function rhythm() {
  const bed = $('#bed'), out = $('#bedOut'), base = new Date(); let h = '';
  const names = { praca: 'praca i szef', egzamin: 'egzamin', szukanie: 'szukanie pracy', ciezko: 'po prostu ciężko' };
  const keys = Array.from({ length: 14 }, (_, i) => { const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() - 13 + i); return [iso(d), d.getDate()]; });
  keys.forEach(([k, n], i) => { const d = db.days[k], v = d && d.energy ? +d.energy : 0, y = 100 - v * 24;
    h += `<button type="button" data-k="${k}" aria-pressed="false" ${d && (v || d.note) ? '' : 'disabled'} aria-label="${n}. dzień miesiąca${v ? ', siła ' + v + ' z 3' : ''}"><svg viewBox="0 0 44 110" class="sown" aria-hidden="true">${v ? `<g class="plant" style="--i:${i}"><path d="M22 110V${y}M22 ${y + 20}q-14-2-17-16q15 0 17 16M22 ${y + 14}q14-2 17-16q-15 0-17 16" fill="${C.sage}" stroke="${C.deep}" stroke-width="3"/>${d.done ? `<circle cx="22" cy="${y - 4}" r="9" fill="${C.terra}" stroke="${C.deep}" stroke-width="3"/>` : ''}</g>` : `<circle cx="22" cy="106" r="2.500" fill="${C.sage}"/>`}</svg>${n}</button>`; });
  bed.innerHTML = h;
  const show = k => { const d = db.days[k]; $$('button', bed).forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); out.innerHTML = d && (d.step || d.note) ? `<p class="mute">${k.split('-').reverse().map(Number).slice(0, 2).join('.')}${d.topic ? ', ciążyło: ' + names[d.topic] : ''}</p>${d.step ? `<h3>${esc(d.step)}</h3><p>${d.done ? 'Zrobione.' : 'Bez odhaczenia. Też w porządku.'}</p>` : ''}${d.note ? `<p class="mt">${esc(d.note)}</p>` : ''}` : '<p>Tu wyrosną rośliny z kolejnych dni. Wyższa roślina to więcej siły, kwiat to zrobiony mały krok. Puste miejsca nic nie znaczą.</p>'; tidy(out); };
  $$('button', bed).forEach(b => b.onclick = () => show(b.dataset.k)); show(today());
  $('#note').value = db.days[today()]?.note || '';
}

/* ============ pisanie tekstu ============ */
const jobs = new Map();
function type(el, ms = 26) {
  finish(el); const text = el.textContent; el.setAttribute('aria-label', text);
  el.innerHTML = text.split(/([ \n]+)/).map(w => /^\s*$/.test(w) ? w : `<span class="w" aria-hidden="true">${[...w].map(c => `<span class="c">${esc(c)}</span>`).join('')}</span>`).join('');
  el.classList.add('typing'); const cs = $$('.c', el); let n = 0, t0 = performance.now(), id;
  const tick = t => { const want = Math.min(cs.length, Math.floor((t - t0) / ms)); while (n < want) { cs[n - 1]?.classList.remove('cur'); cs[n].classList.add('v', 'cur'); n++; } if (n >= cs.length) return finish(el); jobs.get(el).id = requestAnimationFrame(tick); };
  jobs.set(el, { text, id: 0 }); jobs.get(el).id = requestAnimationFrame(tick); skipBtn();
}
function finish(el) { const j = jobs.get(el); if (!j) return; cancelAnimationFrame(j.id); jobs.delete(el); el.textContent = j.text; el.removeAttribute('aria-label'); el.classList.remove('typing'); skipBtn(); }
const skipBtn = () => $('#skip').classList.toggle('show', jobs.size > 0);
function showNow() { [...jobs.keys()].forEach(finish); $$('.card')[cur].classList.add('now'); }

/* ============ ogród w tle ============ */
let world, path, len, scale = 1;
const spot = i => path.getPointAtLength(len * (.02 + .96 * i / (CARDS.length - 1)));
function buildWorld() {
  const d = 'M260 900C620 420 980 520 1260 860S1860 1380 2260 1020S2820 380 3280 640S3900 1340 4340 1080S4980 420 5500 760';
  const box = $('#world');
  box.innerHTML = `<svg width="5800" height="1800" viewBox="0 0 5800 1800"><defs><linearGradient id="gr" x1="0" x2="1"><stop offset="0" stop-color="#E9EDEA"/><stop offset=".45" stop-color="#DDE5D8"/><stop offset="1" stop-color="#CBDCB8"/></linearGradient></defs><rect x="-2000" y="-1500" width="9800" height="4800" fill="url(#gr)"/><g id="under"></g><path d="${d}" stroke="#FBF8F1" stroke-width="74" fill="none" stroke-linecap="round"/><path id="way" d="${d}" stroke="${C.sand}" stroke-width="3" stroke-dasharray="14 12" fill="none"/><path id="trail" d="${d}" stroke="${C.terra}" stroke-width="7" fill="none" stroke-linecap="round"/><g id="trees"></g><g id="pin"><circle r="30" fill="${C.paper}" stroke="${C.deep}" stroke-width="4"/><circle r="13" fill="${C.terra}"/></g></svg>`;
  world = $('svg', box); path = $('#way'); len = path.getTotalLength();
  const tr = $('#trail'); tr.style.strokeDasharray = len; tr.style.strokeDashoffset = len;
  const S = Array.from({ length: 160 }, (_, i) => path.getPointAtLength(len * i / 159));
  let u = '';
  [[820, 1120, 230, 140], [3560, 1180, 250, 130], [5060, 1080, 260, 150]].forEach(([x, y, a, b]) => { for (let k = 0; k < 4; k++) u += `<ellipse cx="${x}" cy="${y}" rx="${a - k * 48}" ry="${b - k * 32}" fill="${k ? 'none' : C.water}" stroke="${C.green}" stroke-width="${k ? 1.6 : 3}"/>`; });
  [[1560, 560, 190, 120], [1790, 560, 120, 210], [1560, 720, 90, 130], [2720, 900, 240, 130]].forEach(([x, y, w, h]) => u += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.sand}" fill-opacity=".7" stroke="${C.deep}" stroke-width="3"/><path d="M${x} ${y}l${w} ${h}M${x + w} ${y}l${-w} ${h}" stroke="${C.deep}" stroke-width="1.2" opacity=".5"/>`);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) { const x = 4020 + c * 112, y = 560 + r * 190; u += `<rect x="${x}" y="${y}" width="100" height="176" fill="${C.beige}" stroke="${C.deep}" stroke-width="2.500"/>`; for (let k = 0; k < 6; k++) u += `<path d="M${x + 14} ${y + 22 + k * 26}h72" stroke="${C.green}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(c + r) % 2 ? '1 14' : '12 12'}"/>`; }
  CH.forEach((_, c) => { const p = spot(CARDS.findIndex(x => x.ch === c)); u += `<circle cx="${p.x}" cy="${p.y}" r="92" fill="${C.paper}" stroke="${C.deep}" stroke-width="3"/><circle cx="${p.x}" cy="${p.y}" r="66" fill="none" stroke="${C.sand}" stroke-width="10"/>`; });
  $('#under').innerHTML = u;
  const busy = [[820, 1120, 250], [3560, 1180, 270], [5060, 1080, 280], [1700, 680, 260], [2840, 960, 160], [4290, 740, 340]], placed = []; let t = '';
  for (let k = 0; k < 900 && placed.length < 190; k++) { const x = Math.round(-500 + rnd() * 6800), y = Math.round(-250 + rnd() * 2300), r = 30 + Math.round(rnd() * 52);
    if (S.some(p => Math.hypot(p.x - x, p.y - y) < r + 62) || busy.some(b => Math.hypot(b[0] - x, b[1] - y) < r + b[2]) || placed.some(b => Math.hypot(b[0] - x, b[1] - y) < (r + b[2]) * .92)) continue;
    placed.push([x, y, r]); t += tree(x, y, r, Math.max(0, Math.min(1, x / 5600))); }
  $('#trees').innerHTML = t;
}
function camera() {
  const w = innerWidth, h = innerHeight, p = spot(cur), wide = w >= 1420; scale = w < 821 ? .55 : .85;
  const vx = wide ? Math.min(w - 170, 1060 + 72 + (w - 1132) / 2) : w / 2, vy = wide ? h * .36 : h * .5;
  world.style.transform = `translate(${vx - p.x * scale}px,${vy - p.y * scale}px) scale(${scale})`;
  $('#pin').style.transform = `translate(${p.x}px,${p.y}px)`;
  $('#trail').style.strokeDashoffset = len * (1 - (.02 + .96 * cur / (CARDS.length - 1)));
}

/* ============ manat i gołębie ============ */
let talkT;
function buddy(c) {
  const b = $('#buddy'); clearTimeout(talkT); b.className = ''; if (!c.who) { b.innerHTML = ''; return; }
  const [k, prop, say] = c.who, m = k === 'm';
  b.innerHTML = `<p class="bubble" role="status">${nb(say)}</p><button type="button" aria-label="${m ? 'Manat. Kliknij, zrobi beczkę' : 'Gołąb. Kliknij, odleci i wróci'}">${m ? manat(prop) : golab(prop)}</button>`;
  b.classList.add('show', m ? 'manatee' : 'pigeon');
  const btn = $('button', b); btn.onclick = () => { b.classList.add('talk'); clearTimeout(talkT); talkT = setTimeout(() => b.classList.remove('talk'), 5500); const cl = m ? 'roll' : 'fly'; btn.classList.remove(cl); void btn.offsetWidth; btn.classList.add(cl); setTimeout(() => btn.classList.remove(cl), 1750); };
}
function talk(t) { const p = $('#buddy .bubble'); if (!p) return; p.textContent = nb(t); const b = $('#buddy'); b.classList.add('talk'); clearTimeout(talkT); talkT = setTimeout(() => b.classList.remove('talk'), 5500); $('#buddy button')?.classList.add('roll'); setTimeout(() => $('#buddy button')?.classList.remove('roll'), 1400); }
function party(el, n) { if (!anim() || !db.fun) return; const r = el.getBoundingClientRect(); for (let i = 0; i < n; i++) { const s = document.createElement('i'); s.className = 'seed'; const a = Math.random() * 6.28, d = 60 + Math.random() * (n > 20 ? 260 : 90); s.style.cssText = `left:${r.left + Math.min(r.width, 60) / 2}px;top:${r.top + r.height / 2}px;--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d + 70}px;background:${[C.terra, C.sand, C.green, C.sage][i % 4]}`; document.body.append(s); setTimeout(() => s.remove(), 1500); } }
let walking = false;
function walk() {
  const c = CARDS[cur];
  if (walking || !anim() || !db.fun || !c.who || document.hidden || $('#menu').open || jobs.size) return;
  walking = true; const el = document.createElement('div'); el.className = 'run'; el.innerHTML = golab(['', 'rogal', 'czapka', 'krawat'][Math.floor(Math.random() * 4)]); $('#walker').append(el);
  const nx = $('#next'), stop = nx.getBoundingClientRect().left - 44, W2 = innerWidth + 80, sp = 95; let x = -70, last = performance.now(), phase = 0, hold = 0, vy = 0, y = 0;
  const end = () => { el.remove(); nx.classList.remove('nudge'); walking = false; };
  el.onclick = () => { if (phase < 3) { phase = 3; el.classList.remove('stop'); el.classList.add('up'); nx.classList.remove('nudge'); } };
  const step = t => { const dt = Math.min(.05, (t - last) / 1000); last = t;
    if (!CARDS[cur].who || !db.fun || !anim()) return end();
    if (phase === 0) { x += sp * dt; if (x >= stop) { phase = 1; hold = t + 2000; el.classList.add('stop'); nx.classList.add('nudge'); } }
    else if (phase === 1 && t > hold) { phase = 2; el.classList.remove('stop'); nx.classList.remove('nudge'); }
    else if (phase === 2) x += sp * 1.5 * dt;
    else if (phase === 3) { vy += 420 * dt; y -= vy * dt; x += 190 * dt; }
    el.style.transform = `translate(${x + 70}px,${y}px)`;
    if (x > W2 || y < -innerHeight) return end(); requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ============ nawigacja ============ */
let cur = 0, els = [];
function go(n, first) {
  n = Math.max(0, Math.min(CARDS.length - 1, n)); if (n === cur && !first) return;
  [...jobs.keys()].forEach(finish); breathStop();
  const c = CARDS[n], back = n < cur; cur = n;
  els.forEach((e, i) => { e.classList.toggle('on', i === n); e.classList.toggle('gone', i < n); e.inert = i !== n; });
  const e = els[n], seen = db.seen[c.id]; e.scrollTop = 0; e.classList.remove('now');
  if (c.show) c.show();
  if (anim() && !seen) $$('.type', e).forEach(t => type(t)); if (seen && back) e.classList.add('now');
  db.seen[c.id] = 1; if (c.id !== 'start') db.last = c.id; save();
  $('#chapter').textContent = CH[c.ch]; $('#prev').disabled = !n; const nx = $('#next'); nx.textContent = n === CARDS.length - 1 ? 'Na początek' : 'Dalej';
  $('#count').innerHTML = `${n + 1}<em style="font-style:normal"> z ${CARDS.length}. ${c.t}</em>`; nx.setAttribute('aria-label', n === CARDS.length - 1 ? 'Wróć na początek' : `Dalej: ${CARDS[n + 1].t}`);
  $$('#segments .seg').forEach((s, i) => { const k = CARDS.filter(x => x.ch === i), done = k.filter(x => CARDS.indexOf(x) <= n).length; $('i', s).style.width = done / k.length * 100 + '%'; });
  if (location.hash !== '#' + c.id) history.replaceState(null, '', '#' + c.id);
  camera(); buddy(c); skipBtn(); more();
  if (!first) { const h = $('h2', e); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
}
const moreBtn = $('#more');
const more = () => { const e = els[cur]; if (e) moreBtn.hidden = e.scrollHeight - e.clientHeight - e.scrollTop < 24; };
const sizes = new ResizeObserver(more);
const next = () => cur === CARDS.length - 1 ? go(0) : go(cur + 1), prev = () => go(cur - 1);
function applyPrefs() { document.documentElement.classList.toggle('anim', anim()); document.documentElement.classList.toggle('fun', db.fun); $('#optAnim').checked = anim(); $('#optFun').checked = db.fun; }
function toc() { $('#toc').innerHTML = CH.map((h, i) => `<div class="tocg"><h3>${h}</h3>${CARDS.map((c, j) => c.ch === i ? `<button type="button" data-j="${j}"${j === cur ? ' aria-current="page"' : ''}>${c.t}</button>` : '').join('')}</div>`).join(''); $$('[data-j]').forEach(b => b.onclick = () => { $('#menu').close(); go(+b.dataset.j); }); }

function mount() {
  $('#deck').innerHTML = CARDS.map(c => `<section class="card ${c.cls || ''}" id="c-${c.id}" aria-label="${c.t}"><div class="body">${c.h}</div></section>`).join('');
  els = $$('.card'); els.forEach((e, i) => { if (CARDS[i].init) CARDS[i].init(e); [...jobs.keys()].forEach(finish); tidy(e); e.onscroll = more; sizes.observe(e); sizes.observe(e.firstElementChild); });
}
mount(); buildWorld(); applyPrefs();
$('#segments').innerHTML = CH.map((_, i) => `<div class="seg" style="flex:${CARDS.filter(c => c.ch === i).length}"><i></i></div>`).join('');
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) go(CARDS.findIndex(c => c.id === g.dataset.go)); if (e.target.closest('[data-next]')) next(); });
$('#next').onclick = next; $('#prev').onclick = prev; $('#skip').onclick = showNow;
$('#checkBtn').onclick = () => go(CARDS.findIndex(c => c.id === 'dzis'));
$('#menuBtn').onclick = () => { toc(); $('#menu').showModal(); }; $('#menuClose').onclick = () => $('#menu').close();
$('#menu').onclick = e => { if (e.target.id === 'menu') e.target.close(); };
$('#optAnim').onchange = e => { db.anim = e.target.checked; save(); if (!db.anim) showNow(); applyPrefs(); };
$('#optFun').onchange = e => { db.fun = e.target.checked; save(); applyPrefs(); };
let sure = 0; $('#wipe').onclick = e => { if (!sure) { e.target.textContent = 'Na pewno? Kliknij jeszcze raz'; sure = setTimeout(() => { sure = 0; e.target.textContent = 'Wyczyść moje zapisy'; }, 4000); return; } clearTimeout(sure); sure = 0; const { anim: a, fun } = db; db = Object.assign(blank(), { anim: a, fun }); save(); e.target.textContent = 'Wyczyść moje zapisy'; jobs.clear(); mount(); $('#menu').close(); go(0, true); };
addEventListener('keydown', e => { if ($('#menu').open || e.altKey || e.ctrlKey || e.metaKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && e.target.type !== 'checkbox') return; if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); next(); } if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prev(); } if (e.key === 'Escape') showNow(); });
let sx = 0, sy = 0; const dk = $('#deck'); dk.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true }); dk.addEventListener('touchend', e => { if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(dy)) dx < 0 ? next() : prev(); });
addEventListener('resize', camera);
moreBtn.onclick = () => els[cur].scrollBy({ top: els[cur].clientHeight * .7, behavior: anim() ? 'smooth' : 'auto' });
addEventListener('hashchange', () => { const i = CARDS.findIndex(c => '#' + c.id === location.hash); if (i >= 0) go(i); });
const h0 = CARDS.findIndex(c => '#' + c.id === location.hash); go(h0 < 0 ? 0 : h0, true);
setTimeout(walk, 9000); setInterval(walk, 32000);
})();
