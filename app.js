(() => {
  "use strict";

  const C = window.HAVEN_CONFIG;
  if (!C) return;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const state = {
    season: C.seasonalRates.selectedSeason || "offPeak",
    roomFilter: "all",
    galleryFilter: "all",
    galleryIndex: 0,
    reviewIndex: 0,
    selectedRoom: null,
    roomSlides: {},
    isOwner: false,
    searched: false,
    guestFilter: null,
    promoApplied: false,
    bookingStep: 0,
    bookingAddons: new Set(),
    guestDetails: {},
    reference: ""
  };

  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const roomById = (id) => C.rooms.find((room) => room.id === id);
  const seasonName = () => C.seasonalRates.labels[state.season] || state.season;
  const money = (amount) => new Intl.NumberFormat(C.booking.locale || "en-US", { style: "currency", currency: C.booking.currency || "USD", maximumFractionDigits: 0 }).format(Math.round(amount));
  const directRate = (room, season = state.season) => Math.round(room.rates[season] * (1 - C.booking.directDiscount));
  const rackRate = (room, season = state.season) => room.rates[season];
  const image = (url, alt, more = "") => `<img src="${esc(url)}" alt="${esc(alt)}" ${more}>`;
  const dateValue = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  const dateFromValue = (value) => {
    if (!value) return null;
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
  };
  const dateDiff = (start, end) => {
    if (!start || !end) return 0;
    const a = dateFromValue(start);
    const b = dateFromValue(end);
    return Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 86400000);
  };
  const niceDate = (value) => {
    const date = dateFromValue(value);
    return date ? new Intl.DateTimeFormat(C.booking.locale || "en-US", { month: "short", day: "numeric", year: "numeric" }).format(date) : "Choose a date";
  };
  const showToast = (message) => {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("is-visible"), 3300);
  };

  function applyConfig() {
    Object.entries(C.theme || {}).forEach(([key, value]) => document.documentElement.style.setProperty(`--${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`, value));
    document.title = `${C.brand.name} | ${C.brand.eyebrow}`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = C.brand.seoDescription || C.brand.heroCopy;
    $$('[data-config]').forEach((node) => {
      const value = node.getAttribute("data-config").split(".").reduce((object, key) => object?.[key], C);
      if (value !== undefined) node.textContent = value;
    });
    $("#heroImage").src = C.heroImage;
    $("#diningImage").src = C.dining.image;
    $("#diningDishes").innerHTML = C.dining.dishes.map((dish) => `<li>${esc(dish)}</li>`).join("");
    $("#fullAddress").textContent = C.location.address;
    $(".map-illustration").setAttribute("aria-label", `Illustrated map for ${C.location.shortAddress}`);
    $("#coordinates").textContent = `Coordinates · ${C.location.latitude.toFixed(4)}° N, ${C.location.longitude.toFixed(4)}° E`;
    $("#heroLatitude").textContent = `${Math.abs(C.location.latitude).toFixed(2)}°${C.location.latitude < 0 ? "S" : "N"}`;
    $("#heroLongitude").textContent = `${Math.abs(C.location.longitude).toFixed(2)}°${C.location.longitude < 0 ? "W" : "E"}`;
    $("#mapLocality").textContent = C.location.mapLabels?.[0] || C.location.shortAddress;
    $("#mapNeighborhood").textContent = C.location.mapLabels?.[1] || "Nearby";
    $("#directDiscountText").textContent = `${Math.round(C.booking.directDiscount * 100)}%`;
    $("#breakfastOffer").textContent = C.booking.breakfastIncluded ? "and complimentary breakfast." : ".";
    $("#directionsLink").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${C.location.latitude},${C.location.longitude}`)}`;
    $("#footerAddress").textContent = C.location.shortAddress;
    $("#footerPhone").textContent = C.contact.phoneDisplay;
    $("#footerEmail").textContent = C.contact.email;
    $("#instagramLink").href = C.contact.instagram;
    $("#facebookLink").href = C.contact.facebook;
    $$('[data-phone]').forEach((link) => { link.href = `tel:${C.contact.phoneLink}`; });
    $$('[data-email]').forEach((link) => { link.href = `mailto:${C.contact.email}`; });
    const phoneText = $(`[data-phone] .phone-label`);
    if (phoneText) phoneText.textContent = "Call";
    const whatsappHref = whatsappUrl(`Hello ${C.brand.shortName}, I'd like to ask about a stay.`);
    $("#floatingWhatsApp").href = whatsappHref;
    $("#copyrightYear").textContent = new Date().getFullYear();
    const defaultDate = new Date();
    defaultDate.setDate(defaultDate.getDate() + (C.booking.minLeadDays || 1));
    const nextDate = new Date(defaultDate);
    nextDate.setDate(nextDate.getDate() + 2);
    const checkin = $("#searchCheckin");
    const checkout = $("#searchCheckout");
    checkin.min = dateValue(defaultDate);
    checkout.min = dateValue(nextDate);
    checkin.value = dateValue(defaultDate);
    checkout.value = dateValue(nextDate);
    $("#searchAdults").value = C.booking.defaultAdults;
    $("#searchChildren").value = C.booking.defaultChildren;
    $("#heroTitle").textContent = C.brand.heroTitle;
    $("#mobileStartingRate").textContent = `From ${money(Math.min(...C.rooms.map((room) => directRate(room, "offPeak"))))} / night`;
    $$('[data-season]').forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.season === state.season)));
    $("#seasonIndicator").textContent = `${seasonName()} rates`;
  }

  function whatsappUrl(message) {
    const digits = String(C.contact.whatsappNumber || "").replace(/\D/g, "");
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }

  function setCounter(input, delta) {
    const field = $(input);
    if (!field) return;
    if (input === "#searchAdults" || input === "#searchChildren") {
      const adults = $("#searchAdults");
      const children = $("#searchChildren");
      const other = input === "#searchAdults" ? Number(children.value) : Number(adults.value);
      const max = Math.max(input === "#searchAdults" ? 1 : 0, C.booking.maxGuests - other);
      const min = Number(field.min || 0);
      field.value = Math.max(min, Math.min(max, Number(field.value || min) + delta));
      normalizeGuestPair(adults, children, C.booking.maxGuests, field.id);
      updateBookingUI();
      return;
    }
    const min = Number(field.min || 0);
    const max = Math.min(Number(field.max || C.booking.maxGuests), C.booking.maxGuests);
    field.value = Math.max(min, Math.min(max, Number(field.value || min) + delta));
    if (input === "#searchCheckin") updateCheckoutMin();
    updateBookingUI();
  }

  function normalizeGuestPair(adultsField, childrenField, maximum, changedId = null) {
    if (!adultsField || !childrenField) return;
    const maxGuests = Math.max(1, Number(maximum) || 1);
    let adults = Math.max(1, Number(adultsField.value) || 1);
    let children = Math.max(0, Number(childrenField.value) || 0);
    if (changedId === adultsField.id) {
      adults = Math.min(adults, maxGuests);
      children = Math.min(children, Math.max(0, maxGuests - adults));
    } else if (changedId === childrenField.id) {
      children = Math.min(children, Math.max(0, maxGuests - 1));
      adults = Math.min(adults, Math.max(1, maxGuests - children));
    } else {
      adults = Math.min(adults, maxGuests);
      children = Math.min(children, Math.max(0, maxGuests - adults));
    }
    adultsField.value = adults;
    childrenField.value = children;
    adultsField.max = maxGuests;
    childrenField.max = Math.max(0, maxGuests - adults);
  }

  function updateCheckoutMin() {
    const checkin = $("#searchCheckin").value;
    if (!checkin) return;
    const minOut = dateFromValue(checkin);
    minOut.setDate(minOut.getDate() + 1);
    const checkout = $("#searchCheckout");
    checkout.min = dateValue(minOut);
    if (checkout.value && dateDiff(checkin, checkout.value) < 1) {
      const suggested = new Date(minOut);
      suggested.setDate(suggested.getDate() + 1);
      checkout.value = dateValue(suggested);
    }
  }

  function roomMatches(room) {
    if (state.roomFilter !== "all" && room.category !== state.roomFilter) return false;
    if (!room.available && !state.isOwner) return false;
    if (state.searched && state.guestFilter && room.maxGuests < state.guestFilter) return false;
    return true;
  }

  function renderRooms() {
    const rooms = C.rooms.filter(roomMatches);
    const grid = $("#roomGrid");
    if (!rooms.length) {
      grid.innerHTML = `<div class="empty-rooms"><p class="eyebrow">No rooms match those dates</p><h3>Let's try another set of dates.</h3><p>Change your guest count or ask us on WhatsApp about a flexible stay.</p></div>`;
      return;
    }
    grid.innerHTML = rooms.map((room) => {
      const slide = (state.roomSlides[room.id] || 0) % room.images.length;
      const netRate = directRate(room);
      return `<article class="room-card" data-room-card="${esc(room.id)}">
        <div class="room-photo">
          ${image(room.images[slide], room.name, `loading="lazy"`)}
          <span class="room-category">${esc(room.categoryLabel)}</span>
          <span class="room-availability ${room.available ? "" : "sold-out"}">${room.available ? "Available" : "Sold out"}</span>
          <div class="room-slider-controls"><button type="button" data-room-step="${esc(room.id)}" data-delta="-1" aria-label="Previous ${esc(room.name)} photo">‹</button><button type="button" data-room-step="${esc(room.id)}" data-delta="1" aria-label="Next ${esc(room.name)} photo">›</button></div>
        </div>
        <div class="room-card-content">
          <div class="room-title-row"><div><h3>${esc(room.name)}</h3><p>${esc(room.summary)}</p></div><div class="room-price"><del>${money(rackRate(room))}</del><strong>${money(netRate)}</strong><small>/ night</small></div></div>
          <div class="room-specs"><span><b class="spec-icon" aria-hidden="true">⌂</b>${room.size.toLocaleString()} sq ft</span><span><b class="spec-icon" aria-hidden="true">▱</b>${esc(room.bed)}</span><span><b class="spec-icon" aria-hidden="true">♙</b>Up to ${room.maxGuests}</span></div>
          <div class="room-amenities">${room.amenities.map((amenity) => `<span class="amenity-tag">${esc(amenity)}</span>`).join("")}</div>
          <div class="room-actions"><button class="room-detail-button" type="button" data-room-details="${esc(room.id)}">View details <span aria-hidden="true">↗</span></button><button class="button button-dark room-select" type="button" data-select-room="${esc(room.id)}" ${room.available ? "" : "disabled"}>${room.available ? "Select room" : "Sold out"} <span aria-hidden="true">${room.available ? "→" : "×"}</span></button></div>
        </div>
      </article>`;
    }).join("");
  }

  function renderInventoryControls() {
    $("#inventoryControls").innerHTML = C.rooms.map((room) => `<button type="button" class="inventory-pill" data-inventory="${esc(room.id)}" data-available="${room.available}" aria-label="Set ${esc(room.name)} ${room.available ? "sold out" : "available"}">${esc(room.name)} · ${room.available ? "Available" : "Sold out"}</button>`).join("");
  }

  function renderAmenities() {
    $("#amenityGrid").innerHTML = C.amenityGroups.map((group) => `<article class="amenity-card"><span class="amenity-icon" aria-hidden="true">${esc(group.icon)}</span><h3>${esc(group.title)}</h3><ul>${group.items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul></article>`).join("");
  }

  function renderGallery() {
    const filtered = C.gallery.filter((item) => state.galleryFilter === "all" || item.category === state.galleryFilter);
    const grid = $("#galleryGrid");
    grid.innerHTML = filtered.map((item, index) => `<button class="gallery-tile" type="button" data-gallery-index="${C.gallery.indexOf(item)}" aria-label="Open photo: ${esc(item.label)}">${image(item.image, item.label, `loading="lazy"`)}<span>${esc(item.label)}</span></button>`).join("");
  }

  function renderNearby() {
    $("#nearbyList").innerHTML = C.location.nearby.map((place) => `<div class="nearby-item"><div><strong>${esc(place.name)}</strong><small>${esc(place.note)}</small></div><span class="nearby-distance">${esc(place.distance)}</span></div>`).join("");
    $("#recommendationGrid").innerHTML = C.location.recommendations.map((item) => `<article class="recommendation-card"><span class="mini-label">${esc(item.tag)}</span><h4>${esc(item.title)}</h4><p>${esc(item.text)}</p></article>`).join("");
  }

  function renderReviews() {
    $("#reviewStats").innerHTML = C.reviewSummary.map((item) => `<div class="review-stat"><strong>${esc(item.score)}</strong><span>${esc(item.source)}</span></div>`).join("");
    const review = C.reviews[state.reviewIndex];
    $("#reviewCard").innerHTML = `<div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div><p class="review-quote">“${esc(review.quote)}”</p><div class="review-meta"><strong>${esc(review.name)}</strong><span>·</span><span>${esc(review.stay)}</span><span>·</span><span>${esc(review.date)}</span><span class="verified-label">· Demo badge preview</span></div>`;
    $("#reviewDots").innerHTML = C.reviews.map((_, index) => `<button type="button" class="carousel-dot" data-review-index="${index}" aria-label="Show review ${index + 1}" aria-pressed="${index === state.reviewIndex}"></button>`).join("");
  }

  function renderEventFormOptions() {
    $("#eventTags").innerHTML = C.eventInquiry.types.map((type) => `<span>${esc(type)}</span>`).join("");
    $("#eventType").innerHTML = `<option value="">Choose one</option>${C.eventInquiry.types.map((type) => `<option>${esc(type)}</option>`).join("")}`;
  }

  function renderPolicies() {
    $("#policyList").innerHTML = C.policies.map((item) => `<div class="policy-item"><strong>${esc(item.title)}</strong><span>${esc(item.text)}</span></div>`).join("");
    $("#faqList").innerHTML = C.faqs.map((item, index) => `<details class="faq-item" ${index === 0 ? "open" : ""}><summary>${esc(item.question)}</summary><p>${esc(item.answer)}</p></details>`).join("");
  }

  function showDialog(id) {
    const dialog = document.getElementById(id);
    if (!dialog || dialog.open) return;
    dialog.showModal();
    document.body.classList.add("modal-open");
  }

  function closeDialog(id) {
    const dialog = document.getElementById(id);
    if (dialog?.open) dialog.close();
  }

  function renderRoomDetails(id) {
    const room = roomById(id);
    if (!room) return;
    const off = directRate(room, "offPeak");
    const peak = directRate(room, "peak");
    $("#roomModalContent").innerHTML = `<div class="room-detail-layout"><div class="room-detail-photos">${image(room.images[0], room.name)}<div class="room-detail-thumbs">${room.images.slice(1, 3).map((url, index) => image(url, `${room.name} view ${index + 2}`, `loading="lazy"`)).join("")}</div></div><div class="room-detail-copy"><span class="eyebrow">${esc(room.categoryLabel)} · Up to ${room.maxGuests} guests</span><h2 id="roomModalTitle">${esc(room.name)}</h2><p>${esc(room.summary)}</p><ul class="room-detail-list"><li>${room.size.toLocaleString()} sq ft · ${esc(room.bed)}</li><li>${esc(room.layout)}</li>${room.amenities.map((amenity) => `<li>✦ ${esc(amenity)}</li>`).join("")}</ul><div class="room-detail-rates"><h3>Seasonal direct rates</h3><div class="room-rate-row"><span>${esc(C.seasonalRates.labels.offPeak)}</span><strong>${money(off)} / night</strong></div><div class="room-rate-row"><span>${esc(C.seasonalRates.labels.peak)}</span><strong>${money(peak)} / night</strong></div><div class="room-rate-row"><span>Direct booking saving</span><strong>${Math.round(C.booking.directDiscount * 100)}% off public rate</strong></div></div><button class="button button-dark" type="button" data-select-room="${esc(room.id)}">Select this room <span aria-hidden="true">→</span></button></div></div>`;
    showDialog("roomModal");
  }

  function currentDates() {
    let checkin = $("#searchCheckin").value;
    let checkout = $("#searchCheckout").value;
    if (!checkin) {
      const start = new Date();
      start.setDate(start.getDate() + 1);
      checkin = dateValue(start);
    }
    if (!checkout || dateDiff(checkin, checkout) < 1) {
      const end = dateFromValue(checkin);
      end.setDate(end.getDate() + 2);
      checkout = dateValue(end);
    }
    return { checkin, checkout };
  }

  function guestCount() {
    const adults = Number($("#searchAdults").value || C.booking.defaultAdults);
    const children = Number($("#searchChildren").value || C.booking.defaultChildren);
    return { adults, children, total: adults + children };
  }

  function openBooking(roomId = null) {
    const requestedGuests = guestCount().total;
    state.selectedRoom = roomById(roomId) || (state.selectedRoom && roomById(state.selectedRoom.id)) || C.rooms.find((room) => room.available && room.maxGuests >= requestedGuests) || C.rooms.find((room) => room.available) || C.rooms[0];
    state.bookingStep = 0;
    state.bookingAddons.clear();
    state.guestDetails = {};
    state.reference = "";
    if (!state.selectedRoom.available) {
      showToast("That room is currently marked sold out. Choose an available room or contact the host.");
      return;
    }
    renderBooking();
    updateBookingWhatsApp();
    closeDialog("roomModal");
    showDialog("bookingDrawer");
  }

  function bookingDates() {
    return currentDates();
  }

  function bookingGuests() {
    return guestCount();
  }

  function bookingMath() {
    const room = state.selectedRoom || C.rooms[0];
    const { checkin, checkout } = bookingDates();
    const nights = Math.max(1, dateDiff(checkin, checkout));
    const unit = directRate(room);
    const rack = rackRate(room);
    const roomTotal = unit * nights;
    const promoSavings = state.promoApplied ? Math.round(roomTotal * C.booking.promoDiscount) : 0;
    const addOnTotal = C.addOns.filter((addon) => state.bookingAddons.has(addon.id)).reduce((sum, addon) => sum + addon.price, 0);
    const subtotal = roomTotal - promoSavings + addOnTotal;
    const tax = Math.round(subtotal * C.booking.taxRate);
    return { room, checkin, checkout, nights, unit, rack, roomTotal, promoSavings, addOnTotal, subtotal, tax, total: subtotal + tax, guests: bookingGuests() };
  }

  function renderBookingProgress() {
    const labels = ["Stay", "Add-ons", "Your details", "Confirmed"];
    $("#bookingProgress").innerHTML = labels.map((label, index) => `<div class="progress-step ${index === state.bookingStep ? "is-current" : ""} ${index < state.bookingStep ? "is-complete" : ""}" data-step="${index + 1}" aria-current="${index === state.bookingStep ? "step" : "false"}">${label}</div>`).join("");
  }

  function renderBookingSummary() {
    const math = bookingMath();
    const summary = $("#bookingSummary");
    if (state.bookingStep === 3) {
      summary.hidden = true;
      return;
    }
    summary.hidden = false;
    summary.innerHTML = `<h3>Your stay</h3><div class="summary-line"><span>Room</span><strong>${esc(math.room.name)}</strong></div><div class="summary-line"><span>Dates</span><strong>${esc(niceDate(math.checkin))}<br>${esc(niceDate(math.checkout))}</strong></div><div class="summary-line"><span>Duration</span><strong>${math.nights} ${math.nights === 1 ? "night" : "nights"}</strong></div><div class="summary-line"><span>Guests</span><strong>${math.guests.adults} adult${math.guests.adults === 1 ? "" : "s"}${math.guests.children ? `, ${math.guests.children} child${math.guests.children === 1 ? "" : "ren"}` : ""}</strong></div><div class="summary-line"><span>Room subtotal</span><strong>${money(math.roomTotal - math.promoSavings)}</strong></div>${math.addOnTotal ? `<div class="summary-line"><span>Add-ons</span><strong>${money(math.addOnTotal)}</strong></div>` : ""}<div class="summary-line"><span>Estimated taxes</span><strong>${money(math.tax)}</strong></div><div class="summary-total"><span>Estimated total</span><strong>${money(math.total)}</strong></div><div class="summary-discount">Includes ${Math.round(C.booking.directDiscount * 100)}% direct-booking savings${math.promoSavings ? ` + ${money(math.promoSavings)} promo savings` : ""}.${C.booking.breakfastIncluded ? " Breakfast included." : ""}</div>`;
  }

  function renderBookingStepContent() {
    const room = state.selectedRoom || C.rooms[0];
    const dates = bookingDates();
    const guests = bookingGuests();
    const content = $("#bookingStepContent");
    if (state.bookingStep === 0) {
      content.innerHTML = `<h3 class="booking-step-title">Confirm the details</h3><p class="booking-step-subtitle">Adjust your dates and guests. Your direct rate updates as you go.</p><div class="selected-room-box">${image(room.images[0], room.name)}<div><strong>${esc(room.name)}</strong><span>${room.size.toLocaleString()} sq ft · ${esc(room.categoryLabel)}</span></div></div><div class="booking-form"><label>Check-in<input id="bookingCheckin" type="date" value="${esc(dates.checkin)}" min="${esc($("#searchCheckin").min)}" required></label><label>Check-out<input id="bookingCheckout" type="date" value="${esc(dates.checkout)}" min="${esc(dates.checkin)}" required></label><div class="full-field"><span class="mini-label">Guests</span><div class="guest-picker"><div class="guest-count"><label for="bookingAdults">Adults</label><div class="stepper"><button type="button" data-booking-count="bookingAdults" data-delta="-1" aria-label="Remove an adult">−</button><input id="bookingAdults" type="number" min="1" max="${Math.min(C.booking.maxGuests, room.maxGuests)}" value="${guests.adults}"><button type="button" data-booking-count="bookingAdults" data-delta="1" aria-label="Add an adult">+</button></div></div><div class="guest-count"><label for="bookingChildren">Children</label><div class="stepper"><button type="button" data-booking-count="bookingChildren" data-delta="-1" aria-label="Remove a child">−</button><input id="bookingChildren" type="number" min="0" max="${Math.max(0, room.maxGuests - guests.adults)}" value="${guests.children}"><button type="button" data-booking-count="bookingChildren" data-delta="1" aria-label="Add a child">+</button></div></div></div></div>${room.maxGuests < guests.total ? `<p class="full-field form-hint">This room accommodates up to ${room.maxGuests}. Update your guest count or choose another room.</p>` : ""}<p class="full-field form-hint">Breakfast is included for registered guests. Taxes are estimated in this demo.</p></div>`;
      normalizeGuestPair($("#bookingAdults"), $("#bookingChildren"), Math.min(C.booking.maxGuests, room.maxGuests));
      $("#searchAdults").value = $("#bookingAdults").value;
      $("#searchChildren").value = $("#bookingChildren").value;
      $$(".booking-form .form-hint").forEach((hint) => {
        if (hint.textContent.startsWith("This room accommodates up to")) hint.remove();
      });
    } else if (state.bookingStep === 1) {
      content.innerHTML = `<h3 class="booking-step-title">Make it your kind of stay</h3><p class="booking-step-subtitle">Optional extras are added once to your estimated total.</p><div class="addon-list">${C.addOns.map((addon) => `<label class="addon-option"><input type="checkbox" data-addon="${esc(addon.id)}" ${state.bookingAddons.has(addon.id) ? "checked" : ""}><span><strong>${esc(addon.name)}</strong><small>${esc(addon.description)}</small></span><em>+${money(addon.price)}</em></label>`).join("")}</div>`;
    } else if (state.bookingStep === 2) {
      content.innerHTML = `<h3 class="booking-step-title">A few details, please</h3><p class="booking-step-subtitle">The property team can use these details to confirm your request.</p><form class="booking-form" id="guestDetailsForm"><label class="full-field">Full name<input name="name" type="text" autocomplete="name" required placeholder="As shown on your ID" value="${esc(state.guestDetails.name || "")}"></label><label>Phone / WhatsApp<input name="phone" type="tel" autocomplete="tel" required placeholder="+92 ..." value="${esc(state.guestDetails.phone || "")}"></label><label>Email<input name="email" type="email" autocomplete="email" required placeholder="you@example.com" value="${esc(state.guestDetails.email || "")}"></label><label>Estimated arrival<select name="arrival" required><option value="">Select a time</option>${["Before 12 PM", "12–2 PM", "2–5 PM", "5–8 PM", "After 8 PM"].map((time) => `<option ${state.guestDetails.arrival === time ? "selected" : ""}>${time}</option>`).join("")}</select></label><label>Payment preference<select name="payment" required><option value="">Choose one</option>${["Pay at property", "Bank transfer / mobile wallet", "Credit / debit card"].map((method) => `<option ${state.guestDetails.payment === method ? "selected" : ""}>${method}</option>`).join("")}</select></label><label class="full-field">Special requests<textarea name="requests" placeholder="Accessibility, dietary needs or anything that would make your stay easier">${esc(state.guestDetails.requests || "")}</textarea></label><small class="full-field form-hint">Payment is not collected in this demo.</small></form>`;
      $("#guestDetailsForm").addEventListener("input", rememberGuestDetails);
      $("#guestDetailsForm").addEventListener("change", rememberGuestDetails);
    } else {
      const math = bookingMath();
      content.innerHTML = `<div class="booking-confirmation"><span class="confirmation-check" aria-hidden="true">✓</span><p class="eyebrow">Your request is ready</p><h3>Thank you, ${esc(state.guestDetails.name || "guest")}.</h3><p>This is a demo confirmation only. No reservation has been sent to a property system.</p><div class="reference-code">${esc(state.reference)}</div><div class="confirmation-summary"><p><span>Room</span><strong>${esc(math.room.name)}</strong></p><p><span>Stay</span><strong>${esc(niceDate(math.checkin))} – ${esc(niceDate(math.checkout))}</strong></p><p><span>Guests</span><strong>${math.guests.total}</strong></p><p><span>Estimated total</span><strong>${money(math.total)}</strong></p></div><div class="confirmation-actions"><button class="button button-outline" type="button" id="addCalendar">Add to calendar</button><button class="button button-dark" type="button" id="bookAnother">Book another stay</button></div></div>`;
      $("#addCalendar").addEventListener("click", downloadCalendarEvent);
      $("#bookAnother").addEventListener("click", () => {
        state.selectedRoom = null;
        state.bookingAddons.clear();
        state.bookingStep = 0;
        state.reference = "";
        state.guestDetails = {};
        closeDialog("bookingDrawer");
        document.querySelector("#rooms").scrollIntoView({ behavior: "smooth" });
      });
    }
  }

  function renderBookingFooter() {
    const footer = $("#bookingFooter");
    if (state.bookingStep === 3) {
      footer.innerHTML = "";
      return;
    }
    footer.innerHTML = `${state.bookingStep > 0 ? `<button class="button back-button" type="button" id="bookingBack">Back</button>` : `<span></span>`}<button class="button button-dark" type="button" id="bookingNext">${state.bookingStep === 2 ? "Confirm demo request" : "Continue"} <span aria-hidden="true">→</span></button>`;
    const back = $("#bookingBack");
    if (back) back.addEventListener("click", () => { rememberGuestDetails(); state.bookingStep -= 1; renderBooking(); });
    $("#bookingNext").addEventListener("click", advanceBooking);
  }

  function renderBooking() {
    renderBookingProgress();
    renderBookingStepContent();
    renderBookingSummary();
    renderBookingFooter();
    updateBookingWhatsApp();
  }

  function rememberGuestDetails() {
    const form = $("#guestDetailsForm");
    if (!form) return;
    state.guestDetails = Object.fromEntries(new FormData(form).entries());
  }

  function updateBookingWhatsApp() {
    if (!state.selectedRoom) return;
    const math = bookingMath();
    const guestText = `${math.guests.adults} adult${math.guests.adults === 1 ? "" : "s"}${math.guests.children ? `, ${math.guests.children} child${math.guests.children === 1 ? "" : "ren"}` : ""}`;
    const message = `Hello ${C.brand.shortName}, I'd like to book ${math.room.name} from ${niceDate(math.checkin)} to ${niceDate(math.checkout)} (${math.nights} nights) for ${guestText}. Estimated total: ${money(math.total)} including estimated taxes. Please confirm availability.`;
    $("#bookingWhatsApp").href = whatsappUrl(message);
  }

  function advanceBooking() {
    if (state.bookingStep === 0) {
      const checkin = $("#bookingCheckin").value;
      const checkout = $("#bookingCheckout").value;
      const adults = Number($("#bookingAdults").value || 1);
      const children = Number($("#bookingChildren").value || 0);
      if (!checkin || !checkout || dateDiff(checkin, checkout) < 1) {
        showToast("Choose a valid check-out date after your check-in.");
        return;
      }
      if (adults + children > C.booking.maxGuests) {
        showToast(`This demo supports up to ${C.booking.maxGuests} guests per booking.`);
        return;
      }
      if (adults + children > state.selectedRoom.maxGuests) {
        showToast(`${state.selectedRoom.name} accommodates up to ${state.selectedRoom.maxGuests} guests. Please adjust guests or select another room.`);
        return;
      }
      $("#searchCheckin").value = checkin;
      $("#searchCheckout").value = checkout;
      $("#searchAdults").value = adults;
      $("#searchChildren").value = children;
    } else if (state.bookingStep === 1) {
      state.bookingAddons = new Set($$("[data-addon]:checked").map((input) => input.dataset.addon));
    } else if (state.bookingStep === 2) {
      const form = $("#guestDetailsForm");
      if (!form.checkValidity()) { form.reportValidity(); return; }
      rememberGuestDetails();
      state.reference = `RVH-${Math.random().toString(36).slice(2, 5).toUpperCase()}-${Date.now().toString().slice(-5)}`;
      state.bookingStep = 3;
      renderBooking();
      return;
    }
    state.bookingStep += 1;
    renderBooking();
  }

  function downloadCalendarEvent() {
    const math = bookingMath();
    const start = math.checkin.replaceAll("-", "");
    const end = math.checkout.replaceAll("-", "");
    const details = `Demo booking reference ${state.reference}. This is not a confirmed reservation.`;
    const safeBrand = C.brand.name.replace(/[^a-z0-9-]/gi, "-");
    const calendarDomain = (C.contact.email.split("@").pop() || "property.example").replace(/[^a-z0-9.-]/gi, "");
    const ics = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//${safeBrand}//Demo Booking//EN\r\nBEGIN:VEVENT\r\nUID:${state.reference}@${calendarDomain}\r\nDTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}\r\nDTSTART;VALUE=DATE:${start}\r\nDTEND;VALUE=DATE:${end}\r\nSUMMARY:${C.brand.shortName} — ${math.room.name}\r\nDESCRIPTION:${details}\r\nLOCATION:${C.location.address}\r\nEND:VEVENT\r\nEND:VCALENDAR`;
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "ridgeview-haven-demo-booking.ics";
    link.click();
    URL.revokeObjectURL(link.href);
    showToast("Calendar file downloaded. This is a demo booking.");
  }

  function showLightbox(index) {
    state.galleryIndex = (index + C.gallery.length) % C.gallery.length;
    const item = C.gallery[state.galleryIndex];
    $("#lightboxImage").src = item.image;
    $("#lightboxImage").alt = item.label;
    $("#lightboxCaption").textContent = `${item.label} · ${state.galleryIndex + 1} of ${C.gallery.length}`;
    showDialog("lightbox");
  }

  function moveLightbox(delta) {
    showLightbox(state.galleryIndex + delta);
  }

  function setSeason(season) {
    if (!C.seasonalRates.labels[season]) return;
    state.season = season;
    $$('[data-season]').forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.season === season)));
    $("#seasonIndicator").textContent = `${seasonName()} rates`;
    $("#mobileStartingRate").textContent = `From ${money(Math.min(...C.rooms.map((room) => directRate(room))))} / night`;
    renderRooms();
    updateBookingUI();
  }

  function updateBookingUI() {
    if (!$("#bookingDrawer").open) return;
    renderBookingSummary();
    updateBookingWhatsApp();
  }

  function initEvents() {
    $("#ownerToggle").addEventListener("click", (event) => {
      state.isOwner = !state.isOwner;
      event.currentTarget.setAttribute("aria-pressed", String(state.isOwner));
      $("#ownerPanel").hidden = !state.isOwner;
      renderRooms();
    });
    $$("[data-season]").forEach((button) => button.addEventListener("click", () => setSeason(button.dataset.season)));
    $("#inventoryControls").addEventListener("click", (event) => {
      const button = event.target.closest("[data-inventory]");
      if (!button) return;
      const room = roomById(button.dataset.inventory);
      room.available = !room.available;
      renderInventoryControls();
      renderRooms();
      showToast(`${room.name}: ${room.available ? "Available" : "Sold out"}`);
    });

    $("#menuToggle").addEventListener("click", (event) => {
      const isOpen = event.currentTarget.getAttribute("aria-expanded") === "true";
      event.currentTarget.setAttribute("aria-expanded", String(!isOpen));
      event.currentTarget.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      $("#mainNav").classList.toggle("is-open", !isOpen);
    });
    $$("#mainNav a").forEach((link) => link.addEventListener("click", () => {
      $("#mainNav").classList.remove("is-open");
      $("#menuToggle").setAttribute("aria-expanded", "false");
      $("#menuToggle").setAttribute("aria-label", "Open navigation menu");
    }));

    $("#availabilityForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const checkin = $("#searchCheckin").value;
      const checkout = $("#searchCheckout").value;
      if (dateDiff(checkin, checkout) < 1) {
        $("#searchCheckout").setCustomValidity("Check-out must be after check-in.");
        $("#searchCheckout").reportValidity();
        return;
      }
      $("#searchCheckout").setCustomValidity("");
      const guests = guestCount();
      if (guests.total > C.booking.maxGuests) {
        showToast(`This demo supports up to ${C.booking.maxGuests} guests.`);
        return;
      }
      state.searched = true;
      state.guestFilter = guests.total;
      const code = $("#promoCode").value.trim().toUpperCase();
      state.promoApplied = code === String(C.booking.promoCode).toUpperCase();
      renderRooms();
      const available = C.rooms.filter(roomMatches).length;
      showToast(state.promoApplied ? `Code applied: ${Math.round(C.booking.promoDiscount * 100)}% extra demo saving. ${available} stay${available === 1 ? "" : "s"} match.` : `${available} stay${available === 1 ? "" : "s"} match your dates and guest count.`);
      $("#rooms").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("#searchCheckin").addEventListener("change", updateCheckoutMin);
    $("#searchCheckout").addEventListener("change", () => $("#searchCheckout").setCustomValidity(""));
    $$("[data-count]").forEach((button) => button.addEventListener("click", () => setCounter(`#${button.dataset.count}`, Number(button.dataset.delta))));
    $$("#searchAdults, #searchChildren").forEach((input) => input.addEventListener("change", () => {
      normalizeGuestPair($("#searchAdults"), $("#searchChildren"), C.booking.maxGuests, input.id);
    }));

    $("#roomFilters").addEventListener("click", (event) => {
      const button = event.target.closest("[data-room-filter]");
      if (!button) return;
      state.roomFilter = button.dataset.roomFilter;
      $$('[data-room-filter]').forEach((filter) => {
        const active = filter === button;
        filter.classList.toggle("is-active", active);
        filter.setAttribute("aria-pressed", String(active));
      });
      renderRooms();
    });
    $("#roomGrid").addEventListener("click", (event) => {
      const slideButton = event.target.closest("[data-room-step]");
      if (slideButton) {
        const room = roomById(slideButton.dataset.roomStep);
        const length = room.images.length;
        state.roomSlides[room.id] = ((state.roomSlides[room.id] || 0) + Number(slideButton.dataset.delta) + length) % length;
        renderRooms();
        return;
      }
      const details = event.target.closest("[data-room-details]");
      if (details) { renderRoomDetails(details.dataset.roomDetails); return; }
      const select = event.target.closest("[data-select-room]");
      if (select) openBooking(select.dataset.selectRoom);
    });
    $("#roomModalContent").addEventListener("click", (event) => {
      const select = event.target.closest("[data-select-room]");
      if (select) openBooking(select.dataset.selectRoom);
    });
    $$('[data-open-booking]').forEach((button) => button.addEventListener("click", (event) => {
      event.preventDefault();
      openBooking();
    }));

    $("#galleryFilters").addEventListener("click", (event) => {
      const button = event.target.closest("[data-gallery-filter]");
      if (!button) return;
      state.galleryFilter = button.dataset.galleryFilter;
      $$('[data-gallery-filter]').forEach((filter) => {
        const active = filter === button;
        filter.classList.toggle("is-active", active);
        filter.setAttribute("aria-pressed", String(active));
      });
      renderGallery();
    });
    $("#galleryGrid").addEventListener("click", (event) => {
      const tile = event.target.closest("[data-gallery-index]");
      if (tile) showLightbox(Number(tile.dataset.galleryIndex));
    });
    $(".lightbox-prev").addEventListener("click", () => moveLightbox(-1));
    $(".lightbox-next").addEventListener("click", () => moveLightbox(1));

    $("#reviewPrev").addEventListener("click", () => { state.reviewIndex = (state.reviewIndex + C.reviews.length - 1) % C.reviews.length; renderReviews(); });
    $("#reviewNext").addEventListener("click", () => { state.reviewIndex = (state.reviewIndex + 1) % C.reviews.length; renderReviews(); });
    $("#reviewDots").addEventListener("click", (event) => {
      const dot = event.target.closest("[data-review-index]");
      if (!dot) return;
      state.reviewIndex = Number(dot.dataset.reviewIndex);
      renderReviews();
    });

    $("#eventForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      if (!form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form).entries());
      const message = `Hello ${C.brand.shortName}, I'm planning a ${data.eventType.toLowerCase()}. Event/company: ${data.eventName}. Rooms: ${data.roomsNeeded}. Dates: ${data.eventDates}. Contact: ${data.contactName}, ${data.contactDetail}. Please share details.`;
      window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
      showToast("WhatsApp opened with your inquiry. Send the message to reach the host.");
    });
    $("#newsletterForm").addEventListener("submit", (event) => {
      event.preventDefault();
      if (!event.currentTarget.reportValidity()) return;
      event.currentTarget.reset();
      showToast("Thanks for your interest. Newsletter signup is a demo only.");
    });

    $("#bookingDrawer").addEventListener("click", (event) => {
      const stepper = event.target.closest("[data-booking-count]");
      if (stepper) {
        const field = $(`#${stepper.dataset.bookingCount}`);
        const min = Number(field.min || 0);
        const adults = $("#bookingAdults");
        const children = $("#bookingChildren");
        const sibling = field.id === "bookingAdults" ? children : adults;
        const roomMaximum = Math.min(C.booking.maxGuests, state.selectedRoom?.maxGuests || C.booking.maxGuests);
        const max = Math.max(min, roomMaximum - Number(sibling.value || 0));
        field.value = Math.max(min, Math.min(max, Number(field.value || min) + Number(stepper.dataset.delta)));
        normalizeGuestPair(adults, children, roomMaximum, field.id);
        $("#searchAdults").value = adults.value;
        $("#searchChildren").value = children.value;
        renderBookingSummary();
        updateBookingWhatsApp();
        return;
      }
      const addon = event.target.closest("[data-addon]");
      if (addon) {
        state.bookingAddons = new Set($$("[data-addon]:checked").map((input) => input.dataset.addon));
        renderBookingSummary();
        updateBookingWhatsApp();
      }
    });
    $("#bookingDrawer").addEventListener("change", (event) => {
      if (event.target.id === "bookingCheckin") {
        const out = dateFromValue(event.target.value);
        if (!out) return;
        out.setDate(out.getDate() + 1);
        const checkoutField = $("#bookingCheckout");
        checkoutField.min = dateValue(out);
        if (dateDiff(event.target.value, checkoutField.value) < 1) {
          out.setDate(out.getDate() + 1);
          checkoutField.value = dateValue(out);
        }
        $("#searchCheckin").value = event.target.value;
      }
      if (event.target.id === "bookingCheckout") $("#searchCheckout").value = event.target.value;
      if (event.target.id === "bookingAdults") $("#searchAdults").value = event.target.value;
      if (event.target.id === "bookingChildren") $("#searchChildren").value = event.target.value;
      if (event.target.id === "bookingAdults" || event.target.id === "bookingChildren") {
        normalizeGuestPair($("#bookingAdults"), $("#bookingChildren"), Math.min(C.booking.maxGuests, state.selectedRoom?.maxGuests || C.booking.maxGuests), event.target.id);
        $("#searchAdults").value = $("#bookingAdults").value;
        $("#searchChildren").value = $("#bookingChildren").value;
      }
      renderBookingSummary();
      updateBookingWhatsApp();
    });
    $("#bookingWhatsApp").addEventListener("click", (event) => {
      if (!state.selectedRoom) { event.preventDefault(); showToast("Select a room to prepare your WhatsApp booking message."); }
    });

    $$('[data-close-dialog]').forEach((button) => button.addEventListener("click", () => closeDialog(button.dataset.closeDialog)));
    $$("dialog").forEach((dialog) => {
      dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
      dialog.addEventListener("close", () => {
        if (!$$("dialog").some((item) => item.open)) document.body.classList.remove("modal-open");
      });
      dialog.addEventListener("keydown", (event) => {
        if (dialog.id === "lightbox" && event.key === "ArrowRight") moveLightbox(1);
        if (dialog.id === "lightbox" && event.key === "ArrowLeft") moveLightbox(-1);
      });
    });
  }

  applyConfig();
  renderRooms();
  renderInventoryControls();
  renderAmenities();
  renderGallery();
  renderNearby();
  renderReviews();
  renderEventFormOptions();
  renderPolicies();
  initEvents();
})();
