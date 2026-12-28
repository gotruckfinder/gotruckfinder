(function () {
  "use strict";
  const page = document.querySelector("[data-vehicle-category]");
  if (!page) return;
  const category = page.dataset.vehicleCategory;
  const grid = document.getElementById("categoryVehicleGrid");
  const count = document.getElementById("categoryVehicleCount");
  const empty = document.getElementById("categoryVehicleEmpty");
  const searchInput = document.getElementById("categoryVehicleSearch");
  let searchTerm = "";
  let currentVehicles = Array.isArray(window.TRUCK_FINDER_VEHICLES) ? window.TRUCK_FINDER_VEHICLES : [];
  const vehiclesReady = window.TRUCK_FINDER_VEHICLES_READY && typeof window.TRUCK_FINDER_VEHICLES_READY.then === "function";
  let inventoryReady = !vehiclesReady;
  if (!grid || !count || !empty) return;

  function addLine(parent, label, value) {
    if (value === undefined || value === null || String(value).trim() === "") return;
    const line = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = label + ": ";
    line.append(strong, document.createTextNode(String(value)));
    parent.appendChild(line);
  }

  function normalizeCategory(value) {
    return String(value || "").trim().toLowerCase().replace(/\s+/g, " ").replace(/s$/, "");
  }

  function render(allVehicles) {
    if (!inventoryReady) {
      count.textContent = "Loading available vehicles...";
      empty.hidden = true;
      return;
    }
    const targetCategory = normalizeCategory(category);
    const vehicles = (Array.isArray(allVehicles) ? allVehicles : []).filter(vehicle => {
      const status = String(vehicle.status || "").trim().toLowerCase();
      if (normalizeCategory(vehicle.category) !== targetCategory ||
          !["available", "sold"].includes(status)) return false;
      if (!searchTerm) return true;
      let searchableFields = [];
      if (category === "Aerial Work Platforms") {
        searchableFields = [vehicle.boom_length, vehicle.boomLength];
      } else if (category === "Sanitation Trucks") {
        searchableFields = [vehicle.title, vehicle.specifications, vehicle.mileage];
      } else if (category === "Tank Trucks") {
        searchableFields = [vehicle.mileage, vehicle.capacity, vehicle.title];
      } else {
        searchableFields = [vehicle.title, vehicle.brand, vehicle.model, vehicle.year];
      }
      return searchableFields.some(value => String(value || "").toLowerCase().includes(searchTerm));
    }).map((vehicle, index) => ({ vehicle, index }));

    function numericPrice(vehicle) {
      const candidates = [vehicle.priceUSD, vehicle.price_usd, vehicle.priceMinUSD, vehicle.price_min_usd];
      for (const candidate of candidates) {
        if (candidate !== null && candidate !== undefined && candidate !== "") {
          const number = Number(candidate);
          if (Number.isFinite(number) && number > 0) return number;
        }
      }
      const raw = String(vehicle.price || "").trim();
      if (!raw || /contact|negotiable|price on request|n\/a/i.test(raw)) return null;
      const match = raw.replace(/,/g, "").match(/\d+(?:\.\d+)?/);
      return match ? Number(match[0]) : null;
    }

    function uploadTime(vehicle) {
      const raw = vehicle.created_at || vehicle.createdAt || vehicle.uploaded_at || vehicle.uploadedAt || vehicle.created || "";
      if (typeof raw === "number") return raw < 1e12 ? raw * 1000 : raw;
      const time = raw ? Date.parse(raw) : NaN;
      return Number.isFinite(time) ? time : null;
    }

    vehicles.sort((a, b) => {
      const priceA = numericPrice(a.vehicle);
      const priceB = numericPrice(b.vehicle);
      if (priceA !== null && priceB !== null) return priceA - priceB || a.index - b.index;
      if (priceA !== null) return -1;
      if (priceB !== null) return 1;
      const timeA = uploadTime(a.vehicle);
      const timeB = uploadTime(b.vehicle);
      if (timeA !== null && timeB !== null) return timeA - timeB || a.index - b.index;
      if (timeA !== null) return -1;
      if (timeB !== null) return 1;
      return a.index - b.index;
    });

    grid.replaceChildren();
    count.textContent = vehicles.length + " matching vehicle(s)";
    empty.hidden = vehicles.length > 0;
    vehicles.forEach(({vehicle}) => {
      try {
      const card = document.createElement("article");
      card.className = "category-vehicle-card";
      const link = document.createElement("a");
      link.className = "category-vehicle-link";
      link.href = "/vehicle-details?id=" + encodeURIComponent(vehicle.id);
      if (vehicle.image) {
        const picture = document.createElement("picture");
        picture.style.display = "block";
        const mobileImage = String(vehicle.mobileImage || "").trim();
        if (mobileImage) {
          const source = document.createElement("source");
          source.media = "(max-width: 700px)";
          source.type = "image/webp";
          source.srcset = mobileImage;
          picture.appendChild(source);
        }
        const image = document.createElement("img");
        image.src = vehicle.image;
        image.alt = vehicle.imageAlt || vehicle.title || category;
        image.loading = "lazy";
        image.onerror = function () { this.style.display = "none"; };
        picture.appendChild(image);
        link.appendChild(picture);
      }
      const body = document.createElement("div");
      body.className = "category-vehicle-body";
      const heading = document.createElement("h3");
      const titleText = document.createElement("span");
      const isNewAerialPlatform = category === "Aerial Work Platforms" && String(vehicle.vehicle_condition || "").trim().toLowerCase() === "new";
      const rawVehicleTitle = String(vehicle.title || (isNewAerialPlatform ? "Aerial Work Platform" : "Used " + category));
      titleText.textContent = isNewAerialPlatform
        ? (/^new\b/i.test(rawVehicleTitle) ? rawVehicleTitle : rawVehicleTitle.replace(/^used\b\s*/i, "").replace(/^/, "New "))
        : rawVehicleTitle;
      const titleLength = titleText.textContent.trim().length;
      heading.style.fontSize = titleLength > 58 ? "14px" : titleLength > 46 ? "15px" : titleLength > 34 ? "16px" : "18px";
      heading.title = titleText.textContent;
      heading.appendChild(titleText);
      {
        const fallbackCondition = category === "Truck Cranes" ? "Used" : "New";
        const condition = String(vehicle.vehicle_condition || fallbackCondition).trim().toLowerCase() === "new" ? "New" : "Used";
        const conditionBadge = document.createElement("span");
        conditionBadge.textContent = condition;
        conditionBadge.style.cssText = "display:inline-block;margin:0 0 8px;padding:4px 9px;border-radius:4px;background:" + (condition === "New" ? "#e8f5e9" : "#eaf1fa") + ";color:" + (condition === "New" ? "#18743a" : "#0646ad") + ";font-size:12px;font-weight:800;line-height:1.2;";
        conditionBadge.setAttribute("aria-label", "Vehicle condition: " + condition);
        body.insertBefore(conditionBadge, heading);
      }
      const isSold = String(vehicle.status || "").trim().toLowerCase() === "sold";
      if (isSold) {
        const soldBadge = document.createElement("span");
        soldBadge.textContent = "SOLD";
        soldBadge.style.cssText = "display:inline-block;margin-left:8px;padding:3px 7px;background:#c62828;color:#fff;font-size:11px;font-weight:700;line-height:1.2;border-radius:3px;vertical-align:middle;";
        heading.appendChild(soldBadge);
      }
      body.appendChild(heading);
      if (category === "Aerial Work Platforms") {
        addLine(body, "Brand", vehicle.brand);
        addLine(body, "Year", vehicle.year);
        addLine(body, "Boom Length", vehicle.boom_length || vehicle.boomLength);
      } else {
        addLine(body, "Brand", vehicle.brand);
        addLine(body, "Model", vehicle.model);
        addLine(body, "Year", vehicle.year);
        if (category === "Tank Trucks") {
          addLine(body, "Tanker Volume", vehicle.mileage ? String(vehicle.mileage) + " CBM" : (vehicle.capacity ? String(vehicle.capacity) + " CBM" : ""));
        } else {
          addLine(body, "Type", vehicle.sub_category || vehicle.subCategory);
          addLine(body, "Specifications", vehicle.specifications);
        }
      }
      const price = document.createElement("p");
      price.className = "category-vehicle-price";
      const rawMin = vehicle.priceUSD ?? vehicle.price_usd ?? vehicle.priceMinUSD ?? vehicle.price_min_usd;
      const rawMax = vehicle.priceMaxUSD ?? vehicle.price_max_usd;
      const minPrice = rawMin === null || rawMin === undefined || rawMin === "" ? NaN : Number(String(rawMin).replace(/[$,\s]/g, ""));
      const maxPrice = rawMax === null || rawMax === undefined || rawMax === "" ? minPrice : Number(String(rawMax).replace(/[$,\s]/g, ""));
      const rawPrice = String(vehicle.price || "").trim();
      const priceFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
      if (Number.isFinite(minPrice) && minPrice > 0) {
        price.textContent = "$" + priceFormatter.format(minPrice) +
          (Number.isFinite(maxPrice) && maxPrice > minPrice ? " - $" + priceFormatter.format(maxPrice) : "");
      } else if (/^\$?\s*\d[\d,]*(?:\.\d+)?$/.test(rawPrice)) {
        price.textContent = "$" + priceFormatter.format(Number(rawPrice.replace(/[$,\s]/g, "")));
      } else {
        price.textContent = rawPrice || "Contact for Price";
      }
      body.appendChild(price);
      const hint = document.createElement("span");
      hint.className = "details-hint";
      hint.textContent = "View Details →";
      body.appendChild(hint);
      link.appendChild(body);
      card.appendChild(link);

      if (!isSold) {
        const actions = document.createElement("div");
        actions.className = "vehicle-buttons";
        const inquiry = document.createElement("button");
        inquiry.type = "button";
        inquiry.className = "inquiry-btn";
        inquiry.textContent = "Inquire Now";
        inquiry.addEventListener("click", function () {
          if (typeof window.openInquiry === "function") window.openInquiry(vehicle);
        });
        actions.appendChild(inquiry);
        card.appendChild(actions);
      }
      grid.appendChild(card);
      } catch (renderError) {
        console.error("Unable to render vehicle card:", vehicle && vehicle.id, renderError);
        const fallbackCard = document.createElement("article");
        fallbackCard.className = "category-vehicle-card";
        const fallbackLink = document.createElement("a");
        fallbackLink.className = "category-vehicle-link";
        fallbackLink.href = "/vehicle-details?id=" + encodeURIComponent(vehicle && vehicle.id || "");
        fallbackLink.textContent = String(vehicle && vehicle.title || "View vehicle details");
        fallbackCard.appendChild(fallbackLink);
        grid.appendChild(fallbackCard);
      }
    });
  }

  if (searchInput) searchInput.addEventListener("input", function () {
    searchTerm = searchInput.value.trim().toLowerCase();
    render(currentVehicles);
  });

  if (vehiclesReady) {
    count.textContent = "Loading available vehicles...";
    empty.hidden = true;
    window.TRUCK_FINDER_VEHICLES_READY.then(function (vehicles) {
      currentVehicles = Array.isArray(vehicles) ? vehicles : [];
      inventoryReady = true;
      render(currentVehicles);
    }).catch(function () {
      currentVehicles = Array.isArray(window.TRUCK_FINDER_VEHICLES) ? window.TRUCK_FINDER_VEHICLES : [];
      inventoryReady = true;
      render(currentVehicles);
    });
  } else {
    render(currentVehicles);
  }
})();