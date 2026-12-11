/*
 * Affiche le contenu du site à partir de l'objet SITE (js/data.js).
 * Aucune donnée ici : tout se modifie dans data.js.
 */
(function () {
  "use strict";

  const A_COMPLETER = "À COMPLÉTER";

  // Vrai si la valeur est renseignée (ni vide, ni « À COMPLÉTER »)
  function connu(valeur) {
    return typeof valeur === "string"
      ? valeur.trim() !== "" && valeur.trim() !== A_COMPLETER
      : valeur != null;
  }

  // Remplit un élément avec du texte et l'affiche, ou le laisse caché
  function afficher(id, texte) {
    const el = document.getElementById(id);
    if (!el || !connu(texte)) return;
    el.textContent = texte;
    el.hidden = false;
  }

  // "2027-06-12" -> "Samedi 12 juin 2027" (sans décalage de fuseau)
  function formaterDate(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    if (!m) return "";
    const jour = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12));
    const texte = new Intl.DateTimeFormat("fr-FR", {
      weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
    }).format(jour);
    return texte.charAt(0).toUpperCase() + texte.slice(1);
  }

  function renderAccueil() {
    const h1 = document.getElementById("prenoms");
    const [p1, p2] = SITE.couple || [];
    h1.append(p1 || "", " ");
    const esp = document.createElement("span");
    esp.className = "esperluette";
    esp.textContent = "&";
    h1.append(esp, " ", p2 || "");

    afficher("date-mariage", formaterDate(SITE.date));
    // « Mas Nouveau · Génolhac » (seulement les parties renseignées)
    afficher("ville", [SITE.lieuAccueil, SITE.ville].filter(connu).join(" · "));
    afficher("message", SITE.messageAccueil);

    if (connu(SITE.date)) {
      document.title = SITE.couple.join(" & ") + " · " + formaterDate(SITE.date);
    }
  }

  // Formulaire de confirmation (Framaforms), intégré en iframe
  function renderRsvp() {
    const rsvp = SITE.rsvp || {};
    if (!connu(rsvp.urlFormulaire)) return; // section et bouton restent cachés

    let url;
    try {
      url = new URL(rsvp.urlFormulaire);
    } catch (e) {
      console.error("rsvp.urlFormulaire n'est pas un lien valide :", rsvp.urlFormulaire);
      return;
    }
    if (url.protocol !== "https:") {
      console.error("rsvp.urlFormulaire doit commencer par https://");
      return;
    }

    document.getElementById("rsvp").hidden = false;
    document.getElementById("bouton-rsvp").hidden = false;

    if (connu(rsvp.dateLimite)) {
      const date = formaterDate(rsvp.dateLimite);
      // « Samedi 1 mai 2027 » -> « samedi 1 mai 2027 » au milieu de la phrase
      if (date) afficher("date-limite", "Merci de répondre avant le " + date.charAt(0).toLowerCase() + date.slice(1));
    }

    // Le message de remerciement s'affiche dans l'iframe (réglé dans Framaforms)
    const iframe = document.createElement("iframe");
    iframe.src = url.href;
    iframe.title = "Formulaire de confirmation de venue";
    iframe.loading = "lazy";
    iframe.referrerPolicy = "no-referrer";
    document.getElementById("rsvp-cadre").append(iframe);
  }

  // Crée un élément avec une classe et un texte (jamais de HTML injecté)
  function creer(balise, classe, texte) {
    const el = document.createElement(balise);
    if (classe) el.className = classe;
    if (texte != null) el.textContent = texte;
    return el;
  }

  // Message « Les informations arrivent bientôt » dans une section vide
  function aVenir(conteneur) {
    if (connu(SITE.messageAVenir)) conteneur.append(creer("p", "a-venir", SITE.messageAVenir));
  }

  // "16:30" -> "16 h 30", "15:00" -> "15 h"
  function formaterHeure(hhmm) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm || "");
    if (!m) return "";
    return +m[1] + " h" + (m[2] === "00" ? "" : " " + m[2]);
  }

  // Programme jour par jour : une carte par jour, ses étapes en frise
  function renderProgramme() {
    const zone = document.getElementById("programme-contenu");
    const jours = (SITE.programme || []).filter(function (j) { return j && connu(j.jour); });
    if (!jours.length) return aVenir(zone);

    const liste = creer("ol", "jours");
    jours.forEach(function (j) {
      const li = creer("li", "jour");
      li.append(creer("h3", "jour-titre", j.jour));
      if (connu(j.lieu)) li.append(creer("p", "jour-lieu", j.lieu));
      const etapes = creer("ul", "frise");
      (j.etapes || []).filter(function (e) { return e && connu(e.titre); }).forEach(function (e) {
        const et = creer("li", "frise-etape");
        const heure = formaterHeure(e.heure);
        if (heure) {
          const t = creer("time", "frise-heure", heure);
          t.dateTime = e.heure;
          et.append(t);
        } else if (connu(e.heure)) {
          // Texte libre à la place d'une heure (« Début d'après-midi »)
          et.append(creer("span", "frise-heure", e.heure.trim()));
        }
        et.append(creer("span", "frise-titre", e.titre));
        etapes.append(et);
      });
      li.append(etapes);
      liste.append(li);
    });
    zone.append(liste);
  }

  // Lien seulement s'il est en https:// ou http://
  function lienSur(url) {
    try {
      const u = new URL(url);
      return u.protocol === "https:" || u.protocol === "http:" ? u.href : "";
    } catch (e) {
      return "";
    }
  }

  // Lien externe ouvert dans un nouvel onglet
  function lienExterne(url, texte, classe, label) {
    const a = creer("a", classe || null, texte);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    if (label) a.setAttribute("aria-label", label);
    return a;
  }

  function renderLogement() {
    const zone = document.getElementById("logement-contenu");
    const liste = (SITE.hebergements || []).filter(function (h) { return h && connu(h.nom); });
    if (!liste.length) return aVenir(zone);

    // Un tableau : une ligne par hébergement (s'empile sur téléphone)
    const table = creer("table", "logements");
    table.append(creer("caption", "lecteur-ecran", "Hébergements autour du Mas Nouveau"));
    const entete = creer("tr");
    ["Hébergement", "Description", "Contact"].forEach(function (titre) {
      const th = creer("th", null, titre);
      th.scope = "col";
      entete.append(th);
    });
    const tete = creer("thead");
    tete.append(entete);
    table.append(tete);
    const corps = creer("tbody");

    liste.forEach(function (h) {
      const tr = creer("tr");

      const nom = creer("th", "logement-nom");
      nom.scope = "row";
      nom.append(creer("span", "logement-titre", h.nom));
      const infos = [h.lieu, h.distance].filter(connu).join(" · ");
      if (infos) nom.append(creer("span", "logement-infos", infos));
      if (connu(h.adresse)) nom.append(creer("address", "logement-adresse", h.adresse));
      tr.append(nom);

      tr.append(creer("td", "logement-description", connu(h.description) ? h.description : ""));

      const contacts = creer("td", "logement-contacts");
      (h.telephones || []).filter(connu).forEach(function (tel) {
        const a = creer("a", null, tel);
        a.href = "tel:" + tel.replace(/[^\d+]/g, "");
        contacts.append(a);
      });
      if (connu(h.mail)) {
        const a = creer("a", null, h.mail);
        a.href = "mailto:" + h.mail;
        contacts.append(a);
      }
      const site = connu(h.site) ? lienSur(h.site) : "";
      if (site) contacts.append(lienExterne(site, "Site web", null, "Site web de " + h.nom + " (nouvel onglet)"));
      const carte = connu(h.lienCarte) ? lienSur(h.lienCarte) : "";
      if (carte) contacts.append(lienExterne(carte, "Itinéraire", null, "Itinéraire vers " + h.nom + " (nouvel onglet)"));
      tr.append(contacts);

      corps.append(tr);
    });
    table.append(corps);
    zone.append(table);
  }

  function renderAcces() {
    const zone = document.getElementById("acces-contenu");

    // Un seul chemin : train, covoiturage… puis le lieu, puis le dessin
    // du Mas Nouveau tout au bout
    const rubriques = (SITE.acces || []).filter(function (r) { return r && connu(r.titre); });
    const lieux = (SITE.lieux || []).filter(function (l) { return l && connu(l.nom); });
    if (!rubriques.length && !lieux.length) return aVenir(zone);
    const ul = creer("ul", "acces");

    rubriques.forEach(function (r) {
      const li = creer("li", "acces-rubrique bulle");
      li.append(creer("h3", null, r.titre));
      if (connu(r.texte)) li.append(creer("p", null, r.texte));
      const url = connu(r.lien) ? lienSur(r.lien) : "";
      if (url) {
        const texte = connu(r.texteLien) ? r.texteLien : "Ouvrir le lien";
        li.append(lienExterne(url, texte, "bouton", texte + " : " + r.titre + " (nouvel onglet)"));
      }
      ul.append(li);
    });

    // Adresse de chaque lieu, avec un bouton vers l'itinéraire
    lieux.forEach(function (l) {
      const bloc = creer("li", "lieu bulle");
      bloc.append(creer("h3", null, l.nom));
      if (connu(l.adresse)) {
        const adr = creer("address", "lieu-adresse");
        l.adresse.split("\n").forEach(function (ligne, i) {
          if (i) adr.append(document.createElement("br"));
          adr.append(ligne.trim());
        });
        bloc.append(adr);
      }
      if (connu(l.infos)) bloc.append(creer("p", null, l.infos));
      const url = connu(l.lienCarte) ? lienSur(l.lienCarte) : "";
      if (url) {
        bloc.append(lienExterne(url, "Itinéraire", "bouton",
          "Itinéraire vers " + l.nom + " dans Google Maps (nouvel onglet)"));
      }
      ul.append(bloc);
    });

    // Puis la carte (Leaflet), pour les lieux dont lat et lng sont connus
    const places = lieux.filter(function (l) {
      return Number.isFinite(l.lat) && Number.isFinite(l.lng) && (l.lat || l.lng);
    });
    if (places.length) {
      const etape = creer("li", "acces-carte");
      const carte = creer("div", "carte");
      carte.setAttribute("role", "region");
      carte.setAttribute("aria-label", "Carte : " + places.map(function (l) { return l.nom; }).join(", "));
      etape.append(carte);
      ul.append(etape);
      chargerCarteQuandVisible(carte, places);
    }

    // Au bout du chemin : le dessin du Mas Nouveau
    const fin = creer("li", "acces-dessin");
    const img = creer("img", "vignette");
    img.src = "img/accueil-mas-nouveau-dessin.webp";
    img.width = 1600;
    img.height = 406;
    img.loading = "lazy";
    img.alt = "Dessin du Mas Nouveau vu du ciel, avec ses toits de tuiles, sa terrasse et ses jardins";
    fin.append(img);
    ul.append(fin);

    zone.append(ul);
  }

  // Carte Leaflet (copiée dans vendor/leaflet, fonds OpenStreetMap).
  // Rien n'est chargé (ni Leaflet, ni les fonds de carte) tant que
  // l'invité n'approche pas de la carte en faisant défiler la page.
  function chargerCarteQuandVisible(conteneur, places) {
    function charger() {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "vendor/leaflet/leaflet.css";
      document.head.append(css);
      const js = document.createElement("script");
      js.src = "vendor/leaflet/leaflet.js";
      js.onload = function () { dessinerCarte(conteneur, places); };
      document.head.append(js);
    }
    if (!("IntersectionObserver" in window)) return charger();
    const obs = new IntersectionObserver(function (entrees) {
      if (entrees.some(function (e) { return e.isIntersecting; })) {
        obs.disconnect();
        charger();
      }
    }, { rootMargin: "400px 0px" });
    obs.observe(conteneur);
  }

  function dessinerCarte(conteneur, places) {
    const L = window.L;
    if (!L) return;
    const carte = L.map(conteneur, {
      scrollWheelZoom: false,       // la molette fait défiler la page, pas la carte
      dragging: !L.Browser.mobile,  // sur téléphone, un doigt fait défiler la page
    });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(carte);

    // Marqueur corail cerclé d'olive profond, nom du lieu toujours affiché
    const points = places.map(function (l) {
      L.circleMarker([l.lat, l.lng], {
        radius: 10, weight: 3, color: "#3A3818", fillColor: "#F09367", fillOpacity: 1,
      }).addTo(carte).bindTooltip(l.nom, { permanent: true, direction: "top", offset: [0, -10] });
      return [l.lat, l.lng];
    });
    const zoom = Number.isFinite(SITE.zoomCarte) ? SITE.zoomCarte : 12;
    if (points.length === 1) carte.setView(points[0], zoom);
    else carte.fitBounds(points, { padding: [40, 40] });
  }

  // Petite flèche (vers le haut ou le bas) dessinée en SVG
  function fleche(versLeBas) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.setAttribute("class", "fleche");
    const trait = document.createElementNS(ns, "path");
    trait.setAttribute("d", versLeBas ? "M3 6l5 5 5-5" : "M3 10l5-5 5 5");
    svg.append(trait);
    return svg;
  }

  // En bas de chaque section : « Précédent · Menu · Suivant ».
  // L'ordre et les noms viennent des boutons de l'accueil ; une section
  // cachée (formulaire sans lien) est sautée.
  function renderNavSections() {
    const volets = Array.prototype.filter.call(
      document.querySelectorAll(".volets a[href^='#']"),
      function (a) { return !a.hidden; }
    ).map(function (a) {
      return { section: document.querySelector(a.getAttribute("href")), nom: a.textContent.trim() };
    }).filter(function (v) { return v.section && !v.section.hidden; });

    volets.forEach(function (v, i) {
      const nav = creer("nav", "nav-section");
      nav.setAttribute("aria-label", "Navigation entre les sections");

      function lien(cible, texte, label, classe) {
        const a = creer("a", "bouton " + classe);
        a.href = "#" + cible;
        if (label) a.setAttribute("aria-label", label);
        a.append(texte);
        return a;
      }

      const prec = volets[i - 1];
      const suiv = volets[i + 1];
      if (prec) {
        const a = lien(prec.section.id, prec.nom, "Section précédente : " + prec.nom, "nav-prec");
        a.prepend(fleche(false));
        nav.append(a);
      }
      nav.append(lien("accueil", "Menu", null, "nav-menu"));
      if (suiv) {
        const a = lien(suiv.section.id, suiv.nom, "Section suivante : " + suiv.nom, "nav-suiv");
        a.append(fleche(true));
        nav.append(a);
      }
      v.section.append(nav);
    });
  }

  // Volets : chaque bouton de l'accueil fait défiler jusqu'à sa section
  // (défilement fluide en CSS), puis le contenu de la section « pousse »
  // vers le haut en apparaissant. Les sections font aussi cette entrée
  // la première fois qu'on les atteint en faisant défiler la page.
  function animerVolets() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const contenus = document.querySelectorAll(".section .conteneur");
    document.documentElement.classList.add("avec-entrees");

    const observateur = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
          entree.target.classList.add("entre");
          observateur.unobserve(entree.target);
        }
      });
    }, { threshold: 0.15 });
    contenus.forEach(function (c) { observateur.observe(c); });

    // Rejoue l'entrée quand on clique un bouton, une fois le défilement fini
    document.querySelectorAll('.volets a[href^="#"], .nav-section a[href^="#"]').forEach(function (bouton) {
      bouton.addEventListener("click", function () {
        const section = document.querySelector(bouton.getAttribute("href"));
        const contenu = section && section.querySelector(".conteneur");
        if (!contenu) return;
        observateur.unobserve(contenu);
        contenu.classList.remove("entre");

        let fini = false;
        function entrer() {
          if (fini) return;
          fini = true;
          window.removeEventListener("scrollend", entrer);
          contenu.classList.add("entre");
        }
        window.addEventListener("scrollend", entrer);
        setTimeout(entrer, 900); // navigateurs sans l'événement « scrollend »
      });
    });
  }

  // Boutons : au survol (ou au focus clavier), le bord du remplissage ondule.
  // Adapté de l'exemple fourni : l'amplitude du filtre monte jusqu'à
  // AMPLITUDE_MAX, la fréquence du bruit oscille, puis tout redescend
  // à la sortie. L'animation s'arrête complètement au repos.
  function animerBoutons() {
    const bruit = document.getElementById("ondulation-bruit");
    const deplacement = document.getElementById("ondulation-deplacement");
    if (!bruit || !deplacement) return;
    const mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)");
    const AMPLITUDE_MAX = 16;
    let actif = false;
    let amplitude = 0;
    let image = 0;
    let enCours = false;

    function etape() {
      image += 4;
      const angle = image * Math.PI / 180;
      const fx = 0.005 + 0.001 * Math.cos(angle);
      const fy = 0.01 + 0.005 * Math.sin(angle);
      bruit.setAttribute("baseFrequency", fx + " " + fy);

      if (actif && amplitude < AMPLITUDE_MAX) amplitude += 1;
      if (!actif && amplitude > 0) amplitude -= 1;
      deplacement.setAttribute("scale", String(amplitude));

      if (actif || amplitude > 0) {
        requestAnimationFrame(etape);
      } else {
        enCours = false;
      }
    }

    function demarrer() {
      if (mouvementReduit.matches) return; // remplissage simple, sans ondulation
      actif = true;
      if (!enCours) {
        enCours = true;
        requestAnimationFrame(etape);
      }
    }
    function arreter() { actif = false; }

    document.querySelectorAll(".bouton").forEach(function (bouton) {
      bouton.addEventListener("mouseenter", demarrer);
      bouton.addEventListener("focus", demarrer);
      bouton.addEventListener("mouseleave", arreter);
      bouton.addEventListener("blur", arreter);
    });
  }

  if (typeof SITE === "undefined") {
    console.error("js/data.js n'a pas pu être lu : vérifiez sa syntaxe (virgules, guillemets).");
    return;
  }
  renderAccueil();
  renderProgramme();
  renderRsvp();
  renderLogement();
  renderAcces();
  renderNavSections();
  animerBoutons();
  animerVolets();
})();
