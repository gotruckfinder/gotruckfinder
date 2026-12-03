const DASHBOARD_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Truck Finder Dashboard</title>
<style>
*{box-sizing:border-box}
body{margin:0;font-family:Arial,sans-serif;background:#f4f5f7;color:#222}
header{background:#182536;color:white;padding:20px 28px;font-size:20px;font-weight:bold}
main{max-width:1200px;margin:30px auto;padding:0 20px}
h1{font-size:26px}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:15px}
.stat,.panel{background:white;padding:22px;border-radius:10px}
.stat strong{display:block;font-size:30px;margin-top:12px}
.panel{margin-top:24px}
button{background:#182536;color:white;border:0;padding:11px 18px;border-radius:6px;cursor:pointer}
input{padding:11px;border:1px solid #ddd;border-radius:6px;width:260px;max-width:100%}
table{width:100%;border-collapse:collapse;margin-top:18px;table-layout:fixed}
th,td{text-align:left;padding:13px 10px;border-bottom:1px solid #eee;font-size:14px;vertical-align:middle}
th{color:#777}
th:nth-child(1),td:nth-child(1){width:16%}
th:nth-child(2),td:nth-child(2){width:34%}
th:nth-child(3),td:nth-child(3){width:14%}
th:nth-child(4),td:nth-child(4){width:36%}
.vehicle-code-cell,.vehicle-title-cell{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.action-cell{white-space:nowrap}
.action-controls{display:flex;align-items:center;gap:6px;flex-wrap:nowrap;white-space:nowrap}
.action-controls select{max-width:108px;min-width:88px;padding:8px 5px}
.action-controls button{padding:9px 12px;white-space:nowrap;font-size:13px;flex:0 0 auto}
@media(max-width:900px){.panel{overflow-x:auto}table{min-width:900px}}
#message{color:#777;margin-top:15px}
@media(max-width:700px){
.stats{grid-template-columns:repeat(2,1fr)}
.panel{overflow-x:auto}
}
.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin: 15px 0;
}

#vehicleFormPanel h3 {
  margin-top: 24px;
  margin-bottom: 12px;
  font-size: 17px;
}

#vehicleFormPanel label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
}

#vehicleFormPanel input:not([type="checkbox"]),
#vehicleFormPanel select,
#vehicleFormPanel textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 14px;
}

#vehicleFormPanel textarea {
  resize: vertical;
  margin-bottom: 12px;
  min-height: 180px;
  line-height: 1.5;
}
#vehicleFormPanel textarea[name="specifications"] { min-height: 240px; }
#vehicleFormPanel textarea[name="description"] { min-height: 280px; }
#vehicleFormPanel textarea[name="meta_description"] { min-height: 150px; }

/* Description rich-text editor: make the writing area visibly distinct. */
#vehicleFormPanel .rich-editor-wrap {
  display: block;
  width: 100%;
  min-height: 330px;
  border: 2px solid #9aaec5;
  border-radius: 8px;
  background: #fff;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(15,35,60,.10);
}
#vehicleFormPanel .rich-editor-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px;
  background: #f3f6fa;
  border-bottom: 1px solid #cbd5e1;
}
#vehicleFormPanel .rich-editor {
  display: block;
  width: 100%;
  min-height: 280px;
  padding: 14px;
  box-sizing: border-box;
  border: 0;
  outline: none;
  background: #fff;
  color: #253247;
  line-height: 1.6;
  overflow-wrap: anywhere;
  cursor: text;
}
#vehicleFormPanel .rich-editor:empty::before {
  content: attr(data-placeholder);
  color: #9299a4;
}

#vehicleFormPanel input[type="checkbox"] {
  width: auto;
  margin-right: 6px;
}

@media (max-width: 600px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  .spec-editor [data-spec-row] {
    grid-template-columns: 1fr !important;
    gap: 5px !important;
  }
  .spec-editor > div:first-child {
    display: none !important;
  }
}
</style>
</head>
<body>
<header style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">TRUCK FINDER　 /　 ADMIN <a href="/admin/content" style="color:#fff;font-size:14px;text-decoration:underline;">Manage NEWS & VIDEO</a></header>
<main>
<h1>Dashboard</h1>
<div class="stats">
<div class="stat">All Vehicles<strong id="total">—</strong></div>
<div class="stat">Available<strong id="available">—</strong></div>
<div class="stat">Drafts<strong id="draft">—</strong></div>
<div class="stat">Reserved / Sold<strong id="other">—</strong></div>
</div>
<div class="panel">

<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:15px;">

  <h2 style="margin:0;">Vehicle Inventory</h2>

  <button
    type="button"
    onclick="openNewVehicleForm()"
    style="background:#1677d2;color:white;padding:10px 18px;border:0;border-radius:6px;cursor:pointer;"
  >
    + Add New Vehicle
  </button>

</div>

<div style="display:flex;flex-wrap:wrap;gap:10px;margin:15px 0;">

  <input
    id="search"
    type="text"
    placeholder="Search code, vehicle, brand or model"
    style="flex:1;min-width:220px;"
  >

  <select id="categoryFilter" style="min-width:180px;">
    <option value="">All Categories</option>
    <option value="Truck Cranes">Truck Cranes</option>
    <option value="Aerial Work Platforms">Aerial Work Platforms</option>
    <option value="Sanitation Trucks">Sanitation Trucks</option>
    <option value="Tank Trucks">Tank Trucks</option>
  </select>

  <select id="statusFilter" style="min-width:150px;">
    <option value="">All Statuses</option>
    <option value="draft">Draft</option>
    <option value="available">Available</option>
    <option value="reserved">Reserved</option>
    <option value="sold">Sold</option>
  </select>

  <select id="priceSort" style="min-width:170px;">
    <option value="">Default Order</option>
    <option value="price_asc">Price: Low to High</option>
    <option value="price_desc">Price: High to Low</option>
  </select>

  <button type="button" onclick="loadVehicles()">Search</button>
  <button type="button" onclick="resetFilters()">Reset</button>
  <button type="button" onclick="loadVehicles()">Refresh</button>

</div>
<!-- Add New Vehicle Form -->
<div id="vehicleFormPanel" class="panel" style="display:none;margin-bottom:20px;">

  <h2 id="vehicleFormTitle">Add New Vehicle</h2>

  <form id="vehicleForm" onsubmit="saveVehicle(event)">

    <h3>Basic Information</h3>

    <div class="form-grid">

      <div>
        <label>Vehicle Code *</label>
        <input name="vehicle_code" required>
      </div>

      <div>
        <label>Vehicle Title *</label>
        <input name="title" required>
      </div>

      <div>
        <label>Category *</label>
        <select name="category" required onchange="toggleCategoryFields()">
          <option value="">Select Category</option>
          <option value="Truck Cranes">Truck Cranes</option>
          <option value="Aerial Work Platforms">Aerial Work Platforms</option>
          <option value="Sanitation Trucks">Sanitation Trucks</option>
          <option value="Tank Trucks">Tank Trucks</option>
        </select>
      </div>

      <div id="sanitationSubtypeField" style="display:none;">
        <label>Sanitation Truck Type *</label>
        <select id="sanitationSubtype" name="sub_category">
          <option value="">Select Type</option>
          <option value="Garbage Trucks">Garbage Trucks</option>
          <option value="Street Sweeper Trucks">Street Sweeper Trucks</option>
          <option value="Sewage Suction Trucks">Sewage Suction Trucks</option>
          <option value="Water Trucks">Water Trucks</option>
        </select>
      </div>
      <div id="generalSubtypeField" style="display:none;">
        <label>Sub Category</label>
        <input id="generalSubtype" placeholder="Enter vehicle subcategory">
      </div>

      <div>
        <label>Brand</label>
        <input name="brand">
      </div>

      <div>
        <label>Model</label>
        <input name="model">
      </div>

      <div>
        <label>Year</label>
        <input name="year" type="number">
      </div>

      <div>
        <label id="mileageFieldLabel">Mileage</label>
        <input name="mileage" type="number" step="any" placeholder="Enter mileage in km">
      </div>

      <div>
        <label>Price</label>
        <input name="price" type="text" placeholder="e.g. USD 20,000–25,000">
      </div>

      <div>
        <label>Drive Type</label>
        <input name="drive_type" placeholder="e.g. 4x2, 6x4, 8x4">
      </div>

    </div>

    <h3>Vehicle Overview</h3>
    <div class="form-grid">
      <div><label>Engine (Overview)</label><input name="engine" placeholder="e.g. Weichai WP10"></div>
      <div><label>Horsepower</label><input name="horsepower" type="number" placeholder="e.g. 336"></div>
    </div>
    <div id="craneSpecificationsField" style="display:none;">
      <h3>Crane Overview</h3>
      <div class="form-grid">
        <div><label>Crane Brand</label><input name="crane_brand"></div>
        <div><label>Crane Capacity</label><input name="crane_capacity"></div>
        <div><label>Boom Type</label><input name="boom_type"></div>
      </div>
    </div>
    <div id="aerialBoomLengthField" style="display:none;">
      <h3>Aerial Work Platform Overview</h3>
      <div class="form-grid">
        <div><label>Boom Length</label><input name="boom_length" placeholder="e.g. 25 m"></div>
      </div>
    </div>
    <div id="sanitationCapacityField" style="display:none;">
      <h3>Sanitation Truck Overview</h3>
      <div class="form-grid">
        <div><label>Capacity</label><input name="capacity" placeholder="e.g. 8 CBM, 10 tons"></div>
      </div>
    </div>

    <h3>Vehicle Specification</h3>
    <div id="vehicleSpecificationEditor" class="spec-editor"></div>

    <h3>Engine Specification</h3>
    <div id="engineSpecificationEditor" class="spec-editor"></div>

    <h3>Gearbox Specification</h3>
    <div id="gearboxSpecificationEditor" class="spec-editor"></div>

    <h3>Upper Specification</h3>
    <div id="craneSpecificationEditor" class="spec-editor"></div>

    <h3>Container Dimensions</h3>
    <div id="containerDimensionsEditor" class="spec-editor"></div>

<div class="wide">
  <label>Description</label><textarea name="description" id="vehicleDescriptionValue" hidden></textarea>
  <div class="rich-editor-wrap"><div class="rich-editor-toolbar">
    <button type="button" onmousedown="event.preventDefault()" onclick="formatRichText('vehicleDescriptionEditor','bold')"><b>B</b></button>
    <button type="button" onmousedown="event.preventDefault()" onclick="formatRichText('vehicleDescriptionEditor','italic')"><i>I</i></button>
    <button type="button" onmousedown="event.preventDefault()" onclick="formatRichText('vehicleDescriptionEditor','insertUnorderedList')">• List</button>
    <button type="button" onclick="document.getElementById('vehicleDescriptionImage').click()">Insert Image</button>
    <button type="button" onmousedown="event.preventDefault()" onclick="removeSelectedRichImage('vehicleDescriptionEditor')">Remove Image</button>
    <input id="vehicleDescriptionImage" type="file" accept="image/jpeg,image/png,image/webp,image/avif" hidden onchange="uploadRichImage(this,'vehicleDescriptionEditor')">
  </div><div id="vehicleDescriptionEditor" class="rich-editor" contenteditable="true" data-placeholder="Write vehicle description and insert images..." onclick="selectRichImage(event,'vehicleDescriptionEditor')" onkeydown="handleRichImageDelete(event,'vehicleDescriptionEditor')"></div></div>
</div>

<h3>SEO Settings</h3>
<p style="font-size:13px;color:#777;margin-top:0;">These settings apply to this vehicle only. Leave SEO Title or Meta Description blank to use automatic defaults.</p>
<div class="form-grid">
  <div>
    <label>SEO Title (Meta Title)</label>
    <input name="seo_title" maxlength="70" placeholder="e.g. Used Dongfeng K5 8 Ton Truck Crane for Sale">
  </div>
  <div>
    <label>Focus Keyword</label>
    <input name="focus_keyword" maxlength="120" placeholder="e.g. Used Dongfeng Truck Crane">
  </div>
  <div>
    <label>Related Keywords (comma-separated)</label>
    <input name="related_keywords" maxlength="500" placeholder="used truck crane, 8 ton crane truck, XCMG crane">
  </div>
</div>
<div>
  <label>Meta Description</label>
  <textarea name="meta_description" rows="6" maxlength="160" placeholder="Write a clear summary of this specific vehicle, ideally around 150–160 characters."></textarea>
</div>
<div>
  <label>Main Image ALT Text</label>
  <input name="image_alt" maxlength="180" placeholder="Describe the main vehicle image accurately">
</div>

<div id="vehicleVideoField" style="display:block;margin-top:14px;">
  <label>Vehicle Video URL (optional)</label>
  <input name="video_url" type="url" placeholder="https://...">
  <label style="display:block;margin-top:10px;">Or Upload a Video to R2</label>
  <input type="file" id="vehicleVideoInput" accept="video/mp4,video/webm,video/quicktime">
  <p style="font-size:13px;color:#777;">MP4, WebM or MOV. Maximum 100 MB. An uploaded video replaces the URL above.</p>
</div>
<div id="vehicleVideoPreview" style="margin-top:12px;"></div>

<h3>Vehicle Images</h3>

<div style="margin-bottom:15px;">
  <label>Select Vehicle Images</label>
  <input
    type="file"
    id="vehicleImageInput"
    accept="image/jpeg,image/png,image/webp,image/avif"
    multiple
  >
  <p style="font-size:13px;color:#777;">
    Upload up to 20 images. JPEG, PNG, WebP and AVIF. Maximum 12 MB per image.
  </p>
</div>

<div
  id="vehicleImagePreview"
  style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:12px;margin:15px 0;"
>
  <p style="color:#888;">No images loaded.</p>
</div>

<h3>Publishing Settings</h3>

    <div class="form-grid">

      <div>
        <label>Status</label>
        <select name="status">
          <option value="draft">Draft</option>
          <option value="available">Available</option>
          <option value="reserved">Reserved</option>
          <option value="sold">Sold</option>
        </select>
      </div>

      <div>
        <label>
          <input type="checkbox" name="is_published">
          Publish this vehicle
        </label>
      </div>

    </div>

    <h3>Homepage Recommendation</h3>
    <div class="form-grid">
      <div>
        <label>
          <input type="checkbox" name="is_featured">
          Recommend this vehicle in HOT PRODUCTS
        </label>
        <p style="font-size:13px;color:#777;margin:6px 0 0;">Only published vehicles with Available status can be recommended. Maximum 16 vehicles on the homepage.</p>
      </div>
      <div>
        <label>Recommendation Order</label>
        <input name="featured_order" type="number" min="1" max="999" step="1" value="1">
        <p style="font-size:13px;color:#777;margin:6px 0 0;">Smaller numbers appear first. Vehicles with the same order are displayed in the order returned by the database.</p>
      </div>
    </div>

    <div style="display:flex;gap:10px;margin-top:20px;">
      <button type="submit" id="saveVehicleButton">Save Vehicle</button>
      <button type="button" onclick="hideVehicleForm()">Cancel</button>
    </div>

  </form>

</div>
<!-- End Add New Vehicle Form -->
<table>
<thead>
<tr>
<th>Vehicle Code</th>
<th>Vehicle</th>
<th>Category</th>
<th>Action</th>
</tr>
</thead>
<tbody id="vehicles"></tbody>
</table>

<div id="message">Loading vehicles...</div>

<div id="pagination" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:20px;">
  <span id="pageInfo">Page 1</span>
  <div style="display:flex;gap:8px;">
    <button id="prevPage" onclick="changePage(-1)" disabled>Previous</button>
    <button id="nextPage" onclick="changePage(1)" disabled>Next</button>
  </div>
</div>

</div>
</main>
<script>

function toggleCategoryFields() {
  const form = document.getElementById("vehicleForm");
  if (!form) return;
  const category = form.elements.category.value;
  const isSanitation = category === "Sanitation Trucks";
  const isTruckCrane = category === "Truck Cranes";
  const sanitationField = document.getElementById("sanitationSubtypeField");
  const generalField = document.getElementById("generalSubtypeField");
  const sanitationSubtype = document.getElementById("sanitationSubtype");
  const generalSubtype = document.getElementById("generalSubtype");
  const videoField = document.getElementById("vehicleVideoField");
  const craneField = document.getElementById("craneSpecificationsField");
  const aerialBoomLengthField = document.getElementById("aerialBoomLengthField");
  const sanitationCapacityField = document.getElementById("sanitationCapacityField");
  const specificationsField = form.elements.specifications;
  const mileageFieldLabel = document.getElementById("mileageFieldLabel");
  const mileageField = form.elements.mileage;
  const isTankTruck = category === "Tank Trucks";
  const truckCraneSectionLabels = {
    vehicleSpecificationEditor: "TRUCK SPEC",
    engineSpecificationEditor: "ENGINE SPEC",
    gearboxSpecificationEditor: "GEARBOX SPEC",
    craneSpecificationEditor: "CHASSIS SPEC",
    containerDimensionsEditor: "CONTAINER"
  };
  const defaultSectionLabels = {
    vehicleSpecificationEditor: "Vehicle Specification",
    engineSpecificationEditor: "Engine Specification",
    gearboxSpecificationEditor: "Gearbox Specification",
    craneSpecificationEditor: "Upper Specification",
    containerDimensionsEditor: "Container Dimensions"
  };
  Object.entries(defaultSectionLabels).forEach(([editorId, defaultLabel]) => {
    const editor = document.getElementById(editorId);
    const heading = editor && editor.previousElementSibling;
    if (heading && heading.tagName === "H3") {
      heading.textContent = isTruckCrane ? truckCraneSectionLabels[editorId] : defaultLabel;
    }
  });
  if (mileageFieldLabel) mileageFieldLabel.textContent = isTankTruck ? "Tanker Volume (CBM)" : "Mileage";
  if (mileageField) mileageField.placeholder = isTankTruck ? "Enter tank volume, e.g. 28.5" : "Enter mileage in km";
  const subtypeValue = isSanitation
    ? (sanitationSubtype ? sanitationSubtype.value : "")
    : (generalSubtype ? generalSubtype.value : "");
  const specificationPrompts = {
    "Truck Cranes": "Crane tonnage, boom sections and length, maximum lifting moment, working radius, outrigger span, lifting configuration.",
    "Aerial Work Platforms": "Maximum working height, platform height, rated load, platform type, working radius, chassis and stabilizer configuration.",
    "Sanitation Trucks": {
      "Garbage Trucks": "Body volume, loading method, compaction ratio, rated payload, waste bin capacity and discharge method.",
      "Street Sweeper Trucks": "Sweeping width, cleaning efficiency, dustbin volume, water tank volume, suction system and operating speed.",
      "Sewage Suction Trucks": "Tank capacity, suction depth, vacuum pressure, pump type, discharge method and pipe configuration.",
      "Water Trucks": "Water tank capacity, spray width, front/rear/side spraying, water pump, monitor and water cannon range."
    },
    "Tank Trucks": "Tank capacity, tank material, number of compartments, transported medium, pump type, working pressure and loading/discharge system."
  };
  if (specificationsField) {
    const prompt = isSanitation
      ? (specificationPrompts["Sanitation Trucks"][subtypeValue] || "Select the sanitation truck type, then enter its professional specifications.")
      : (specificationPrompts[category] || "Enter the vehicle's professional specifications.");
    specificationsField.placeholder = prompt;
  }
  if (sanitationField) sanitationField.style.display = isSanitation ? "block" : "none";
  if (generalField) generalField.style.display = category && !isSanitation ? "block" : "none";
  if (videoField) videoField.style.display = "block";
  if (craneField) craneField.style.display = isTruckCrane ? "block" : "none";
  if (aerialBoomLengthField) aerialBoomLengthField.style.display = category === "Aerial Work Platforms" ? "block" : "none";
  if (sanitationCapacityField) sanitationCapacityField.style.display = isSanitation ? "block" : "none";
  if (sanitationSubtype) {
    sanitationSubtype.disabled = !isSanitation;
    sanitationSubtype.required = isSanitation;
  }
  if (generalSubtype) {
    generalSubtype.disabled = !category || isSanitation;
    generalSubtype.required = false;
  }
}

const PAGE_SIZE = 20;
let currentPage = 1;
let lastFilters = null;
let editingVehicleId = null;

async function getList(params = "", page = 1) {
  const r = await fetch(
    "/api/vehicles?limit=" + PAGE_SIZE + "&page=" + page + params,
    { credentials: "same-origin" }
  );

  if (!r.ok) throw new Error("Unable to load vehicles");
  return await r.json();
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[ch]);
}
let selectedRichImage = null;
function selectRichImage(event, editorId) {
  const editor = document.getElementById(editorId);
  if (selectedRichImage && selectedRichImage.parentNode) selectedRichImage.style.outline = "";
  selectedRichImage = event.target && event.target.tagName === "IMG" && editor.contains(event.target) ? event.target : null;
  if (selectedRichImage) selectedRichImage.style.outline = "2px solid #2563eb";
}
function removeSelectedRichImage(editorId) {
  const editor = document.getElementById(editorId);
  if (!editor || !selectedRichImage || !editor.contains(selectedRichImage)) {
    alert("Please click the image you want to remove first.");
    return;
  }
  selectedRichImage.remove();
  selectedRichImage = null;
  editor.focus();
}
function handleRichImageDelete(event, editorId) {
  if ((event.key === "Delete" || event.key === "Backspace") && selectedRichImage) {
    const editor = document.getElementById(editorId);
    if (editor && editor.contains(selectedRichImage)) {
      event.preventDefault();
      selectedRichImage.remove();
      selectedRichImage = null;
    }
  }
}
function insertRichTable(editorId) {
  const editor = document.getElementById(editorId);
  if (!editor) return;

  const table = document.createElement("table");
  table.setAttribute("border", "1");
  table.style.cssText = "width:100%;max-width:100%;border-collapse:collapse;table-layout:fixed;margin:12px 0;";
  const cellStyle = "border:1px solid #9aa7b8;padding:8px;min-width:0;text-align:left;overflow-wrap:anywhere;";
  const headerStyle = cellStyle + "background:#eef2f7;font-weight:600;color:#31577f;";
  const tbody = document.createElement("tbody");

  const headerRow = document.createElement("tr");
  ["Header 1","Header 2","Header 3"].forEach(label => {
    const cell = document.createElement("th");
    cell.textContent = label;
    cell.style.cssText = headerStyle;
    headerRow.appendChild(cell);
  });
  tbody.appendChild(headerRow);

  for (let rowIndex = 0; rowIndex < 2; rowIndex++) {
    const row = document.createElement("tr");
    for (let colIndex = 0; colIndex < 3; colIndex++) {
      const cell = document.createElement("td");
      cell.innerHTML = "<br>";
      cell.style.cssText = cellStyle;
      row.appendChild(cell);
    }
    tbody.appendChild(row);
  }
  table.appendChild(tbody);

  const spacer = document.createElement("p");
  spacer.innerHTML = "<br>";
  const selection = window.getSelection();
  let inserted = false;

  if (selection && selection.rangeCount) {
    const range = selection.getRangeAt(0);
    if (editor.contains(range.commonAncestorContainer)) {
      range.deleteContents();
      range.insertNode(table);
      table.after(spacer);
      const nextRange = document.createRange();
      nextRange.setStart(spacer, 0);
      nextRange.collapse(true);
      selection.removeAllRanges();
      selection.addRange(nextRange);
      inserted = true;
    }
  }

  if (!inserted) {
    editor.appendChild(table);
    editor.appendChild(spacer);
  }

  editor.focus();
  if (typeof syncRichEditor === "function") {
    syncRichEditor(editorId, "vehicleDescriptionValue");
  }
}
function formatRichText(editorId, command) {
  const editor=document.getElementById(editorId);if(!editor)return;editor.focus();document.execCommand(command,false,null);
}
async function uploadRichImage(input, editorId) {
  const file=input.files&&input.files[0];if(!file)return;const editor=document.getElementById(editorId);
  const button=input.parentElement.querySelector("button:last-of-type");
  if(file.size>12*1024*1024){alert("Image must be 12 MB or smaller.");input.value="";return;}
  try{if(button){button.disabled=true;button.textContent="Uploading...";}const fd=new FormData();fd.append("file",file);
    const response=await fetch("/api/admin/description-images",{method:"POST",credentials:"same-origin",body:fd});
    const result=await response.json();if(!response.ok)throw new Error(result.error||"Image upload failed");
    editor.focus();document.execCommand("insertImage",false,result.url);input.value="";
  }catch(error){alert("Image upload failed: "+error.message);}
  finally{if(button){button.disabled=false;button.textContent="Insert Image";}}
}
function setRichEditor(editorId,value){const editor=document.getElementById(editorId);if(editor)editor.innerHTML=String(value||"");}
function syncRichEditor(editorId,fieldId){const editor=document.getElementById(editorId),field=document.getElementById(fieldId);if(editor&&field)field.value=editor.innerHTML;}

const SPEC_EDITOR_DEFAULTS = {
  vehicleSpecificationEditor: ["Overall Length","Overall Width","Overall Height","Wheelbase","Front Track","Rear Track","GVW","Payload Capacity"],
  engineSpecificationEditor: ["Engine Brand","Engine Model","Horsepower","Displacement","Emission Standard","Fuel Type","Maximum Torque","Engine Cylinders"],
  gearboxSpecificationEditor: ["Gearbox Brand","Gearbox Model","Forward Gears","Reverse Gears","Transmission Type","Clutch Type"],
  craneSpecificationEditor: ["Crane Brand","Lifting Capacity","Boom Type","Boom Sections","Maximum Boom Length","Maximum Lifting Height","Working Radius","Outriggers","Control Type","Rotation Angle"],
  containerDimensionsEditor: ["Length","Width","Height"]
};

function addSpecEditorRow(root, item = {}) {
  const row = document.createElement("div");
  row.dataset.specRow = "1";
  row.style.cssText = "display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) auto;gap:8px;align-items:center;margin:8px 0;";
  const name = document.createElement("input");
  name.type = "text";
  name.className = "spec-parameter";
  name.placeholder = "Parameter";
  name.value = String(item.name || "");
  name.setAttribute("aria-label","Parameter name");
  const value = document.createElement("input");
  value.type = "text";
  value.className = "spec-value";
  value.placeholder = "Value";
  value.value = String(item.value || "");
  value.setAttribute("aria-label","Parameter value");
  const remove = document.createElement("button");
  remove.type = "button";
  remove.textContent = "Remove";
  remove.style.cssText = "padding:9px 12px;background:#a82424;white-space:nowrap;";
  remove.addEventListener("click", () => row.remove());
  row.append(name,value,remove);
  root.appendChild(row);
}

function renderSpecEditor(editorId, rows) {
  const root = document.getElementById(editorId);
  if (!root) return;
  root.replaceChildren();
  const heading = document.createElement("div");
  heading.style.cssText = "display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) auto;gap:8px;margin:0 0 5px;color:#526581;font-size:13px;font-weight:600;";
  heading.innerHTML = "<span>Parameter</span><span>Value</span><span></span>";
  root.appendChild(heading);
  (Array.isArray(rows) && rows.length ? rows : [{name:"",value:""}]).forEach(item => addSpecEditorRow(root,item));
  const add = document.createElement("button");
  add.type = "button";
  add.textContent = "+ Add Parameter";
  add.style.cssText = "margin-top:6px;background:#1677d2;";
  add.addEventListener("click", () => addSpecEditorRow(root));
  root.appendChild(add);
}

function readSpecRows(value, editorId) {
  const raw = String(value || "").trim();
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map(item => ({
          name: String(item?.name || ""),
          value: String(item?.value || "")
        }));
      }
    } catch (_) {
      // Preserve legacy free-text specifications as a single editable row.
    }
    return [{name:"Additional Specifications",value:raw}];
  }
  return (SPEC_EDITOR_DEFAULTS[editorId] || []).map(name => ({name,value:""}));
}

function getSpecRows(editorId) {
  const root = document.getElementById(editorId);
  if (!root) return [];
  return Array.from(root.querySelectorAll("[data-spec-row]"))
    .map(row => ({
      name: row.querySelector(".spec-parameter")?.value.trim() || "",
      value: row.querySelector(".spec-value")?.value.trim() || ""
    }))
    .filter(item => item.name && item.value);
}

function resetSpecEditors() {
  Object.entries(SPEC_EDITOR_DEFAULTS).forEach(([editorId,names]) =>
    renderSpecEditor(editorId,names.map(name => ({name,value:""})))
  );
}

function loadSpecEditors(vehicle) {
  const mapping = {
    vehicleSpecificationEditor: "specifications",
    engineSpecificationEditor: "engine_specification",
    gearboxSpecificationEditor: "gearbox_specification",
    craneSpecificationEditor: "crane_specification",
    containerDimensionsEditor: "container_dimensions"
  };
  Object.entries(mapping).forEach(([editorId,field]) =>
    renderSpecEditor(editorId,readSpecRows(vehicle[field],editorId))
  );
}


function showVehicleForm() {
  const panel = document.getElementById("vehicleFormPanel");

  // Check whether the form was hidden before showing it
  const wasHidden =
    window.getComputedStyle(panel).display === "none";

  panel.style.display = "block";

  // Only scroll when opening the form for the first time
  if (wasHidden) {
    panel.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}
  function openNewVehicleForm() {
  const form = document.getElementById("vehicleForm");

  form.reset();
  resetSpecEditors();

  // Always start a new vehicle with blank SEO fields.
  // Do not carry SEO values over from the vehicle edited immediately before this one.
  ["seo_title", "meta_description", "focus_keyword", "related_keywords", "image_alt"].forEach(name => {
    const field = form.elements.namedItem(name);
    if (field) {
      field.value = "";
      field.defaultValue = "";
    }
  });

  const videoUrlField = form.elements.namedItem("video_url");
  if (videoUrlField) videoUrlField.value = "";
  setRichEditor("vehicleDescriptionEditor","");
  clearVehicleMediaState();
  toggleCategoryFields();

  editingVehicleId = null;

  document.getElementById("vehicleFormTitle").textContent =
    "Add New Vehicle";

  document.getElementById("saveVehicleButton").textContent =
    "Save Vehicle";

  showVehicleForm();
}

function hideVehicleForm() {
  document.getElementById("vehicleFormPanel").style.display = "none";
}
async function editVehicle(id) {
  try {
    const response = await fetch("/api/vehicles/" + id, {
      method: "GET",
      credentials: "same-origin"
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Unable to load vehicle");
    }

    const vehicle = result.vehicle;
    const images = result.images || [];
    const form = document.getElementById("vehicleForm");

    if (!vehicle) {
      throw new Error("Vehicle data not found");
    }

    // Fill vehicle information
    Object.entries(vehicle).forEach(([key, value]) => {
      const field = form.elements.namedItem(key);

      if (!field) return;

      if (field.type === "checkbox") {
        field.checked = Boolean(value);
      } else {
        field.value = value ?? "";
      }
    });

    setRichEditor("vehicleDescriptionEditor", vehicle.description || "");
    loadSpecEditors(vehicle);
    const driveTypeField = form.elements.namedItem("drive_type");
    if (driveTypeField) driveTypeField.value = vehicle.location || "";
    const generalSubtype = document.getElementById("generalSubtype");
    if (generalSubtype) generalSubtype.value = vehicle.sub_category || "";
    toggleCategoryFields();
    editingVehicleId = Number(vehicle.id);

    document.getElementById("vehicleFormTitle").textContent =
      "Edit Vehicle";

    document.getElementById("saveVehicleButton").textContent =
      "Save Changes";

    showVehicleForm();

    // Render current vehicle video and provide a confirmation-protected delete action.
    const videoPreview = document.getElementById("vehicleVideoPreview");
    if (videoPreview) {
      videoPreview.replaceChildren();
      const videoUrl = String(vehicle.video_url || "").trim();
      if (videoUrl) {
        const heading = document.createElement("div");
        heading.textContent = "Current Vehicle Video";
        heading.style.cssText = "font-weight:600;margin-bottom:8px;";
        videoPreview.appendChild(heading);

        const player = document.createElement("video");
        player.controls = true;
        player.preload = "metadata";
        player.src = videoUrl;
        player.style.cssText = "display:block;width:100%;max-width:480px;max-height:270px;background:#111;border-radius:6px;";
        videoPreview.appendChild(player);

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete Video";
        deleteButton.style.cssText = "margin-top:10px;padding:7px 12px;background:#dc3545;color:white;border:0;border-radius:5px;cursor:pointer;";
        deleteButton.addEventListener("click", async () => {
          if (!confirm("Delete this vehicle video? This cannot be undone.")) return;
          deleteButton.disabled = true;
          deleteButton.textContent = "Deleting...";
          try {
            const r = await fetch("/api/vehicles/" + editingVehicleId + "/video", {
              method: "DELETE",
              credentials: "same-origin"
            });
            const data = await r.json();
            if (!r.ok) throw new Error(data.error || "Unable to delete video");
            const field = form.elements.namedItem("video_url");
            if (field) field.value = "";
            player.pause();
            videoPreview.replaceChildren();
            const empty = document.createElement("p");
            empty.textContent = "No video uploaded.";
            empty.style.color = "#888";
            videoPreview.appendChild(empty);
            alert("Vehicle video deleted successfully.");
          } catch (error) {
            alert("Video deletion failed: " + error.message);
            deleteButton.disabled = false;
            deleteButton.textContent = "Delete Video";
          }
        });
        videoPreview.appendChild(deleteButton);
      } else {
        const empty = document.createElement("p");
        empty.textContent = "No video uploaded.";
        empty.style.color = "#888";
        videoPreview.appendChild(empty);
      }
    }

    // Display existing vehicle images
    const preview = document.getElementById("vehicleImagePreview");

    if (preview) {
      preview.replaceChildren();

      if (images.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "No images uploaded yet.";
        emptyMessage.style.color = "#888";
        preview.appendChild(emptyMessage);

      } else {
        images.forEach((image, index) => {
          const item = document.createElement("div");

          item.style.cssText =
            "border:1px solid #ddd;border-radius:8px;padding:8px;";

          const img = document.createElement("img");

          img.src = image.image_url;
          img.alt = "Vehicle image";
          img.style.cssText =
            "width:100%;height:110px;object-fit:cover;border-radius:5px;";

          item.appendChild(img);

          // Display original image file name
          const fileName = document.createElement("div");

          fileName.textContent =
            image.file_name || "Existing image";

          fileName.style.cssText =
            "font-size:12px;color:#555;margin-top:6px;word-break:break-all;";

          item.appendChild(fileName);

          // Image sorting buttons
          const sortArea = document.createElement("div");

          sortArea.style.cssText =
            "display:flex;gap:6px;margin-top:8px;";

          // Move Up button
          const upButton = document.createElement("button");

          upButton.type = "button";
          upButton.textContent = "↑ Move Up";
          upButton.disabled = index === 0;

          upButton.style.cssText =
            "padding:6px 10px;background:#0d6efd;color:white;border:none;border-radius:5px;cursor:pointer;";

          if (upButton.disabled) {
            upButton.style.opacity = "0.4";
            upButton.style.cursor = "not-allowed";
          }

          upButton.addEventListener("click", async () => {
            const newImages = [...images];

            [newImages[index - 1], newImages[index]] =
              [newImages[index], newImages[index - 1]];

            upButton.disabled = true;
            upButton.textContent = "Saving...";

            try {
              const response = await fetch(
                "/api/vehicles/" + id + "/images",
                {
                  method: "PATCH",
                  credentials: "same-origin",
                  headers: {
                    "Content-Type": "application/json"
                  },
                  body: JSON.stringify({
                    image_ids: newImages.map(image => image.id)
                  })
                }
              );

              const result = await response.json();

              if (!response.ok) {
                throw new Error(result.error || "Unable to reorder images");
              }

              await editVehicle(id);

            } catch (error) {
              alert("Image sorting failed: " + error.message);
              upButton.disabled = false;
              upButton.textContent = "↑ Move Up";
            }
          });

          sortArea.appendChild(upButton);

          // Move Down button
          const downButton = document.createElement("button");

          downButton.type = "button";
          downButton.textContent = "↓ Move Down";
          downButton.disabled = index === images.length - 1;

          downButton.style.cssText =
            "padding:6px 10px;background:#0d6efd;color:white;border:none;border-radius:5px;cursor:pointer;";

          if (downButton.disabled) {
            downButton.style.opacity = "0.4";
            downButton.style.cursor = "not-allowed";
          }

          downButton.addEventListener("click", async () => {
            const newImages = [...images];

            [newImages[index], newImages[index + 1]] =
              [newImages[index + 1], newImages[index]];

            downButton.disabled = true;
            downButton.textContent = "Saving...";

            try {
              const response = await fetch(
                "/api/vehicles/" + id + "/images",
                {
                  method: "PATCH",
                  credentials: "same-origin",
                  headers: {
                    "Content-Type": "application/json"
                  },
                  body: JSON.stringify({
                    image_ids: newImages.map(image => image.id)
                  })
                }
              );

              const result = await response.json();

              if (!response.ok) {
                throw new Error(result.error || "Unable to reorder images");
              }

              await editVehicle(id);

            } catch (error) {
              alert("Image sorting failed: " + error.message);
              downButton.disabled = false;
              downButton.textContent = "↓ Move Down";
            }
          });

          sortArea.appendChild(downButton);
          item.appendChild(sortArea);

          // Display main image label
          if (Number(image.is_main) === 1) {
            const label = document.createElement("div");

            label.textContent = "Main Image";
            label.style.cssText =
              "font-size:12px;color:#16803c;margin-top:6px;font-weight:bold;";

            item.appendChild(label);

          } else {
            // Set as Main Image button
            const mainButton = document.createElement("button");

            mainButton.type = "button";
            mainButton.textContent = "Set as Main";
            mainButton.style.cssText =
              "margin-top:8px;margin-right:8px;padding:6px 12px;background:#198754;color:white;border:none;border-radius:5px;cursor:pointer;";

            mainButton.addEventListener("click", async () => {
              const confirmed = confirm(
                "Set this image as the main image?"
              );

              if (!confirmed) return;

              mainButton.disabled = true;
              mainButton.textContent = "Updating...";

              try {
                const response = await fetch(
                  "/api/vehicles/" + id + "/images/" + image.id,
                  {
                    method: "PATCH",
                    credentials: "same-origin"
                  }
                );

                const result = await response.json();

                if (!response.ok) {
                  throw new Error(result.error || "Unable to set main image");
                }

                await editVehicle(id);

                alert("Main image updated successfully!");

              } catch (error) {
                alert("Failed to update main image: " + error.message);

                mainButton.disabled = false;
                mainButton.textContent = "Set as Main";
              }
            });

            item.appendChild(mainButton);
          }

          // Delete image button
          const deleteButton = document.createElement("button");

          deleteButton.type = "button";
          deleteButton.textContent = "Delete";
          deleteButton.style.cssText =
            "margin-top:8px;padding:6px 12px;background:#dc3545;color:white;border:none;border-radius:5px;cursor:pointer;";

          deleteButton.addEventListener("click", async () => {
            const confirmed = confirm(
              "Are you sure you want to delete this image?"
            );

            if (!confirmed) return;

            deleteButton.disabled = true;
            deleteButton.textContent = "Deleting...";

            try {
              const response = await fetch(
                "/api/vehicles/" + id + "/images/" + image.id,
                {
                  method: "DELETE",
                  credentials: "same-origin"
                }
              );

              const result = await response.json();

              if (!response.ok) {
                throw new Error(result.error || "Unable to delete image");
              }

              await editVehicle(id);

              alert("Image deleted successfully!");

            } catch (error) {
              alert("Image deletion failed: " + error.message);

              deleteButton.disabled = false;
              deleteButton.textContent = "Delete";
            }
          });

          item.appendChild(deleteButton);
          preview.appendChild(item);
        });
      }
    }

  } catch (error) {
    alert("Unable to edit vehicle: " + error.message);
  }
}



async function deleteVehicle(id) {
  const confirmed = confirm(
    "Are you sure you want to delete this vehicle? This action cannot be undone."
  );

  if (!confirmed) {
    return;
  }

  try {
    const response = await fetch("/api/vehicles/" + id, {
      method: "DELETE",
      credentials: "same-origin"
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Unable to delete vehicle");
    }

    alert("Vehicle deleted successfully!");

    await loadVehicles();

  } catch (error) {
    alert("Delete failed: " + error.message);
  }
}
 
// Temporary object URLs used by newly selected image previews.
let selectedPreviewUrls = [];

// Clear all media state when switching from editing a vehicle to creating
// a new one, and after a successful save. This only clears the form UI;
// it does not delete any stored R2 objects or database records.
function clearVehicleMediaState() {
  selectedPreviewUrls.forEach(url => URL.revokeObjectURL(url));
  selectedPreviewUrls = [];

  const imageInput = document.getElementById("vehicleImageInput");
  if (imageInput) imageInput.value = "";

  const videoInput = document.getElementById("vehicleVideoInput");
  if (videoInput) videoInput.value = "";

  const imagePreview = document.getElementById("vehicleImagePreview");
  if (imagePreview) {
    imagePreview.replaceChildren();
    const empty = document.createElement("p");
    empty.textContent = "No images loaded.";
    empty.style.color = "#888";
    imagePreview.appendChild(empty);
  }

  const videoPreview = document.getElementById("vehicleVideoPreview");
  if (videoPreview) {
    const player = videoPreview.querySelector("video");
    if (player) {
      player.pause();
      player.removeAttribute("src");
      player.load();
    }
    videoPreview.replaceChildren();
    const empty = document.createElement("p");
    empty.textContent = "No video uploaded.";
    empty.style.color = "#888";
    videoPreview.appendChild(empty);
  }
}

function previewSelectedImages() {
  const input = document.getElementById("vehicleImageInput");
  const preview = document.getElementById("vehicleImagePreview");
  if (!input || !preview) return;

  // Revoke only the temporary URLs from the previous render.
  selectedPreviewUrls.forEach(url => URL.revokeObjectURL(url));
  selectedPreviewUrls = [];

  const files = Array.from(input.files || []);
  let selectedArea = document.getElementById("selectedImagePreview");
  const oldHeading = document.getElementById("selectedImageHeading");
  if (selectedArea) selectedArea.remove();
  if (oldHeading) oldHeading.remove();

  if (!files.length) return;

  const heading = document.createElement("p");
  heading.id = "selectedImageHeading";
  heading.textContent = "Selected images — set the main image and arrange the display order before saving:";
  heading.style.cssText = "font-size:13px;font-weight:600;margin:8px 0 12px;grid-column:1/-1;";
  preview.appendChild(heading);

  selectedArea = document.createElement("div");
  selectedArea.id = "selectedImagePreview";
  selectedArea.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:12px;margin:12px 0;";
  preview.appendChild(selectedArea);

  files.forEach((file, index) => {
    if (!file.type.startsWith("image/")) return;

    const url = URL.createObjectURL(file);
    selectedPreviewUrls.push(url);

    const item = document.createElement("div");
    item.style.cssText = "border:1px solid #cbd5e1;border-radius:8px;padding:8px;background:#fff;min-width:0;";

    const img = document.createElement("img");
    img.src = url;
    img.alt = "Selected vehicle image";
    img.style.cssText = "width:100%;height:110px;object-fit:cover;border-radius:5px;";
    item.appendChild(img);

    const name = document.createElement("div");
    name.textContent = file.name;
    name.style.cssText = "font-size:12px;color:#475569;margin-top:6px;word-break:break-all;";
    item.appendChild(name);

    if (index === 0) {
      const main = document.createElement("div");
      main.textContent = "Main Image";
      main.style.cssText = "font-size:12px;color:#16803c;font-weight:700;margin-top:8px;";
      item.appendChild(main);
    } else {
      const mainButton = document.createElement("button");
      mainButton.type = "button";
      mainButton.textContent = "Set as Main";
      mainButton.style.cssText = "margin-top:8px;padding:6px 9px;background:#198754;color:#fff;border:0;border-radius:5px;cursor:pointer;";
      mainButton.addEventListener("click", () => {
        const reordered = [files[index], ...files.filter((_, i) => i !== index)];
        const transfer = new DataTransfer();
        reordered.forEach(selectedFile => transfer.items.add(selectedFile));
        input.files = transfer.files;
        previewSelectedImages();
      });
      item.appendChild(mainButton);
    }

    const controls = document.createElement("div");
    controls.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;";

    const moveButton = (label, targetIndex, disabled) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.disabled = disabled;
      button.style.cssText = "padding:6px 9px;background:#0d6efd;color:#fff;border:0;border-radius:5px;cursor:pointer;";
      if (disabled) button.style.cssText += "opacity:.4;cursor:not-allowed;";
      button.addEventListener("click", () => {
        if (targetIndex < 0 || targetIndex >= files.length) return;
        const reordered = [...files];
        [reordered[index], reordered[targetIndex]] = [reordered[targetIndex], reordered[index]];
        const transfer = new DataTransfer();
        reordered.forEach(selectedFile => transfer.items.add(selectedFile));
        input.files = transfer.files;
        previewSelectedImages();
      });
      controls.appendChild(button);
    };

    moveButton("↑ Move Up", index - 1, index === 0);
    moveButton("↓ Move Down", index + 1, index === files.length - 1);

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.style.cssText = "padding:6px 9px;border:1px solid #d33;border-radius:5px;background:#fff;color:#c22;cursor:pointer;";
    removeButton.addEventListener("click", () => {
      const transfer = new DataTransfer();
      files.forEach((selectedFile, fileIndex) => {
        if (fileIndex !== index) transfer.items.add(selectedFile);
      });
      input.files = transfer.files;
      previewSelectedImages();
    });
    controls.appendChild(removeButton);

    item.appendChild(controls);
    selectedArea.appendChild(item);
  });
}
// Listen for newly selected images
const vehicleImageInput =
  document.getElementById("vehicleImageInput");

if (vehicleImageInput) {
  vehicleImageInput.addEventListener(
    "change",
    previewSelectedImages
  );
}

async function saveVehicle(event) {
  event.preventDefault();

  const form = document.getElementById("vehicleForm");
  const submitButton = document.getElementById("saveVehicleButton");
  const imageInput = document.getElementById("vehicleImageInput");
  const videoInput = document.getElementById("vehicleVideoInput");

  const isEditing = editingVehicleId !== null;

  submitButton.disabled = true;
  submitButton.textContent = "Saving...";

  try {
    syncRichEditor("vehicleDescriptionEditor","vehicleDescriptionValue");
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    data.specifications = JSON.stringify(getSpecRows("vehicleSpecificationEditor"));
    data.engine_specification = JSON.stringify(getSpecRows("engineSpecificationEditor"));
    data.gearbox_specification = JSON.stringify(getSpecRows("gearboxSpecificationEditor"));
    data.crane_specification = JSON.stringify(getSpecRows("craneSpecificationEditor"));
    data.container_dimensions = JSON.stringify(getSpecRows("containerDimensionsEditor"));
    data.location = String(data.drive_type || "").trim();
    delete data.drive_type;

    data.is_published = form.elements.is_published.checked;
    data.is_featured = form.elements.is_featured.checked;
    data.featured_order = Number(form.elements.featured_order.value || 1);
    const selectedCategory = form.elements.category.value;
    const generalSubtype = document.getElementById("generalSubtype");
    if (selectedCategory !== "Sanitation Trucks") {
      data.sub_category = generalSubtype ? generalSubtype.value.trim() : "";
    }
    toggleCategoryFields();

    const numberFields = [
      "year",
      "mileage",
      "horsepower"
    ];

    numberFields.forEach(field => {
      if (data[field] === "") {
        data[field] = null;
      } else {
        data[field] = Number(data[field]);
      }
    });

    const url = isEditing
      ? "/api/vehicles/" + editingVehicleId
      : "/api/vehicles";

    const response = await fetch(url, {
      method: isEditing ? "PATCH" : "POST",
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Unable to save vehicle");
    }

    // Get the vehicle ID
    const vehicleId = isEditing
      ? editingVehicleId
      : result.id;

    if (!vehicleId) {
      throw new Error("Vehicle ID was not returned by the server");
    }

    // If this is a new vehicle, remember its ID.
    // This prevents duplicate vehicle creation if image upload fails.
    if (!isEditing) {
      editingVehicleId = vehicleId;

      document.getElementById("vehicleFormTitle").textContent =
        "Edit Vehicle";
    }

    // Upload selected images
    const imageFiles = imageInput
      ? Array.from(imageInput.files)
      : [];

    if (imageFiles.length > 0) {
      const imageFormData = new FormData();

      imageFiles.forEach(file => {
        imageFormData.append("files", file);
      });

      const uploadResponse = await fetch(
        "/api/vehicles/" + vehicleId + "/images",
        {
          method: "POST",
          credentials: "same-origin",
          body: imageFormData
        }
      );

      const uploadResult = await uploadResponse.json();

      if (!uploadResponse.ok) {
        throw new Error(
          uploadResult.error || "Vehicle saved, but image upload failed"
        );
      }
    }

    // Upload an optional vehicle video to R2.
    const videoFile = videoInput && videoInput.files ? videoInput.files[0] : null;
    if (videoFile) {
      const videoFormData = new FormData();
      videoFormData.append("video", videoFile);
      const videoResponse = await fetch(
        "/api/vehicles/" + vehicleId + "/video",
        {
          method: "POST",
          credentials: "same-origin",
          body: videoFormData
        }
      );
      const videoResult = await videoResponse.json();
      if (!videoResponse.ok) {
        throw new Error(videoResult.error || "Vehicle saved, but video upload failed");
      }
    }

    // Reset form fields and all media previews after a successful save.
    form.reset();
    resetSpecEditors();
    setRichEditor("vehicleDescriptionEditor","");
    clearVehicleMediaState();
    toggleCategoryFields();

    editingVehicleId = null;

    document.getElementById("vehicleFormTitle").textContent =
      "Add New Vehicle";

    hideVehicleForm();

    alert("Vehicle and images saved successfully!");

    resetFilters();

  } catch (error) {
    alert("Save failed: " + error.message);

  } finally {
    submitButton.disabled = false;

    submitButton.textContent =
      editingVehicleId !== null
        ? "Save Changes"
        : "Save Vehicle";
  }
}

function getCurrentFilters() {
  return {
    search: document.getElementById("search").value.trim(),
    category: document.getElementById("categoryFilter").value,
    status: document.getElementById("statusFilter").value,
    sort: document.getElementById("priceSort").value
  };
}

async function changePage(delta) {
  currentPage = Math.max(1, currentPage + delta);
  await loadVehicles();
}

function resetFilters() {
  document.getElementById("search").value = "";
  document.getElementById("categoryFilter").value = "";
  document.getElementById("statusFilter").value = "";
  document.getElementById("priceSort").value = "";

  currentPage = 1;
  lastFilters = JSON.stringify(getCurrentFilters());

  loadVehicles();
}

async function loadVehicles() {
  const message = document.getElementById("message");
  message.textContent = "Loading...";

  try {
    const filters = getCurrentFilters();
    const filterKey = JSON.stringify(filters);

    if (filterKey !== lastFilters) {
      currentPage = 1;
      lastFilters = filterKey;
    }

    const lists = await Promise.all([
      getList("", 1),
      getList("&status=available", 1),
      getList("&status=draft", 1),
      getList("&status=reserved", 1),
      getList("&status=sold", 1)
    ]);

    document.getElementById("total").textContent = lists[0].total;
    document.getElementById("available").textContent = lists[1].total;
    document.getElementById("draft").textContent = lists[2].total;
    document.getElementById("other").textContent =
      Number(lists[3].total) + Number(lists[4].total);

    let params = "";

    if (filters.search) {
      params += "&search=" + encodeURIComponent(filters.search);
    }

    if (filters.category) {
      params += "&category=" + encodeURIComponent(filters.category);
    }

    if (filters.status) {
      params += "&status=" + encodeURIComponent(filters.status);
    }
    if (filters.sort) {
      params += "&sort=" + encodeURIComponent(filters.sort);
    }

    const data = await getList(params, currentPage);

    const total = Number(data.total) || 0;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

    if (currentPage > totalPages) {
      currentPage = totalPages;
      return await loadVehicles();
    }


document.getElementById("vehicles").innerHTML =
  (data.vehicles || []).map(v =>
    "<tr><td class='vehicle-code-cell' title='" + escapeHtml(v.vehicle_code) + "'>" + escapeHtml(v.vehicle_code) +
    "</td><td class='vehicle-title-cell' title='" + escapeHtml(v.title) + "'>" + escapeHtml(v.title) +
    "</td><td>" + escapeHtml(v.category) +
    "</td><td class='action-cell'><div class='action-controls'>" +
    "<button type=\\\"button\\\" onclick=\\\"editVehicle(" + Number(v.id) + ")\\\">Edit</button>" +

    "<button type=\\\"button\\\" " +
    (Number(v.is_featured) === 1 ? "style=\\\"background:#063B91;color:#fff\\\" " : "") +
    "onclick=\\\"toggleFeatured(" + Number(v.id) + "," + (Number(v.is_featured) === 1 ? "true" : "false") + ")\\\">" +
    (Number(v.is_featured) === 1 ? "Recommended" : "Recommend") + "</button>" +

    "<button type=\\\"button\\\" onclick=\\\"deleteVehicle(" + Number(v.id) + ")\\\">Delete</button>" +

    "</div></td></tr>"
  ).join("");


const start = total === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
const end = Math.min(currentPage * PAGE_SIZE, total);

    message.textContent =
      "Showing " + start + "-" + end + " of " + total + " vehicles";

    document.getElementById("pageInfo").textContent =
      "Page " + currentPage + " of " + totalPages;

    document.getElementById("prevPage").disabled = currentPage <= 1;
    document.getElementById("nextPage").disabled = currentPage >= totalPages;

  } catch (e) {
    message.textContent = e.message;
  }
}

async function toggleFeatured(id, currentlyFeatured) {
  try {
    const response = await fetch("/api/vehicles/" + id, {
      method: "PATCH",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_featured: !currentlyFeatured })
    });
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || "Unable to update homepage recommendation");
    }
    await loadVehicles();
  } catch (error) {
    alert("Recommendation update failed: " + error.message);
  }
}

async function updateVehicleStatus(id) {
  const select = document.getElementById("status-" + id);

  if (!select) return;

  const newStatus = select.value;

  const confirmed = confirm(
    "Change this vehicle status to " + newStatus + "?"
  );

  if (!confirmed) return;

  try {
    const response = await fetch("/api/vehicles/" + id, {
      method: "PATCH",
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        status: newStatus
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Unable to update vehicle status");
    }

    alert("Vehicle status updated successfully!");

    await loadVehicles();

  } catch (error) {
    alert("Status update failed: " + error.message);
  }
}

loadVehicles();

</script>
</body>
</html>`;
const ADMIN_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Truck Finder Admin</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#f4f5f7;font-family:Arial,sans-serif;color:#222}
.container{max-width:420px;margin:90px auto;padding:30px;background:#fff;border-radius:12px;box-shadow:0 4px 20px #00000010}
h1{font-size:25px;margin:0 0 8px}
p{color:#777;font-size:14px;margin-bottom:25px}
input{width:100%;padding:13px;border:1px solid #ddd;border-radius:6px;font-size:16px;margin-bottom:15px}
button{width:100%;padding:13px;background:#1d2939;color:white;border:0;border-radius:6px;font-size:16px;cursor:pointer}
button:disabled{opacity:.6}
#message{margin-top:15px;font-size:14px;color:#c0392b}
</style>
</head>
<body>
<div class="container">
<h1>Truck Finder</h1>
<p>Vehicle Inventory Management</p>
<form id="loginForm">
<input id="password" type="password" placeholder="Admin password" required autocomplete="current-password">
<button id="loginButton" type="submit">Sign in</button>
</form>
<div id="message"></div>
</div>
<script>
document.getElementById("loginForm").addEventListener("submit",async function(e){
  e.preventDefault();
  const button=document.getElementById("loginButton");
  const message=document.getElementById("message");
  button.disabled=true;
  message.textContent="Signing in...";
  try{
    const response=await fetch("/api/login",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      credentials:"same-origin",
      body:JSON.stringify({password:document.getElementById("password").value})
    });
    const data=await response.json();
    if(!response.ok) throw new Error(data.error||"Login failed");
    message.style.color="green";
    message.textContent="Login successful";
    window.location.href="/admin";
  }catch(error){
    message.style.color="#c0392b";
    message.textContent=error.message;
  }finally{
    button.disabled=false;
  }
});
</script>
</body>
</html>`;
const CONTENT_ADMIN_HTML = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>NEWS & VIDEO | Truck Finder Admin</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f4f5f7;color:#222;font-family:Arial,sans-serif}header{background:#182536;color:#fff;padding:18px 26px;font-size:19px;font-weight:bold}main{max-width:1180px;margin:28px auto;padding:0 18px}.top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.tabs{display:flex;gap:8px;margin:18px 0}.tabs button,.primary{background:#182536;color:#fff;border:0;border-radius:6px;padding:10px 16px;cursor:pointer}.tabs button.active{background:#1677d2}.panel{background:#fff;padding:20px;border-radius:10px;margin:16px 0}.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.field label{display:block;font-weight:600;margin:0 0 6px}.field input,.field textarea,.field select{width:100%;padding:10px;border:1px solid #ccc;border-radius:6px;font:inherit}.field textarea{min-height:130px;resize:vertical}
.rich-editor-wrap{border:1px solid #aeb9c8;border-radius:8px;overflow:hidden;background:#fff;margin-bottom:12px;box-shadow:0 1px 3px rgba(15,35,60,.08)}
.rich-editor-toolbar{display:flex;gap:6px;flex-wrap:wrap;padding:8px;background:#f3f5f8;border-bottom:1px solid #cbd2dc}
.rich-editor-toolbar button{padding:7px 11px;font-size:13px;background:#fff;color:#253247;border:1px solid #cbd2dc;border-radius:5px}
.rich-editor{display:block;box-sizing:border-box;width:100%;min-height:280px;padding:14px;outline:none;line-height:1.65;overflow-wrap:anywhere;border:0;background:#fff;cursor:text}
.rich-editor:empty:before{content:attr(data-placeholder);color:#9299a4}
.rich-editor{min-width:0;max-width:100%;overflow-x:hidden;overflow-wrap:anywhere}.rich-editor img{display:block;max-width:100% !important;width:auto !important;height:auto !important;object-fit:contain;border-radius:5px}
.rich-editor p{margin:0 0 10px}
.wide{grid-column:1/-1}.actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}.danger{background:#a82424!important}.muted{color:#777;font-size:13px}.item{border-bottom:1px solid #eee;padding:14px 0;display:flex;gap:14px;align-items:center}.item img{width:110px;height:76px;object-fit:cover;border-radius:6px;background:#eee}.item-main{flex:1;min-width:0}.item-main strong{display:block;margin-bottom:6px}.item-actions{display:flex;gap:6px;flex-wrap:wrap}.item-actions button{padding:8px 10px}.hidden{display:none}@media(max-width:650px){.grid{grid-template-columns:1fr}.wide{grid-column:auto}.item{align-items:flex-start;flex-wrap:wrap}.item-actions{width:100%}}
</style></head><body>
<header>TRUCK FINDER / CONTENT MANAGEMENT</header><main>
<div class="top"><div><h1 style="margin:0 0 6px">NEWS & VIDEO</h1><div class="muted">Manage website news articles and promotional videos.</div></div><a href="/admin" style="color:#1677d2">← Back to Vehicle Dashboard</a></div>
<div class="tabs"><button id="newsTab" class="active" type="button" onclick="switchType('news')">NEWS</button><button id="videoTab" type="button" onclick="switchType('video')">VIDEO</button></div>
<section class="panel"><div class="top"><h2 id="listTitle" style="margin:0">News Articles</h2><button class="primary" type="button" onclick="newItem()">+ Add New</button></div><div id="items"><p class="muted">Loading...</p></div></section>
<section class="panel hidden" id="editor"><h2 id="editorTitle">Add Content</h2>
<form id="contentForm">
<div class="grid">
<div class="field"><label for="contentTitle">Title *</label><input id="contentTitle" required maxlength="200"></div>
<div class="field"><label for="contentSlug">URL Slug *</label><input id="contentSlug" required maxlength="180" placeholder="example-news-title"><div class="muted">Lowercase letters, numbers and hyphens only.</div></div>
<div class="field wide"><label for="contentSummary">Summary / Introduction</label><textarea id="contentSummary" hidden></textarea><div class="rich-editor-wrap"><div class="rich-editor-toolbar"><button type="button" onmousedown="event.preventDefault()" onclick="formatContent('contentSummaryEditor','bold')"><b>B</b></button><button type="button" onmousedown="event.preventDefault()" onclick="formatContent('contentSummaryEditor','italic')"><i>I</i></button><button type="button" onmousedown="event.preventDefault()" onclick="formatContent('contentSummaryEditor','insertUnorderedList')">• List</button><button type="button" onclick="document.getElementById('contentSummaryImage').click()">Insert Image</button><input id="contentSummaryImage" type="file" accept="image/jpeg,image/png,image/webp,image/avif" hidden onchange="uploadContentImage(this,'contentSummaryEditor')"></div><div id="contentSummaryEditor" class="rich-editor" contenteditable="true" data-placeholder="Write introduction and insert images..." style="min-height:110px"></div></div></div>
<div class="field wide" id="bodyField"><label for="contentBody">Article Content</label><textarea id="contentBody" hidden></textarea><div class="rich-editor-wrap"><div class="rich-editor-toolbar"><button type="button" onmousedown="event.preventDefault()" onclick="formatContent('contentBodyEditor','bold')"><b>B</b></button><button type="button" onmousedown="event.preventDefault()" onclick="formatContent('contentBodyEditor','italic')"><i>I</i></button><button type="button" onmousedown="event.preventDefault()" onclick="formatContent('contentBodyEditor','insertUnorderedList')">• List</button><button type="button" onclick="document.getElementById('contentBodyImage').click()">Insert Image</button><input id="contentBodyImage" type="file" accept="image/jpeg,image/png,image/webp,image/avif" hidden onchange="uploadContentImage(this,'contentBodyEditor')"></div><div id="contentBodyEditor" class="rich-editor" contenteditable="true" data-placeholder="Write the full article and insert images..."></div></div></div>
<div class="field wide" id="videoUrlField"><label for="contentVideoUrl">Video URL (optional)</label><input id="contentVideoUrl" type="url" placeholder="https://..."></div>
<div class="field"><label for="contentCover">Cover Image (JPEG, PNG, WebP, AVIF; max 12 MB)</label><input id="contentCover" type="file" accept="image/jpeg,image/png,image/webp,image/avif"><small id="autoCoverStatus" style="display:block;margin-top:6px;color:#64748b;">For uploaded videos, a 16:9 cover will be generated automatically. You can still choose your own cover image.</small><div id="autoCoverPreview" style="margin-top:10px;"></div></div>
<div class="field" id="videoFileField"><label for="contentVideoFile">Upload Video (MP4, WebM, MOV; max 100 MB)</label><input id="contentVideoFile" type="file" accept="video/mp4,video/webm,video/quicktime"></div>
<div class="field"><label for="contentStatus">Publication Status</label><select id="contentStatus"><option value="draft">Draft</option><option value="published">Published</option></select></div>
<div class="field"><label for="contentSeoTitle">SEO Title</label><input id="contentSeoTitle" maxlength="255"></div>
<div class="field wide"><label for="contentMeta">Meta Description</label><textarea id="contentMeta" style="min-height:75px" maxlength="320"></textarea></div>
</div><div class="actions"><button class="primary" type="submit" id="saveButton">Save Content</button><button type="button" onclick="closeEditor()">Cancel</button></div><p class="muted" id="formMessage"></p>
</form></section></main>
<script>
let currentType="news", editingId=null, currentItems=[];
function formatContent(id,command){const e=$(id);if(e){e.focus();document.execCommand(command,false,null);}}
async function uploadContentImage(input,editorId){const file=input.files&&input.files[0];if(!file)return;if(file.size>12*1024*1024){alert("Image must be 12 MB or smaller.");input.value="";return;}const editor=$(editorId),button=input.parentElement.querySelector("button:last-of-type");try{button.disabled=true;button.textContent="Uploading...";const fd=new FormData();fd.append("file",file);const result=await api("/api/admin/description-images",{method:"POST",body:fd});editor.focus();document.execCommand("insertImage",false,result.url);input.value="";}catch(e){alert("Image upload failed: "+e.message);}finally{button.disabled=false;button.textContent="Insert Image";}}
function setContentEditor(id,value){$(id).innerHTML=String(value||"");}
function syncContentEditor(id){$("content"+id).value=$( "content"+id+"Editor").innerHTML;}

const $=id=>document.getElementById(id);
function esc(v){return String(v||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function switchType(type){currentType=type;$("newsTab").classList.toggle("active",type==="news");$("videoTab").classList.toggle("active",type==="video");$("listTitle").textContent=type==="news"?"News Articles":"Videos";$("bodyField").classList.toggle("hidden",type!=="news");$("videoUrlField").classList.toggle("hidden",type!=="video");$("videoFileField").classList.toggle("hidden",type!=="video");closeEditor();loadItems();}
async function api(url,options){const r=await fetch(url,Object.assign({credentials:"same-origin"},options||{}));const data=await r.json().catch(()=>({}));if(!r.ok)throw new Error(data.error||"Request failed ("+r.status+")");return data;}
async function loadItems(){ $("items").innerHTML='<p class="muted">Loading...</p>';try{const d=await api("/api/admin/content?type="+currentType);currentItems=d.items||[];if(!currentItems.length){$("items").innerHTML='<p class="muted">No '+(currentType==="news"?"news articles":"videos")+' yet.</p>';return;}$("items").innerHTML=currentItems.map(x=>'<div class="item">'+(x.cover_url?'<img src="'+esc(x.cover_url)+'" alt="">':'<div style="width:110px;height:76px;background:#eee;border-radius:6px"></div>')+'<div class="item-main"><strong>'+esc(x.title)+'</strong><div class="muted">'+esc(x.slug)+' · '+esc(x.status)+' · Updated '+esc(x.updated_at)+'</div></div><div class="item-actions">'+(currentType==="video"&&!x.cover_url&&x.video_url?'<button type="button" onclick="generateExistingVideoCover('+x.id+',this)">Generate Cover</button>':'')+'<button type="button" onclick="editItem('+x.id+')">Edit</button><button class="danger" type="button" onclick="deleteItem('+x.id+')">Delete</button></div></div>').join("");}catch(e){$("items").innerHTML='<p style="color:#b22">'+esc(e.message)+'</p>';}}
function newItem(){$("contentForm").reset();autoGeneratedCover=false;clearAutoCoverPreview();$("autoCoverStatus").textContent="For uploaded videos, a 16:9 cover will be generated automatically. You can still choose your own cover image.";setContentEditor("contentSummaryEditor","");setContentEditor("contentBodyEditor","");editingId=null;$("editorTitle").textContent=currentType==="news"?"Add News Article":"Add Video";$("saveButton").textContent="Save Content";$("formMessage").textContent="";$("editor").classList.remove("hidden");$("editor").scrollIntoView({behavior:"smooth"});}
function closeEditor(){$("editor").classList.add("hidden");$("contentForm").reset();autoGeneratedCover=false;clearAutoCoverPreview();setContentEditor("contentSummaryEditor","");setContentEditor("contentBodyEditor","");editingId=null;}
async function editItem(id){try{const d=await api("/api/admin/content/"+id);const x=d.item;editingId=id;$("contentTitle").value=x.title||"";$("contentSlug").value=x.slug||"";$("contentSummary").value=x.summary||"";$("contentBody").value=x.body||"";setContentEditor("contentSummaryEditor",x.summary||"");setContentEditor("contentBodyEditor",x.body||"");$("contentVideoUrl").value=x.video_url||"";$("contentStatus").value=x.status||"draft";$("contentSeoTitle").value=x.seo_title||"";$("contentMeta").value=x.meta_description||"";$("contentCover").value="";$("contentVideoFile").value="";autoGeneratedCover=false;clearAutoCoverPreview();$("autoCoverStatus").textContent="For uploaded videos, a 16:9 cover will be generated automatically. You can still choose your own cover image.";$("editorTitle").textContent="Edit "+(currentType==="news"?"News Article":"Video");$("saveButton").textContent="Update Content";$("formMessage").textContent="Existing cover: "+(x.cover_url||"none")+(x.video_url?" · Video: "+x.video_url:"");$("editor").classList.remove("hidden");$("editor").scrollIntoView({behavior:"smooth"});}catch(e){alert(e.message);}}
async function deleteItem(id){const x=currentItems.find(v=>v.id===id);if(!x||!confirm("Delete '"+x.title+"'? This also deletes its uploaded content media."))return;try{await api("/api/admin/content/"+id,{method:"DELETE"});if(editingId===id)closeEditor();await loadItems();}catch(e){alert("Delete failed: "+e.message);}}
async function generateExistingVideoCover(id,button){
 const original=button.textContent;button.disabled=true;button.textContent="Generating...";
 let objectUrl=null;
 try{
  const response=await fetch("/api/admin/content/"+id+"/video-source",{credentials:"same-origin",cache:"no-store"});
  if(!response.ok){const info=await response.json().catch(()=>({}));throw new Error(info.error||"Unable to read the stored video.");}
  const videoBlob=await response.blob();objectUrl=URL.createObjectURL(videoBlob);
  const video=document.createElement("video");video.muted=true;video.playsInline=true;video.preload="auto";video.src=objectUrl;
  await new Promise((resolve,reject)=>{video.onloadedmetadata=resolve;video.onerror=()=>reject(new Error("The stored video format cannot be decoded by this browser."));});
  if(!Number.isFinite(video.duration)||video.duration<=0)throw new Error("Video duration is unavailable.");
  await new Promise((resolve,reject)=>{video.onseeked=resolve;video.onerror=()=>reject(new Error("Could not seek to a video frame."));video.currentTime=Math.min(2,Math.max(0,video.duration*0.1));});
  const width=1280,height=720,canvas=document.createElement("canvas");canvas.width=width;canvas.height=height;
  const ctx=canvas.getContext("2d");if(!ctx)throw new Error("Canvas is unavailable.");
  const scale=Math.max(width/video.videoWidth,height/video.videoHeight),dw=video.videoWidth*scale,dh=video.videoHeight*scale;
  ctx.drawImage(video,(width-dw)/2,(height-dh)/2,dw,dh);
  const coverBlob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",0.84));if(!coverBlob)throw new Error("Could not create a JPEG cover.");
  const form=new FormData();form.append("file",new File([coverBlob],"video-auto-cover.jpg",{type:"image/jpeg"}));
  await api("/api/admin/content/"+id+"/cover",{method:"POST",body:form});
  button.textContent="Done";await loadItems();
 }catch(error){alert("Cover generation failed: "+error.message);button.disabled=false;button.textContent=original;}
 finally{if(objectUrl)URL.revokeObjectURL(objectUrl);}
}

// Automatically create a 16:9 JPEG cover from an uploaded video file.
let autoCoverObjectUrl = null;
let autoGeneratedCover = false;
function clearAutoCoverPreview(){
 if(autoCoverObjectUrl){URL.revokeObjectURL(autoCoverObjectUrl);autoCoverObjectUrl=null;}
 const preview=$("autoCoverPreview");if(preview)preview.replaceChildren();
}
$("contentVideoFile").addEventListener("change",async()=>{
 clearAutoCoverPreview();
 if(autoGeneratedCover){$("contentCover").value="";autoGeneratedCover=false;}
 if(currentType!=="video")return;
 const videoFile=$("contentVideoFile").files&&$("contentVideoFile").files[0];
 if(!videoFile)return;
 const status=$("autoCoverStatus");
 const manualCover=$("contentCover").files&&$("contentCover").files.length>0;
 status.textContent=manualCover?"Your selected cover image will be used instead of an automatic cover.":"Generating a cover from the video...";
 const objectUrl=URL.createObjectURL(videoFile);autoCoverObjectUrl=objectUrl;
 const probe=document.createElement("video");
 probe.muted=true;probe.playsInline=true;probe.preload="metadata";probe.src=objectUrl;
 try{
  await new Promise((resolve,reject)=>{
   probe.onloadedmetadata=resolve;probe.onerror=()=>reject(new Error("This video could not be read by the browser."));
  });
  if(!Number.isFinite(probe.duration)||probe.duration<=0)throw new Error("Video duration is unavailable.");
  const seekTime=Math.min(2,Math.max(0,probe.duration*0.1));
  await new Promise((resolve,reject)=>{
   probe.onseeked=resolve;probe.onerror=()=>reject(new Error("Could not capture a frame from this video."));
   probe.currentTime=seekTime;
  });
  const width=1280,height=720,canvas=document.createElement("canvas");
  canvas.width=width;canvas.height=height;
  const ctx=canvas.getContext("2d");if(!ctx)throw new Error("Canvas is unavailable in this browser.");
  const scale=Math.max(width/probe.videoWidth,height/probe.videoHeight);
  const drawWidth=probe.videoWidth*scale,drawHeight=probe.videoHeight*scale;
  ctx.drawImage(probe,(width-drawWidth)/2,(height-drawHeight)/2,drawWidth,drawHeight);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",0.84));
  if(!blob)throw new Error("Could not generate the cover image.");
  if(!manualCover){
   const generated=new File([blob],"video-auto-cover.jpg",{type:"image/jpeg",lastModified:Date.now()});
   const transfer=new DataTransfer();transfer.items.add(generated);$("contentCover").files=transfer.files;autoGeneratedCover=true;
   const img=document.createElement("img");img.src=URL.createObjectURL(blob);img.alt="Automatically generated video cover";
   img.style.cssText="display:block;width:240px;max-width:100%;aspect-ratio:16/9;object-fit:cover;border:1px solid #dce3ec;border-radius:6px;";
   $("autoCoverPreview").appendChild(img);
   status.textContent="Automatic 16:9 cover generated. It will be uploaded with the video.";
  }else{
   status.textContent="Your manually selected cover image will be used.";
  }
 }catch(error){
  status.textContent="Automatic cover generation failed: "+error.message+" Please upload a cover image manually.";
  $("contentCover").value=manualCover? $("contentCover").value : "";
 }finally{
  probe.pause();probe.removeAttribute("src");probe.load();
 }
});
$("contentCover").addEventListener("change",()=>{
 autoGeneratedCover=false;
 if($("contentCover").files&&$("contentCover").files.length){
  $("autoCoverStatus").textContent="Your manually selected cover image will be used.";
  clearAutoCoverPreview();
 }
});
$("contentForm").addEventListener("submit",async e=>{e.preventDefault();const button=$("saveButton");button.disabled=true;button.textContent="Saving...";$("formMessage").textContent="";try{syncContentEditor("Summary");syncContentEditor("Body");const data={content_type:currentType,title:$("contentTitle").value.trim(),slug:$("contentSlug").value.trim().toLowerCase(),summary:$("contentSummary").value,body:$("contentBody").value,video_url:$("contentVideoUrl").value.trim(),status:$("contentStatus").value,seo_title:$("contentSeoTitle").value,meta_description:$("contentMeta").value};let id=editingId;if(id){await api("/api/admin/content/"+id,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});}else{const created=await api("/api/admin/content",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});id=created.id;editingId=id;}
const cover=$("contentCover").files[0];if(cover){const fd=new FormData();fd.append("file",cover);await api("/api/admin/content/"+id+"/cover",{method:"POST",body:fd});}
const video=$("contentVideoFile").files[0];if(video){const fd=new FormData();fd.append("file",video);await api("/api/admin/content/"+id+"/video-file",{method:"POST",body:fd});}
$("formMessage").textContent="Saved successfully.";closeEditor();await loadItems();}catch(err){$("formMessage").textContent=err.message;alert("Save failed: "+err.message);}finally{button.disabled=false;button.textContent=editingId?"Update Content":"Save Content";}});
$("contentTitle").addEventListener("input",()=>{if(!editingId){$("contentSlug").value=$("contentTitle").value.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");}});
loadItems();
</script></body></html>`;

const MAX_IMAGE_SIZE = 12 * 1024 * 1024;
const MAX_VIDEO_SIZE = 100 * 1024 * 1024;
const VIDEO_TYPES = {
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "mov"
};
const MAX_FILES = 20;
const SESSION_HOURS = 8;

const IMAGE_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif"
};

const VEHICLE_FIELDS = [
  "vehicle_code", "title", "category", "brand", "model",
  "year", "mileage", "price", "location", "engine",
  "horsepower", "capacity", "engine_specification", "gearbox_specification",
  "crane_specification", "container_dimensions", "crane_brand", "crane_capacity",
  "boom_type", "boom_length", "specifications",
  "description", "seo_title", "meta_description", "focus_keyword",
  "related_keywords", "image_alt", "sub_category", "video_url",
  "status", "is_published"
];

const STATUSES = ["draft", "available", "reserved", "sold"];

async function ensureVehicleColumns(db) {
  const info = await db.prepare("PRAGMA table_info(vehicles)").all();
  const existing = new Set((info.results || []).map(column => column.name));
  const additions = [
    "engine_specification",
    "gearbox_specification",
    "crane_specification",
    "container_dimensions",
    "capacity"
  ];
  for (const column of additions) {
    if (!existing.has(column)) {
      try {
        await db.prepare(`ALTER TABLE vehicles ADD COLUMN ${column} TEXT NOT NULL DEFAULT ''`).run();
      } catch (error) {
        // Another request may have added the same column at the same time.
        const refreshed = await db.prepare("PRAGMA table_info(vehicles)").all();
        const wasAdded = (refreshed.results || []).some(item => item.name === column);
        if (!wasAdded) throw error;
      }
    }
  }
}

async function ensureFeaturedTable(db) {
  await db.prepare(`
    CREATE TABLE IF NOT EXISTS homepage_featured_vehicles (
      vehicle_id INTEGER PRIMARY KEY,
      sort_order INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `).run();
}

async function ensureContentTable(db) {
  await db.prepare(`
    CREATE TABLE IF NOT EXISTS site_content (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      content_type TEXT NOT NULL CHECK(content_type IN ('news','video')),
      title TEXT NOT NULL,
      slug TEXT NOT NULL,
      summary TEXT NOT NULL DEFAULT '',
      body TEXT NOT NULL DEFAULT '',
      cover_url TEXT NOT NULL DEFAULT '',
      video_url TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published')),
      seo_title TEXT NOT NULL DEFAULT '',
      meta_description TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      published_at TEXT,
      UNIQUE(content_type, slug)
    )
  `).run();
}

async function validateFeaturedSelection(db, id, enabled, sortOrder, status, isPublished) {
  if (!enabled) return null;
  if (status !== "available" || !isPublished) {
    return "Only published vehicles with Available status can be recommended.";
  }
  const order = Number(sortOrder);
  if (!Number.isSafeInteger(order) || order < 1 || order > 999) {
    return "Featured order must be a whole number from 1 to 999.";
  }
  await ensureFeaturedTable(db);
  const existing = id
    ? await db.prepare("SELECT vehicle_id FROM homepage_featured_vehicles WHERE vehicle_id = ?").bind(id).first()
    : null;
  const count = await db.prepare("SELECT COUNT(*) AS total FROM homepage_featured_vehicles").first();
  if (!existing && Number(count?.total || 0) >= 16) {
    return "HOT PRODUCTS can include a maximum of 16 vehicles. Remove another recommendation first.";
  }
  return null;
}

async function saveFeaturedSelection(db, id, enabled, sortOrder) {
  await ensureFeaturedTable(db);
  if (!enabled) {
    await db.prepare("DELETE FROM homepage_featured_vehicles WHERE vehicle_id = ?").bind(id).run();
    return;
  }
  await db.prepare(`
    INSERT INTO homepage_featured_vehicles (vehicle_id, sort_order)
    VALUES (?, ?)
    ON CONFLICT(vehicle_id) DO UPDATE SET sort_order = excluded.sort_order
  `).bind(id, Number(sortOrder)).run();
}

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders
    }
  });
}

function cookieHeaders(value, maxAge = SESSION_HOURS * 3600) {
  return {
    "Set-Cookie":
      `tf_admin=${value}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${maxAge}`
  };
}

function clearCookie() {
  return {
    "Set-Cookie":
      "tf_admin=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0"
  };
}

function base64url(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function signSession(expiry, secret) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(String(expiry))
  );

  return `${expiry}.${base64url(new Uint8Array(signature))}`;
}

async function verifySession(request, secret) {
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(/(?:^|;\s*)tf_admin=([^;]+)/);
  if (!match) return false;

  const parts = match[1].split(".");
  if (parts.length !== 2) return false;

  const expiry = Number(parts[0]);
  if (!Number.isSafeInteger(expiry) || expiry < Date.now()) return false;

  const expected = await signSession(expiry, secret);
  return match[1] === expected;
}

async function sameSecret(a, b) {
  const encoder = new TextEncoder();
  const hashA = new Uint8Array(
    await crypto.subtle.digest("SHA-256", encoder.encode(a))
  );
  const hashB = new Uint8Array(
    await crypto.subtle.digest("SHA-256", encoder.encode(b))
  );

  let difference = 0;
  for (let i = 0; i < hashA.length; i++) {
    difference |= hashA[i] ^ hashB[i];
  }
  return difference === 0;
}

function validId(value) {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function imageKeyFromUrl(value, imageBase, imagePrefix) {
  try {
    const url = new URL(value);
    const expectedOrigin = new URL(imageBase).origin;

    if (url.origin !== expectedOrigin) return null;

    const key = decodeURIComponent(url.pathname.slice(1));
    return key.startsWith(imagePrefix) ? key : null;
  } catch {
    return null;
  }
}

function makeImageUrl(key, imageBase) {
  return imageBase + key.split("/").map(encodeURIComponent).join("/");
}

function validOrigin(request) {
  const origin = request.headers.get("Origin");
  if (!origin) return true;

  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

async function readJson(request) {
  const length = Number(request.headers.get("Content-Length") || 0);
  if (length > 1024 * 1024) throw new Error("Request body too large");
  return await request.json();
}

async function handle(request, env) {
  const IMAGE_BASE = env.IMAGE_BASE || "https://dev-images.gotruckfinder.com/";
  const IMAGE_PREFIX = env.IMAGE_PREFIX || "test/vehicles/";
  const DB = env.DB || env.TEST_DB;
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const method = request.method.toUpperCase();
  if ((path === "/admin/content" || path === "/admin/content/") && method === "GET") {
    if (!(await verifySession(request, env.ADMIN_TOKEN))) {
      return new Response(ADMIN_HTML, { headers: { "Content-Type": "text/html; charset=UTF-8", "Cache-Control": "no-store" } });
    }
    return new Response(CONTENT_ADMIN_HTML, { headers: { "Content-Type": "text/html; charset=UTF-8", "Cache-Control": "no-store" } });
  }
  if (path === "/admin" && method === "GET") {
  const authenticated = await verifySession(request, env.ADMIN_TOKEN);
  const page = authenticated ? DASHBOARD_HTML : ADMIN_HTML;

  return new Response(page, {
    headers: {
      "Content-Type": "text/html; charset=UTF-8",
      "Cache-Control": "no-store"
    }
  });
}
  // Public, read-only NEWS and VIDEO feeds.
  if (path === "/api/public/news" || path === "/api/public/videos") {
    const origin = request.headers.get("Origin") || "";
    const allowedOrigins = new Set([
      "https://gotruckfinder.com",
      "https://www.gotruckfinder.com"
    ]);
    const isPagesPreviewOrigin =
      /^https:\/\/[a-z0-9-]+\.gotruckfinder\.pages\.dev$/i.test(origin);
    if (origin && !allowedOrigins.has(origin) && !isPagesPreviewOrigin) {
      return json({ error: "Origin not allowed" }, 403);
    }
    const corsHeaders = origin
      ? { "Access-Control-Allow-Origin": origin, "Vary": "Origin" }
      : {};
    if (method === "OPTIONS") {
      return new Response(null, { status: 204, headers: {
        ...corsHeaders,
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "86400"
      }});
    }
    if (method !== "GET") return json({ error: "Method not allowed" }, 405, corsHeaders);
    if (!env.DB) return json({ error: "Database unavailable" }, 503, corsHeaders);
    await ensureContentTable(env.DB);
    const contentType = path.endsWith("/news") ? "news" : "video";
    const result = await env.DB.prepare(
      `SELECT id, content_type, title, slug, summary, body, cover_url,
              video_url, seo_title, meta_description, published_at
       FROM site_content
       WHERE content_type = ? AND status = 'published'
       ORDER BY COALESCE(published_at, created_at) DESC, id DESC
       LIMIT 100`
    ).bind(contentType).all();
    return json({ items: result.results || [] }, 200, corsHeaders);
  }

  // Public, read-only inventory feed for the production website.
  // Keep this route before admin authentication; it exposes only published,
  // available vehicles and never exposes private/admin fields.
  if (path === "/api/public/vehicles") {
    const origin = request.headers.get("Origin") || "";
    const allowedOrigins = new Set([
      "https://gotruckfinder.com",
      "https://www.gotruckfinder.com"
    ]);
    const isPagesPreviewOrigin =
      /^https:\/\/[a-z0-9-]+\.gotruckfinder\.pages\.dev$/i.test(origin);

    if (origin && !allowedOrigins.has(origin) && !isPagesPreviewOrigin) {
      return json({ error: "Origin not allowed" }, 403);
    }

    const corsHeaders = origin
      ? { "Access-Control-Allow-Origin": origin, "Vary": "Origin" }
      : {};

    if (method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          ...corsHeaders,
          "Access-Control-Allow-Methods": "GET, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400"
        }
      });
    }

    if (method !== "GET") {
      return json({ error: "Method not allowed" }, 405, corsHeaders);
    }

    const publicDb = env.DB;
    if (!publicDb) {
      return json({ error: "Database unavailable" }, 503, corsHeaders);
    }

    await ensureVehicleColumns(publicDb);
    await ensureFeaturedTable(publicDb);
    const result = await publicDb.prepare(
      `SELECT v.id, v.vehicle_code, v.title, v.category, v.sub_category, v.video_url, v.created_at,
              v.brand, v.model, v.year, v.mileage, v.price, v.location, v.engine, v.horsepower,
              v.crane_brand, v.crane_capacity, v.boom_type, v.boom_length, v.capacity,
              v.specifications, v.engine_specification, v.gearbox_specification,
              v.crane_specification, v.container_dimensions, v.description,
              v.seo_title, v.meta_description, v.focus_keyword, v.related_keywords, v.image_alt,
              CASE WHEN f.vehicle_id IS NULL THEN 0 ELSE 1 END AS is_featured,
              COALESCE(f.sort_order, 0) AS featured_order
       FROM vehicles v
       LEFT JOIN homepage_featured_vehicles f ON f.vehicle_id = v.id
       WHERE v.is_published = 1 AND v.status = 'available'
       ORDER BY v.updated_at DESC, v.id DESC
       LIMIT 500`
    ).all();

    const vehicles = result.results || [];
    const ids = vehicles.map(vehicle => vehicle.id);
    let imageRows = [];

    if (ids.length) {
      const placeholders = ids.map(() => "?").join(",");
      const imagesResult = await publicDb.prepare(
        `SELECT id, vehicle_id, image_url, is_main, sort_order
         FROM vehicle_images
         WHERE vehicle_id IN (${placeholders})
         ORDER BY is_main DESC, sort_order ASC, id ASC`
      ).bind(...ids).all();
      imageRows = imagesResult.results || [];
    }

    const imagesByVehicle = new Map();
    for (const image of imageRows) {
      if (!imagesByVehicle.has(image.vehicle_id)) {
        imagesByVehicle.set(image.vehicle_id, []);
      }
      imagesByVehicle.get(image.vehicle_id).push(image);
    }

    const publicVehicles = vehicles.map(vehicle => {
      const images = imagesByVehicle.get(vehicle.id) || [];
      return {
        id: vehicle.vehicle_code,
        dbId: vehicle.id,
        category: vehicle.category,
        created_at: vehicle.created_at || "",
        sub_category: vehicle.sub_category || "",
        subCategory: vehicle.sub_category || "",
        video_url: vehicle.video_url || "",
        title: vehicle.title,
        brand: vehicle.brand,
        model: vehicle.model,
        year: vehicle.year,
        mileage: vehicle.mileage,
        chassis: vehicle.brand || "",
        crane: vehicle.crane_brand,
        ton: vehicle.crane_capacity,
        boomLength: vehicle.boom_length,
        price: vehicle.price,
        priceUSD: (() => {
          const matches = String(vehicle.price ?? "").match(/[\d,]+(?:\.\d+)?/g);
          if (!matches || !matches.length) return null;
          const value = Number(matches[0].replace(/,/g, ""));
          return Number.isFinite(value) ? value : null;
        })(),
        priceMaxUSD: (() => {
          const matches = String(vehicle.price ?? "").match(/[\d,]+(?:\.\d+)?/g);
          if (!matches || matches.length < 2) return null;
          const value = Number(matches[1].replace(/,/g, ""));
          return Number.isFinite(value) ? value : null;
        })(),
        location: vehicle.location,
        drive_type: vehicle.location,
        engine: vehicle.engine,
        horsepower: vehicle.horsepower,
        capacity: vehicle.capacity || "",
        specifications: vehicle.specifications,
        engine_specification: vehicle.engine_specification || "",
        gearbox_specification: vehicle.gearbox_specification || "",
        crane_specification: vehicle.crane_specification || "",
        container_dimensions: vehicle.container_dimensions || "",
        description: vehicle.description,
        seoTitle: vehicle.seo_title || "",
        metaDescription: vehicle.meta_description || "",
        focusKeyword: vehicle.focus_keyword || "",
        relatedKeywords: vehicle.related_keywords || "",
        imageAlt: vehicle.image_alt || "",
        status: "Available",
        isFeatured: Boolean(vehicle.is_featured),
        featuredOrder: Number(vehicle.featured_order || 0),
        image: images[0]?.image_url || "",
        images: images.map(item => item.image_url)
      };
    });

    return json({
      vehicles: publicVehicles,
      total: publicVehicles.length
    }, 200, corsHeaders);
  }

  if (method === "OPTIONS") {
    return json({ error: "Preflight requests are not supported" }, 405);
  }

  if (path === "/" && method === "GET") {
    return json({
      service: "Truck Finder Admin API",
      status: "online",
      version: "1.1"
    });
  }

  if (!path.startsWith("/api/")) {
    return json({ error: "Not found" }, 404);
  }

  if (!DB || !env.BUCKET || !env.ADMIN_TOKEN) {
    return json({ error: "Server configuration incomplete" }, 500);
  }

  if (!validOrigin(request)) {
    return json({ error: "Invalid request origin" }, 403);
  }

  // Login
  if (path === "/api/login" && method === "POST") {
    const data = await readJson(request);

    if (typeof data.password !== "string" ||
        !(await sameSecret(data.password, env.ADMIN_TOKEN))) {
      return json({ error: "Incorrect password" }, 401);
    }

    const expiry = Date.now() + SESSION_HOURS * 60 * 60 * 1000;
    const session = await signSession(expiry, env.ADMIN_TOKEN);

    return json(
      { success: true, expires_in: SESSION_HOURS * 3600 },
      200,
      cookieHeaders(session)
    );
  }

  // Logout
  if (path === "/api/logout" && method === "POST") {
    return json({ success: true }, 200, clearCookie());
  }

  // Authentication check
  if (!(await verifySession(request, env.ADMIN_TOKEN))) {
    return json({ error: "Unauthorized" }, 401);
  }

  const db = DB;
  const bucket = env.BUCKET;
  await ensureVehicleColumns(db);
  await ensureFeaturedTable(db);
  await ensureContentTable(db);

  // Upload images used inside rich-text descriptions (authenticated).
  if (path === "/api/admin/description-images" && method === "POST") {
    const form = await request.formData();
    const file = form.get("file");
    if (!file || typeof file.arrayBuffer !== "function" || !IMAGE_TYPES[file.type] || file.size <= 0 || file.size > MAX_IMAGE_SIZE) {
      return json({ error: "Upload a JPEG, PNG, WebP or AVIF image up to 12 MB" }, 400);
    }
    const key = `${IMAGE_PREFIX}content/descriptions/${crypto.randomUUID()}.${IMAGE_TYPES[file.type]}`;
    await bucket.put(key, await file.arrayBuffer(), { httpMetadata: { contentType: file.type } });
    return json({ success: true, url: makeImageUrl(key, IMAGE_BASE) }, 201);
  }

  // NEWS and VIDEO content management API (authenticated).
  if (path === "/api/admin/content" && method === "GET") {
    const type = url.searchParams.get("type");
    const status = url.searchParams.get("status");
    let query = "SELECT * FROM site_content WHERE 1=1";
    const params = [];
    if (type === "news" || type === "video") { query += " AND content_type = ?"; params.push(type); }
    if (status === "draft" || status === "published") { query += " AND status = ?"; params.push(status); }
    query += " ORDER BY updated_at DESC, id DESC LIMIT 200";
    const result = await db.prepare(query).bind(...params).all();
    return json({ items: result.results || [] });
  }

  if (path === "/api/admin/content" && method === "POST") {
    const data = await readJson(request);
    const type = data.content_type;
    const title = String(data.title || "").trim();
    const slug = String(data.slug || "").trim().toLowerCase();
    if (!["news", "video"].includes(type) || !title || !slug) {
      return json({ error: "Content type, title and slug are required" }, 400);
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      return json({ error: "Slug may contain lowercase letters, numbers and hyphens only" }, 400);
    }
    const videoUrl = String(data.video_url || "").trim();
    if (videoUrl) {
      try { if (new URL(videoUrl).protocol !== "https:") throw new Error(); }
      catch { return json({ error: "Video URL must be a valid HTTPS URL" }, 400); }
    }
    const status = data.status === "published" ? "published" : "draft";
    const result = await db.prepare(
      `INSERT INTO site_content
       (content_type,title,slug,summary,body,cover_url,video_url,status,seo_title,meta_description,published_at)
       VALUES (?,?,?,?,?,?,?,?,?,?,CASE WHEN ? = 'published' THEN CURRENT_TIMESTAMP ELSE NULL END)`
    ).bind(type,title,slug,String(data.summary||""),String(data.body||""),
      String(data.cover_url||""),String(data.video_url||""),status,
      String(data.seo_title||""),String(data.meta_description||""),status).run();
    return json({ success:true, id:result.meta.last_row_id }, 201);
  }

  const contentMatch = path.match(/^\/api\/admin\/content\/(\d+)$/);
  if (contentMatch) {
    const contentId = validId(contentMatch[1]);
    if (!contentId) return json({ error: "Invalid content ID" }, 400);
    const current = await db.prepare("SELECT * FROM site_content WHERE id = ?").bind(contentId).first();
    if (!current) return json({ error: "Content not found" }, 404);

    if (method === "GET") return json({ item: current });

    if (method === "PATCH") {
      const data = await readJson(request);
      const allowed = ["title","slug","summary","body","cover_url","video_url","seo_title","meta_description"];
      const fields = allowed.filter(key => data[key] !== undefined);
      if (data.status !== undefined) {
        if (!["draft","published"].includes(data.status)) return json({ error:"Invalid content status" },400);
        fields.push("status");
      }
      if (data.video_url !== undefined && String(data.video_url || "").trim()) {
        try { if (new URL(String(data.video_url)).protocol !== "https:") throw new Error(); }
        catch { return json({ error: "Video URL must be a valid HTTPS URL" }, 400); }
      }
      if (data.slug !== undefined && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(data.slug))) {
        return json({ error:"Invalid slug" },400);
      }
      if (!fields.length) return json({ error:"No content changes supplied" },400);
      const assignments = fields.map(key => key + " = ?").join(", ");
      const values = fields.map(key => String(data[key] ?? ""));
      const publishSql = data.status === "published"
        ? ", published_at = COALESCE(published_at, CURRENT_TIMESTAMP)"
        : data.status === "draft" ? ", published_at = NULL" : "";
      await db.prepare(
        `UPDATE site_content SET ${assignments}, updated_at = CURRENT_TIMESTAMP${publishSql} WHERE id = ?`
      ).bind(...values,contentId).run();
      return json({ success:true, id:contentId });
    }

    if (method === "DELETE") {
      const allowedPrefixes = [IMAGE_PREFIX + "content/covers/", IMAGE_PREFIX + "content/videos/"];
      for (const mediaUrl of [current.cover_url,current.video_url]) {
        const key = imageKeyFromUrl(String(mediaUrl||""), IMAGE_BASE, IMAGE_PREFIX);
        if (key && allowedPrefixes.some(prefix => key.startsWith(prefix))) await bucket.delete(key);
      }
      await db.prepare("DELETE FROM site_content WHERE id = ?").bind(contentId).run();
      return json({ success:true, deleted_id:contentId });
    }
    return json({ error:"Method not allowed" },405);
  }

  const videoSourceMatch = path.match(/^\/api\/admin\/content\/(\d+)\/video-source$/);
  if (videoSourceMatch && method === "GET") {
    const contentId = validId(videoSourceMatch[1]);
    const current = await db.prepare("SELECT video_url FROM site_content WHERE id = ? AND content_type = 'video'").bind(contentId).first();
    if (!current || !current.video_url) return json({ error: "Video not found" },404);
    const key = imageKeyFromUrl(String(current.video_url),IMAGE_BASE,IMAGE_PREFIX);
    if (!key || !key.startsWith(IMAGE_PREFIX + "content/videos/")) {
      return json({ error: "Only videos uploaded to GoTruckFinder storage can be processed automatically. External video links need a manual cover." },400);
    }
    const object = await bucket.get(key);
    if (!object) return json({ error: "Stored video file not found" },404);
    return new Response(object.body,{headers:{
      "Content-Type": object.httpMetadata?.contentType || "application/octet-stream",
      "Cache-Control":"no-store",
      "X-Content-Type-Options":"nosniff"
    }});
  }

  const contentMediaMatch = path.match(/^\/api\/admin\/content\/(\d+)\/(cover|video-file)$/);
  if (contentMediaMatch && method === "POST") {
    const contentId = validId(contentMediaMatch[1]);
    const mediaType = contentMediaMatch[2];
    const current = await db.prepare("SELECT * FROM site_content WHERE id = ?").bind(contentId).first();
    if (!current) return json({ error:"Content not found" },404);
    const form = await request.formData();
    const file = form.get("file");
    const allowedTypes = mediaType === "cover" ? IMAGE_TYPES : VIDEO_TYPES;
    const maxSize = mediaType === "cover" ? MAX_IMAGE_SIZE : MAX_VIDEO_SIZE;
    if (!file || typeof file.arrayBuffer !== "function" || !allowedTypes[file.type] || file.size <= 0 || file.size > maxSize) {
      return json({ error: mediaType === "cover" ? "Upload a JPEG, PNG, WebP or AVIF image up to 12 MB" : "Upload an MP4, WebM or MOV video up to 100 MB" },400);
    }
    const folder = mediaType === "cover" ? "content/covers/" : "content/videos/";
    const key = `${IMAGE_PREFIX}${folder}${crypto.randomUUID()}.${allowedTypes[file.type]}`;
    await bucket.put(key,await file.arrayBuffer(),{httpMetadata:{contentType:file.type}});
    const mediaUrl = makeImageUrl(key,IMAGE_BASE);
    const column = mediaType === "cover" ? "cover_url" : "video_url";
    const previousUrl = current[column];
    await db.prepare(`UPDATE site_content SET ${column} = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`).bind(mediaUrl,contentId).run();
    const previousKey = imageKeyFromUrl(String(previousUrl||""),IMAGE_BASE,IMAGE_PREFIX);
    if (previousKey && previousKey.startsWith(`${IMAGE_PREFIX}${folder}`) && previousKey !== key) await bucket.delete(previousKey);
    return json({ success:true, url:mediaUrl },201);
  }

  // Check login session
  if (path === "/api/me" && method === "GET") {
    return json({ authenticated: true });
  }

  // List and search vehicles
  if (path === "/api/vehicles" && method === "GET") {
    const search = (url.searchParams.get("search") || "").trim();
    const category = url.searchParams.get("category");
    const status = url.searchParams.get("status");
    const sort = url.searchParams.get("sort") || "";
    const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
    const limit = Math.min(100, Math.max(1, Number(url.searchParams.get("limit")) || 30));
    const offset = (page - 1) * limit;

    let where = " WHERE 1=1";
    const params = [];

    if (search) {
      where += " AND (vehicle_code LIKE ? OR title LIKE ? OR brand LIKE ? OR model LIKE ?)";
      const term = `%${search}%`;
      params.push(term, term, term, term);
    }

    if (category) {
      where += " AND category = ?";
      params.push(category);
    }

    if (status) {
      where += " AND status = ?";
      params.push(status);
    }

    const count = await db.prepare(
      "SELECT COUNT(*) AS total FROM vehicles" + where
    ).bind(...params).first();

    const result = await db.prepare(
      "SELECT vehicles.*, f.sort_order AS featured_order, " +
      "CASE WHEN f.vehicle_id IS NULL THEN 0 ELSE 1 END AS is_featured " +
      "FROM vehicles LEFT JOIN homepage_featured_vehicles f ON f.vehicle_id = vehicles.id" +
      where +
      (sort === "price_asc"
        ? " ORDER BY CAST(REPLACE(REPLACE(REPLACE(REPLACE(vehicles.price, 'USD', ''), '

    return json({
      vehicles: result.results || [],
      total: count?.total || 0,
      page,
      limit
    });
  }

  // Create vehicle
  if (path === "/api/vehicles" && method === "POST") {
    const data = await readJson(request);

    if (typeof data.vehicle_code !== "string" ||
        !data.vehicle_code.trim() ||
        typeof data.title !== "string" ||
        !data.title.trim() ||
        typeof data.category !== "string" ||
        !data.category.trim()) {
      return json({
        error: "Vehicle code, title and category are required"
      }, 400);
    }

    const status = data.status || "draft";
    if (!STATUSES.includes(status)) {
      return json({ error: "Invalid vehicle status" }, 400);
    }

    const isFeatured = data.is_featured === true;
    const isPublished = Boolean(data.is_published);
    const featuredOrder = data.featured_order === undefined ? 1 : data.featured_order;
    const featuredError = await validateFeaturedSelection(
      db, null, isFeatured, featuredOrder, status, isPublished
    );
    if (featuredError) return json({ error: featuredError }, 400);

    const fields = VEHICLE_FIELDS.filter(
      field => data[field] !== undefined
    );

    if (!fields.includes("status")) fields.push("status");
    if (!fields.includes("is_published")) fields.push("is_published");

    const values = fields.map(field => {
      if (field === "status") return status;
      if (field === "is_published") return data[field] ? 1 : 0;
      return data[field];
    });

    const result = await db.prepare(
      `INSERT INTO vehicles (${fields.join(", ")})
       VALUES (${fields.map(() => "?").join(", ")})`
    ).bind(...values).run();

    const newId = result.meta.last_row_id;
    await saveFeaturedSelection(db, newId, isFeatured, featuredOrder);

    return json({
      success: true,
      id: newId,
      vehicle_code: data.vehicle_code
    }, 201);
  }

  // Vehicle-specific routes
  const vehicleMatch = path.match(/^\/api\/vehicles\/(\d+)(?:\/(images|video)(?:\/(\d+))?)?$/);

  if (vehicleMatch) {
    const id = validId(vehicleMatch[1]);
    if (!id) return json({ error: "Invalid vehicle ID" }, 400);
    const imageId = vehicleMatch[3]
  ? Number(vehicleMatch[3])
  : null;

if (imageId !== null &&
    (!Number.isSafeInteger(imageId) || imageId <= 0)) {
  return json({ error: "Invalid image ID" }, 400);
}

    const isImagesRoute = vehicleMatch[2] === "images";
    const isVideoRoute = vehicleMatch[2] === "video";

    const vehicle = await db.prepare(
      "SELECT * FROM vehicles WHERE id = ?"
    ).bind(id).first();

    if (!vehicle) return json({ error: "Vehicle not found" }, 404);
    const featuredRecord = await db.prepare(
      "SELECT sort_order FROM homepage_featured_vehicles WHERE vehicle_id = ?"
    ).bind(id).first();
    vehicle.is_featured = Boolean(featuredRecord);
    vehicle.featured_order = Number(featuredRecord?.sort_order || 1);

    // Upload or replace a vehicle video in R2.
    if (isVideoRoute && method === "POST") {
      const form = await request.formData();
      const file = form.get("video");
      if (!file || typeof file.arrayBuffer !== "function" ||
          !VIDEO_TYPES[file.type] || file.size <= 0 ||
          file.size > MAX_VIDEO_SIZE) {
        return json({ error: "Upload one MP4, WebM or MOV video up to 100 MB" }, 400);
      }

      const extension = VIDEO_TYPES[file.type];
      const key = `${IMAGE_PREFIX}${vehicle.vehicle_code}/videos/${crypto.randomUUID()}.${extension}`;
      await bucket.put(key, await file.arrayBuffer(), {
        httpMetadata: { contentType: file.type }
      });

      const videoUrl = makeImageUrl(key, IMAGE_BASE);
      await db.prepare(
        "UPDATE vehicles SET video_url = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?"
      ).bind(videoUrl, id).run();

      const previousKey = imageKeyFromUrl(vehicle.video_url || "", IMAGE_BASE, IMAGE_PREFIX);
      if (previousKey && previousKey !== key) {
        await bucket.delete(previousKey);
      }

      return json({ success: true, video_url: videoUrl }, 201);
    }

    if (isVideoRoute && method === "DELETE") {
      const currentVideoUrl = String(vehicle.video_url || "").trim();
      if (!currentVideoUrl) {
        return json({ success: true, deleted: false, message: "No vehicle video was set" });
      }

      // Delete only an R2 object inside this vehicle's own video directory.
      // External URLs are left untouched; only the database reference is cleared.
      const videoKey = imageKeyFromUrl(currentVideoUrl, IMAGE_BASE, IMAGE_PREFIX);
      if (videoKey) {
        const expectedPrefix = `${IMAGE_PREFIX}${vehicle.vehicle_code}/videos/`;
        if (!videoKey.startsWith(expectedPrefix)) {
          return json({ error: "Video is outside the expected vehicle folder" }, 400);
        }
        await bucket.delete(videoKey);
      }

      await db.prepare(
        "UPDATE vehicles SET video_url = '', updated_at = CURRENT_TIMESTAMP WHERE id = ?"
      ).bind(id).run();

      return json({ success: true, deleted: true });
    }

    if (isVideoRoute) {
      return json({ error: "Method not allowed" }, 405);
    }

    // Delete a single vehicle image
    // Reorder vehicle images
if (isImagesRoute && imageId === null && method === "PATCH") {
  let body;

  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const imageIds = body.image_ids;

  if (
    !Array.isArray(imageIds) ||
    imageIds.some(id => !Number.isSafeInteger(id) || id <= 0) ||
    new Set(imageIds).size !== imageIds.length
  ) {
    return json({ error: "Invalid image ID list" }, 400);
  }

  const existing = await db.prepare(
    "SELECT id FROM vehicle_images WHERE vehicle_id = ? ORDER BY sort_order, id"
  ).bind(id).all();

  const existingIds = existing.results.map(image => image.id);

  if (
    imageIds.length !== existingIds.length ||
    existingIds.some(id => !imageIds.includes(id))
  ) {
    return json({ error: "Image list does not match vehicle images" }, 400);
  }

  const statements = imageIds.map((imageId, index) =>
    db.prepare(
      "UPDATE vehicle_images SET sort_order = ? WHERE id = ? AND vehicle_id = ?"
    ).bind(index, imageId, id)
  );

  if (statements.length > 0) {
    await db.batch(statements);
  }

  return json({
    success: true,
    image_ids: imageIds
  });
}
// Set a vehicle image as the main image
if (isImagesRoute && imageId !== null && method === "PATCH") {
  const image = await db.prepare(
    "SELECT id FROM vehicle_images WHERE id = ? AND vehicle_id = ?"
  ).bind(imageId, id).first();

  if (!image) {
    return json({ error: "Image not found" }, 404);
  }

  await db.batch([
    db.prepare(
      "UPDATE vehicle_images SET is_main = 0 WHERE vehicle_id = ?"
    ).bind(id),

    db.prepare(
      "UPDATE vehicle_images SET is_main = 1 WHERE id = ? AND vehicle_id = ?"
    ).bind(imageId, id)
  ]);

  return json({
    success: true,
    main_image_id: imageId
  });
}
    if (isImagesRoute && imageId !== null && method === "DELETE") {
      const image = await db.prepare(
        "SELECT * FROM vehicle_images WHERE id = ? AND vehicle_id = ?"
      ).bind(imageId, id).first();

      if (!image) {
        return json({ error: "Image not found" }, 404);
      }

      let imageKey;

      try {
        const imageUrl = new URL(image.image_url);

        if (imageUrl.origin !== new URL(IMAGE_BASE).origin) {
          return json({ error: "Invalid image location" }, 400);
        }

        imageKey = decodeURIComponent(
          imageUrl.pathname.replace(/^\/+/, "")
        );
      } catch {
        return json({ error: "Invalid image URL" }, 400);
      }

      const expectedPrefix =
        `${IMAGE_PREFIX}${vehicle.vehicle_code}/`;

      if (!imageKey.startsWith(expectedPrefix)) {
        return json({ error: "Image is outside the expected vehicle folder" }, 400);
      }

      // Delete the R2 object first
      await bucket.delete(imageKey);

      // Delete the D1 image record
      await db.prepare(
        "DELETE FROM vehicle_images WHERE id = ? AND vehicle_id = ?"
      ).bind(imageId, id).run();

      // Reset main image status
      await db.prepare(
        "UPDATE vehicle_images SET is_main = 0 WHERE vehicle_id = ?"
      ).bind(id).run();

      const nextMain = await db.prepare(
        "SELECT id FROM vehicle_images WHERE vehicle_id = ? ORDER BY sort_order, id LIMIT 1"
      ).bind(id).first();

      if (nextMain) {
        await db.prepare(
          "UPDATE vehicle_images SET is_main = 1 WHERE id = ? AND vehicle_id = ?"
        ).bind(nextMain.id, id).run();
      }

      return json({
        success: true,
        deleted_image_id: imageId,
        new_main_image_id: nextMain ? nextMain.id : null
      });
    }


    // Upload multiple images
    if (isImagesRoute && method === "POST") {
      const form = await request.formData();
      const files = form.getAll("files").filter(
        file => file && typeof file.arrayBuffer === "function"
      );

      if (!files.length || files.length > MAX_FILES) {
        return json({ error: "Upload between 1 and 20 images" }, 400);
      }

      for (const file of files) {
        if (!IMAGE_TYPES[file.type] ||
            file.size <= 0 ||
            file.size > MAX_IMAGE_SIZE) {
          return json({
            error: "Only JPEG, PNG, WebP and AVIF images up to 12 MB are accepted"
          }, 400);
        }
      }

      const existing = await db.prepare(
        "SELECT COUNT(*) AS total FROM vehicle_images WHERE vehicle_id = ?"
      ).bind(id).first();

      let order = Number(existing?.total || 0);
      const uploadedKeys = [];
      const uploadedRows = [];

      try {
        for (const file of files) {
          const extension = IMAGE_TYPES[file.type];
          const key =
            `${IMAGE_PREFIX}${vehicle.vehicle_code}/${crypto.randomUUID()}.${extension}`;



          await bucket.put(key, await file.arrayBuffer(), {
  httpMetadata: { contentType: file.type }
});

uploadedKeys.push(key);

const result = await db.prepare(
  `INSERT INTO vehicle_images
   (vehicle_id, image_url, is_main, sort_order)
   VALUES (?, ?, ?, ?)`
).bind(
  id,
  makeImageUrl(key, IMAGE_BASE),
  order === 0 ? 1 : 0,
  order
).run();

uploadedRows.push({
  id: result.meta.last_row_id,
  image_url: makeImageUrl(key, IMAGE_BASE),
  file_name: file.name,
  is_main: order === 0,
  sort_order: order
});

order++;

        }
      } catch (error) {
        for (const row of uploadedRows) {
          await db.prepare(
            "DELETE FROM vehicle_images WHERE id = ?"
          ).bind(row.id).run();
        }

        for (const key of uploadedKeys) {
          await bucket.delete(key);
        }

        throw error;
      }

      return json({ success: true, images: uploadedRows }, 201);
    }

    if (isImagesRoute) {
      return json({ error: "Method not allowed" }, 405);
    }

    // Vehicle details and images
    if (method === "GET") {
      const images = await db.prepare(
        "SELECT * FROM vehicle_images WHERE vehicle_id = ? ORDER BY sort_order, id"
      ).bind(id).all();

      return json({
        vehicle,
        images: images.results || []
      });
    }

    // Update vehicle
    if (method === "PATCH") {
      const data = await readJson(request);

      if (data.status !== undefined && !STATUSES.includes(data.status)) {
        return json({ error: "Invalid vehicle status" }, 400);
      }

      const fields = VEHICLE_FIELDS.filter(
        field => data[field] !== undefined
      );

      const finalStatus = data.status !== undefined ? data.status : vehicle.status;
      const finalPublished = data.is_published !== undefined
        ? Boolean(data.is_published)
        : Boolean(vehicle.is_published);
      const currentFeatured = Boolean(vehicle.is_featured);
      const isFeatured = finalStatus === "available" && finalPublished &&
        (data.is_featured !== undefined
          ? data.is_featured === true
          : currentFeatured);
      let featuredOrder = data.featured_order !== undefined
        ? data.featured_order
        : vehicle.featured_order;
      if (isFeatured && !currentFeatured && data.featured_order === undefined) {
        const nextOrder = await db.prepare(
          "SELECT COALESCE(MAX(sort_order), 0) + 1 AS next_order FROM homepage_featured_vehicles"
        ).first();
        featuredOrder = Number(nextOrder?.next_order || 1);
      }

      const featuredError = await validateFeaturedSelection(
        db, id, isFeatured, featuredOrder, finalStatus, finalPublished
      );
      if (featuredError) return json({ error: featuredError }, 400);

      if (fields.length) {
        const assignments = fields.map(field => `${field} = ?`).join(", ");
        const values = fields.map(field => {
          if (field === "is_published") return data[field] ? 1 : 0;
          return data[field];
        });

        await db.prepare(
          `UPDATE vehicles SET ${assignments},
           updated_at = CURRENT_TIMESTAMP WHERE id = ?`
        ).bind(...values, id).run();
      }

      if (data.is_featured !== undefined ||
          finalStatus !== "available" || !finalPublished) {
        await saveFeaturedSelection(db, id, isFeatured, featuredOrder);
      } else if (currentFeatured && data.featured_order !== undefined) {
        await saveFeaturedSelection(db, id, true, featuredOrder);
      }

      if (!fields.length && data.is_featured === undefined &&
          data.featured_order === undefined) {
        return json({ error: "No editable fields supplied" }, 400);
      }

      return json({ success: true, id });
    }

    // Delete vehicle and its images
    if (method === "DELETE") {
      const images = await db.prepare(
        "SELECT image_url FROM vehicle_images WHERE vehicle_id = ?"
      ).bind(id).all();

      await db.batch([
        db.prepare("DELETE FROM vehicle_images WHERE vehicle_id = ?").bind(id),
        db.prepare("DELETE FROM homepage_featured_vehicles WHERE vehicle_id = ?").bind(id),
        db.prepare("DELETE FROM vehicles WHERE id = ?").bind(id)
      ]);

      for (const image of images.results || []) {
        const key = imageKeyFromUrl(image.image_url, IMAGE_BASE, IMAGE_PREFIX);
        const expectedVehiclePrefix =
          `${IMAGE_PREFIX}${vehicle.vehicle_code}/`;

        if (key && key.startsWith(expectedVehiclePrefix)) {
          await bucket.delete(key);
        }
      }

      return json({ success: true, deleted_id: id });
    }
  }

  // Individual image operations
  const imageMatch = path.match(/^\/api\/images\/(\d+)$/);

  if (imageMatch) {
    const imageId = validId(imageMatch[1]);
    if (!imageId) return json({ error: "Invalid image ID" }, 400);

    const image = await db.prepare(
      "SELECT * FROM vehicle_images WHERE id = ?"
    ).bind(imageId).first();

    if (!image) return json({ error: "Image not found" }, 404);

    if (method === "PATCH") {
      const data = await readJson(request);
      const statements = [];

      if (data.is_main === true) {
        statements.push(
          db.prepare(
            "UPDATE vehicle_images SET is_main = 0 WHERE vehicle_id = ?"
          ).bind(image.vehicle_id)
        );

        statements.push(
          db.prepare(
            "UPDATE vehicle_images SET is_main = 1 WHERE id = ?"
          ).bind(imageId)
        );
      }

      if (data.sort_order !== undefined) {
        const sortOrder = Number(data.sort_order);

        if (!Number.isInteger(sortOrder) || sortOrder < 0) {
          return json({ error: "Invalid sort_order" }, 400);
        }

        statements.push(
          db.prepare(
            "UPDATE vehicle_images SET sort_order = ? WHERE id = ?"
          ).bind(sortOrder, imageId)
        );
      }

      if (!statements.length) {
        return json({ error: "No image changes supplied" }, 400);
      }

      await db.batch(statements);
      return json({ success: true });
    }

    if (method === "DELETE") {
      await db.prepare(
        "DELETE FROM vehicle_images WHERE id = ?"
      ).bind(imageId).run();

      const key = imageKeyFromUrl(image.image_url, IMAGE_BASE, IMAGE_PREFIX);
      if (key) await bucket.delete(key);

      if (image.is_main) {
        const next = await db.prepare(
          `SELECT id FROM vehicle_images
           WHERE vehicle_id = ?
           ORDER BY sort_order, id LIMIT 1`
        ).bind(image.vehicle_id).first();

        if (next) {
          await db.prepare(
            "UPDATE vehicle_images SET is_main = 1 WHERE id = ?"
          ).bind(next.id).run();
        }
      }

      return json({ success: true, deleted_image_id: imageId });
    }
  }

  return json({ error: "Not found" }, 404);
}

export default {
  async fetch(request, env) {
    try {
      return await handle(request, env);
    } catch (error) {
      console.error("Truck Finder API error:", error);

      const message = String(error?.message || "");

      if (message.includes("UNIQUE constraint failed")) {
        const contentSlugConflict = message.includes("site_content.content_type") || message.includes("site_content.slug");
        return json({ error: contentSlugConflict ? "This content URL slug is already in use" : "Vehicle code already exists" }, 409);
      }

      if (message.includes("Request body too large")) {
        return json({ error: message }, 413);
      }

      return json({ error: "Internal server error" }, 500);
    }
  }
};

// Rich-text description editor: authenticated image upload endpoint.
// GitHub-to-Cloudflare auto-deploy verification: 2026-11-18.
, ''), ',', ''), ' ', '') AS REAL) ASC, vehicles.updated_at DESC"
        : sort === "price_desc"
          ? " ORDER BY CAST(REPLACE(REPLACE(REPLACE(REPLACE(vehicles.price, 'USD', ''), '

    return json({
      vehicles: result.results || [],
      total: count?.total || 0,
      page,
      limit
    });
  }

  // Create vehicle
  if (path === "/api/vehicles" && method === "POST") {
    const data = await readJson(request);

    if (typeof data.vehicle_code !== "string" ||
        !data.vehicle_code.trim() ||
        typeof data.title !== "string" ||
        !data.title.trim() ||
        typeof data.category !== "string" ||
        !data.category.trim()) {
      return json({
        error: "Vehicle code, title and category are required"
      }, 400);
    }

    const status = data.status || "draft";
    if (!STATUSES.includes(status)) {
      return json({ error: "Invalid vehicle status" }, 400);
    }

    const isFeatured = data.is_featured === true;
    const isPublished = Boolean(data.is_published);
    const featuredOrder = data.featured_order === undefined ? 1 : data.featured_order;
    const featuredError = await validateFeaturedSelection(
      db, null, isFeatured, featuredOrder, status, isPublished
    );
    if (featuredError) return json({ error: featuredError }, 400);

    const fields = VEHICLE_FIELDS.filter(
      field => data[field] !== undefined
    );

    if (!fields.includes("status")) fields.push("status");
    if (!fields.includes("is_published")) fields.push("is_published");

    const values = fields.map(field => {
      if (field === "status") return status;
      if (field === "is_published") return data[field] ? 1 : 0;
      return data[field];
    });

    const result = await db.prepare(
      `INSERT INTO vehicles (${fields.join(", ")})
       VALUES (${fields.map(() => "?").join(", ")})`
    ).bind(...values).run();

    const newId = result.meta.last_row_id;
    await saveFeaturedSelection(db, newId, isFeatured, featuredOrder);

    return json({
      success: true,
      id: newId,
      vehicle_code: data.vehicle_code
    }, 201);
  }

  // Vehicle-specific routes
  const vehicleMatch = path.match(/^\/api\/vehicles\/(\d+)(?:\/(images|video)(?:\/(\d+))?)?$/);

  if (vehicleMatch) {
    const id = validId(vehicleMatch[1]);
    if (!id) return json({ error: "Invalid vehicle ID" }, 400);
    const imageId = vehicleMatch[3]
  ? Number(vehicleMatch[3])
  : null;

if (imageId !== null &&
    (!Number.isSafeInteger(imageId) || imageId <= 0)) {
  return json({ error: "Invalid image ID" }, 400);
}

    const isImagesRoute = vehicleMatch[2] === "images";
    const isVideoRoute = vehicleMatch[2] === "video";

    const vehicle = await db.prepare(
      "SELECT * FROM vehicles WHERE id = ?"
    ).bind(id).first();

    if (!vehicle) return json({ error: "Vehicle not found" }, 404);
    const featuredRecord = await db.prepare(
      "SELECT sort_order FROM homepage_featured_vehicles WHERE vehicle_id = ?"
    ).bind(id).first();
    vehicle.is_featured = Boolean(featuredRecord);
    vehicle.featured_order = Number(featuredRecord?.sort_order || 1);

    // Upload or replace a vehicle video in R2.
    if (isVideoRoute && method === "POST") {
      const form = await request.formData();
      const file = form.get("video");
      if (!file || typeof file.arrayBuffer !== "function" ||
          !VIDEO_TYPES[file.type] || file.size <= 0 ||
          file.size > MAX_VIDEO_SIZE) {
        return json({ error: "Upload one MP4, WebM or MOV video up to 100 MB" }, 400);
      }

      const extension = VIDEO_TYPES[file.type];
      const key = `${IMAGE_PREFIX}${vehicle.vehicle_code}/videos/${crypto.randomUUID()}.${extension}`;
      await bucket.put(key, await file.arrayBuffer(), {
        httpMetadata: { contentType: file.type }
      });

      const videoUrl = makeImageUrl(key, IMAGE_BASE);
      await db.prepare(
        "UPDATE vehicles SET video_url = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?"
      ).bind(videoUrl, id).run();

      const previousKey = imageKeyFromUrl(vehicle.video_url || "", IMAGE_BASE, IMAGE_PREFIX);
      if (previousKey && previousKey !== key) {
        await bucket.delete(previousKey);
      }

      return json({ success: true, video_url: videoUrl }, 201);
    }

    if (isVideoRoute && method === "DELETE") {
      const currentVideoUrl = String(vehicle.video_url || "").trim();
      if (!currentVideoUrl) {
        return json({ success: true, deleted: false, message: "No vehicle video was set" });
      }

      // Delete only an R2 object inside this vehicle's own video directory.
      // External URLs are left untouched; only the database reference is cleared.
      const videoKey = imageKeyFromUrl(currentVideoUrl, IMAGE_BASE, IMAGE_PREFIX);
      if (videoKey) {
        const expectedPrefix = `${IMAGE_PREFIX}${vehicle.vehicle_code}/videos/`;
        if (!videoKey.startsWith(expectedPrefix)) {
          return json({ error: "Video is outside the expected vehicle folder" }, 400);
        }
        await bucket.delete(videoKey);
      }

      await db.prepare(
        "UPDATE vehicles SET video_url = '', updated_at = CURRENT_TIMESTAMP WHERE id = ?"
      ).bind(id).run();

      return json({ success: true, deleted: true });
    }

    if (isVideoRoute) {
      return json({ error: "Method not allowed" }, 405);
    }

    // Delete a single vehicle image
    // Reorder vehicle images
if (isImagesRoute && imageId === null && method === "PATCH") {
  let body;

  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const imageIds = body.image_ids;

  if (
    !Array.isArray(imageIds) ||
    imageIds.some(id => !Number.isSafeInteger(id) || id <= 0) ||
    new Set(imageIds).size !== imageIds.length
  ) {
    return json({ error: "Invalid image ID list" }, 400);
  }

  const existing = await db.prepare(
    "SELECT id FROM vehicle_images WHERE vehicle_id = ? ORDER BY sort_order, id"
  ).bind(id).all();

  const existingIds = existing.results.map(image => image.id);

  if (
    imageIds.length !== existingIds.length ||
    existingIds.some(id => !imageIds.includes(id))
  ) {
    return json({ error: "Image list does not match vehicle images" }, 400);
  }

  const statements = imageIds.map((imageId, index) =>
    db.prepare(
      "UPDATE vehicle_images SET sort_order = ? WHERE id = ? AND vehicle_id = ?"
    ).bind(index, imageId, id)
  );

  if (statements.length > 0) {
    await db.batch(statements);
  }

  return json({
    success: true,
    image_ids: imageIds
  });
}
// Set a vehicle image as the main image
if (isImagesRoute && imageId !== null && method === "PATCH") {
  const image = await db.prepare(
    "SELECT id FROM vehicle_images WHERE id = ? AND vehicle_id = ?"
  ).bind(imageId, id).first();

  if (!image) {
    return json({ error: "Image not found" }, 404);
  }

  await db.batch([
    db.prepare(
      "UPDATE vehicle_images SET is_main = 0 WHERE vehicle_id = ?"
    ).bind(id),

    db.prepare(
      "UPDATE vehicle_images SET is_main = 1 WHERE id = ? AND vehicle_id = ?"
    ).bind(imageId, id)
  ]);

  return json({
    success: true,
    main_image_id: imageId
  });
}
    if (isImagesRoute && imageId !== null && method === "DELETE") {
      const image = await db.prepare(
        "SELECT * FROM vehicle_images WHERE id = ? AND vehicle_id = ?"
      ).bind(imageId, id).first();

      if (!image) {
        return json({ error: "Image not found" }, 404);
      }

      let imageKey;

      try {
        const imageUrl = new URL(image.image_url);

        if (imageUrl.origin !== new URL(IMAGE_BASE).origin) {
          return json({ error: "Invalid image location" }, 400);
        }

        imageKey = decodeURIComponent(
          imageUrl.pathname.replace(/^\/+/, "")
        );
      } catch {
        return json({ error: "Invalid image URL" }, 400);
      }

      const expectedPrefix =
        `${IMAGE_PREFIX}${vehicle.vehicle_code}/`;

      if (!imageKey.startsWith(expectedPrefix)) {
        return json({ error: "Image is outside the expected vehicle folder" }, 400);
      }

      // Delete the R2 object first
      await bucket.delete(imageKey);

      // Delete the D1 image record
      await db.prepare(
        "DELETE FROM vehicle_images WHERE id = ? AND vehicle_id = ?"
      ).bind(imageId, id).run();

      // Reset main image status
      await db.prepare(
        "UPDATE vehicle_images SET is_main = 0 WHERE vehicle_id = ?"
      ).bind(id).run();

      const nextMain = await db.prepare(
        "SELECT id FROM vehicle_images WHERE vehicle_id = ? ORDER BY sort_order, id LIMIT 1"
      ).bind(id).first();

      if (nextMain) {
        await db.prepare(
          "UPDATE vehicle_images SET is_main = 1 WHERE id = ? AND vehicle_id = ?"
        ).bind(nextMain.id, id).run();
      }

      return json({
        success: true,
        deleted_image_id: imageId,
        new_main_image_id: nextMain ? nextMain.id : null
      });
    }


    // Upload multiple images
    if (isImagesRoute && method === "POST") {
      const form = await request.formData();
      const files = form.getAll("files").filter(
        file => file && typeof file.arrayBuffer === "function"
      );

      if (!files.length || files.length > MAX_FILES) {
        return json({ error: "Upload between 1 and 20 images" }, 400);
      }

      for (const file of files) {
        if (!IMAGE_TYPES[file.type] ||
            file.size <= 0 ||
            file.size > MAX_IMAGE_SIZE) {
          return json({
            error: "Only JPEG, PNG, WebP and AVIF images up to 12 MB are accepted"
          }, 400);
        }
      }

      const existing = await db.prepare(
        "SELECT COUNT(*) AS total FROM vehicle_images WHERE vehicle_id = ?"
      ).bind(id).first();

      let order = Number(existing?.total || 0);
      const uploadedKeys = [];
      const uploadedRows = [];

      try {
        for (const file of files) {
          const extension = IMAGE_TYPES[file.type];
          const key =
            `${IMAGE_PREFIX}${vehicle.vehicle_code}/${crypto.randomUUID()}.${extension}`;



          await bucket.put(key, await file.arrayBuffer(), {
  httpMetadata: { contentType: file.type }
});

uploadedKeys.push(key);

const result = await db.prepare(
  `INSERT INTO vehicle_images
   (vehicle_id, image_url, is_main, sort_order)
   VALUES (?, ?, ?, ?)`
).bind(
  id,
  makeImageUrl(key, IMAGE_BASE),
  order === 0 ? 1 : 0,
  order
).run();

uploadedRows.push({
  id: result.meta.last_row_id,
  image_url: makeImageUrl(key, IMAGE_BASE),
  file_name: file.name,
  is_main: order === 0,
  sort_order: order
});

order++;

        }
      } catch (error) {
        for (const row of uploadedRows) {
          await db.prepare(
            "DELETE FROM vehicle_images WHERE id = ?"
          ).bind(row.id).run();
        }

        for (const key of uploadedKeys) {
          await bucket.delete(key);
        }

        throw error;
      }

      return json({ success: true, images: uploadedRows }, 201);
    }

    if (isImagesRoute) {
      return json({ error: "Method not allowed" }, 405);
    }

    // Vehicle details and images
    if (method === "GET") {
      const images = await db.prepare(
        "SELECT * FROM vehicle_images WHERE vehicle_id = ? ORDER BY sort_order, id"
      ).bind(id).all();

      return json({
        vehicle,
        images: images.results || []
      });
    }

    // Update vehicle
    if (method === "PATCH") {
      const data = await readJson(request);

      if (data.status !== undefined && !STATUSES.includes(data.status)) {
        return json({ error: "Invalid vehicle status" }, 400);
      }

      const fields = VEHICLE_FIELDS.filter(
        field => data[field] !== undefined
      );

      const finalStatus = data.status !== undefined ? data.status : vehicle.status;
      const finalPublished = data.is_published !== undefined
        ? Boolean(data.is_published)
        : Boolean(vehicle.is_published);
      const currentFeatured = Boolean(vehicle.is_featured);
      const isFeatured = finalStatus === "available" && finalPublished &&
        (data.is_featured !== undefined
          ? data.is_featured === true
          : currentFeatured);
      let featuredOrder = data.featured_order !== undefined
        ? data.featured_order
        : vehicle.featured_order;
      if (isFeatured && !currentFeatured && data.featured_order === undefined) {
        const nextOrder = await db.prepare(
          "SELECT COALESCE(MAX(sort_order), 0) + 1 AS next_order FROM homepage_featured_vehicles"
        ).first();
        featuredOrder = Number(nextOrder?.next_order || 1);
      }

      const featuredError = await validateFeaturedSelection(
        db, id, isFeatured, featuredOrder, finalStatus, finalPublished
      );
      if (featuredError) return json({ error: featuredError }, 400);

      if (fields.length) {
        const assignments = fields.map(field => `${field} = ?`).join(", ");
        const values = fields.map(field => {
          if (field === "is_published") return data[field] ? 1 : 0;
          return data[field];
        });

        await db.prepare(
          `UPDATE vehicles SET ${assignments},
           updated_at = CURRENT_TIMESTAMP WHERE id = ?`
        ).bind(...values, id).run();
      }

      if (data.is_featured !== undefined ||
          finalStatus !== "available" || !finalPublished) {
        await saveFeaturedSelection(db, id, isFeatured, featuredOrder);
      } else if (currentFeatured && data.featured_order !== undefined) {
        await saveFeaturedSelection(db, id, true, featuredOrder);
      }

      if (!fields.length && data.is_featured === undefined &&
          data.featured_order === undefined) {
        return json({ error: "No editable fields supplied" }, 400);
      }

      return json({ success: true, id });
    }

    // Delete vehicle and its images
    if (method === "DELETE") {
      const images = await db.prepare(
        "SELECT image_url FROM vehicle_images WHERE vehicle_id = ?"
      ).bind(id).all();

      await db.batch([
        db.prepare("DELETE FROM vehicle_images WHERE vehicle_id = ?").bind(id),
        db.prepare("DELETE FROM homepage_featured_vehicles WHERE vehicle_id = ?").bind(id),
        db.prepare("DELETE FROM vehicles WHERE id = ?").bind(id)
      ]);

      for (const image of images.results || []) {
        const key = imageKeyFromUrl(image.image_url, IMAGE_BASE, IMAGE_PREFIX);
        const expectedVehiclePrefix =
          `${IMAGE_PREFIX}${vehicle.vehicle_code}/`;

        if (key && key.startsWith(expectedVehiclePrefix)) {
          await bucket.delete(key);
        }
      }

      return json({ success: true, deleted_id: id });
    }
  }

  // Individual image operations
  const imageMatch = path.match(/^\/api\/images\/(\d+)$/);

  if (imageMatch) {
    const imageId = validId(imageMatch[1]);
    if (!imageId) return json({ error: "Invalid image ID" }, 400);

    const image = await db.prepare(
      "SELECT * FROM vehicle_images WHERE id = ?"
    ).bind(imageId).first();

    if (!image) return json({ error: "Image not found" }, 404);

    if (method === "PATCH") {
      const data = await readJson(request);
      const statements = [];

      if (data.is_main === true) {
        statements.push(
          db.prepare(
            "UPDATE vehicle_images SET is_main = 0 WHERE vehicle_id = ?"
          ).bind(image.vehicle_id)
        );

        statements.push(
          db.prepare(
            "UPDATE vehicle_images SET is_main = 1 WHERE id = ?"
          ).bind(imageId)
        );
      }

      if (data.sort_order !== undefined) {
        const sortOrder = Number(data.sort_order);

        if (!Number.isInteger(sortOrder) || sortOrder < 0) {
          return json({ error: "Invalid sort_order" }, 400);
        }

        statements.push(
          db.prepare(
            "UPDATE vehicle_images SET sort_order = ? WHERE id = ?"
          ).bind(sortOrder, imageId)
        );
      }

      if (!statements.length) {
        return json({ error: "No image changes supplied" }, 400);
      }

      await db.batch(statements);
      return json({ success: true });
    }

    if (method === "DELETE") {
      await db.prepare(
        "DELETE FROM vehicle_images WHERE id = ?"
      ).bind(imageId).run();

      const key = imageKeyFromUrl(image.image_url, IMAGE_BASE, IMAGE_PREFIX);
      if (key) await bucket.delete(key);

      if (image.is_main) {
        const next = await db.prepare(
          `SELECT id FROM vehicle_images
           WHERE vehicle_id = ?
           ORDER BY sort_order, id LIMIT 1`
        ).bind(image.vehicle_id).first();

        if (next) {
          await db.prepare(
            "UPDATE vehicle_images SET is_main = 1 WHERE id = ?"
          ).bind(next.id).run();
        }
      }

      return json({ success: true, deleted_image_id: imageId });
    }
  }

  return json({ error: "Not found" }, 404);
}

export default {
  async fetch(request, env) {
    try {
      return await handle(request, env);
    } catch (error) {
      console.error("Truck Finder API error:", error);

      const message = String(error?.message || "");

      if (message.includes("UNIQUE constraint failed")) {
        const contentSlugConflict = message.includes("site_content.content_type") || message.includes("site_content.slug");
        return json({ error: contentSlugConflict ? "This content URL slug is already in use" : "Vehicle code already exists" }, 409);
      }

      if (message.includes("Request body too large")) {
        return json({ error: message }, 413);
      }

      return json({ error: "Internal server error" }, 500);
    }
  }
};

// Rich-text description editor: authenticated image upload endpoint.
// GitHub-to-Cloudflare auto-deploy verification: 2026-11-18.
, ''), ',', ''), ' ', '') AS REAL) DESC, vehicles.updated_at DESC"
          : " ORDER BY vehicles.updated_at DESC") +
      " LIMIT ? OFFSET ?"
    ).bind(...params, limit, offset).all();

    return json({
      vehicles: result.results || [],
      total: count?.total || 0,
      page,
      limit
    });
  }

  // Create vehicle
  if (path === "/api/vehicles" && method === "POST") {
    const data = await readJson(request);

    if (typeof data.vehicle_code !== "string" ||
        !data.vehicle_code.trim() ||
        typeof data.title !== "string" ||
        !data.title.trim() ||
        typeof data.category !== "string" ||
        !data.category.trim()) {
      return json({
        error: "Vehicle code, title and category are required"
      }, 400);
    }

    const status = data.status || "draft";
    if (!STATUSES.includes(status)) {
      return json({ error: "Invalid vehicle status" }, 400);
    }

    const isFeatured = data.is_featured === true;
    const isPublished = Boolean(data.is_published);
    const featuredOrder = data.featured_order === undefined ? 1 : data.featured_order;
    const featuredError = await validateFeaturedSelection(
      db, null, isFeatured, featuredOrder, status, isPublished
    );
    if (featuredError) return json({ error: featuredError }, 400);

    const fields = VEHICLE_FIELDS.filter(
      field => data[field] !== undefined
    );

    if (!fields.includes("status")) fields.push("status");
    if (!fields.includes("is_published")) fields.push("is_published");

    const values = fields.map(field => {
      if (field === "status") return status;
      if (field === "is_published") return data[field] ? 1 : 0;
      return data[field];
    });

    const result = await db.prepare(
      `INSERT INTO vehicles (${fields.join(", ")})
       VALUES (${fields.map(() => "?").join(", ")})`
    ).bind(...values).run();

    const newId = result.meta.last_row_id;
    await saveFeaturedSelection(db, newId, isFeatured, featuredOrder);

    return json({
      success: true,
      id: newId,
      vehicle_code: data.vehicle_code
    }, 201);
  }

  // Vehicle-specific routes
  const vehicleMatch = path.match(/^\/api\/vehicles\/(\d+)(?:\/(images|video)(?:\/(\d+))?)?$/);

  if (vehicleMatch) {
    const id = validId(vehicleMatch[1]);
    if (!id) return json({ error: "Invalid vehicle ID" }, 400);
    const imageId = vehicleMatch[3]
  ? Number(vehicleMatch[3])
  : null;

if (imageId !== null &&
    (!Number.isSafeInteger(imageId) || imageId <= 0)) {
  return json({ error: "Invalid image ID" }, 400);
}

    const isImagesRoute = vehicleMatch[2] === "images";
    const isVideoRoute = vehicleMatch[2] === "video";

    const vehicle = await db.prepare(
      "SELECT * FROM vehicles WHERE id = ?"
    ).bind(id).first();

    if (!vehicle) return json({ error: "Vehicle not found" }, 404);
    const featuredRecord = await db.prepare(
      "SELECT sort_order FROM homepage_featured_vehicles WHERE vehicle_id = ?"
    ).bind(id).first();
    vehicle.is_featured = Boolean(featuredRecord);
    vehicle.featured_order = Number(featuredRecord?.sort_order || 1);

    // Upload or replace a vehicle video in R2.
    if (isVideoRoute && method === "POST") {
      const form = await request.formData();
      const file = form.get("video");
      if (!file || typeof file.arrayBuffer !== "function" ||
          !VIDEO_TYPES[file.type] || file.size <= 0 ||
          file.size > MAX_VIDEO_SIZE) {
        return json({ error: "Upload one MP4, WebM or MOV video up to 100 MB" }, 400);
      }

      const extension = VIDEO_TYPES[file.type];
      const key = `${IMAGE_PREFIX}${vehicle.vehicle_code}/videos/${crypto.randomUUID()}.${extension}`;
      await bucket.put(key, await file.arrayBuffer(), {
        httpMetadata: { contentType: file.type }
      });

      const videoUrl = makeImageUrl(key, IMAGE_BASE);
      await db.prepare(
        "UPDATE vehicles SET video_url = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?"
      ).bind(videoUrl, id).run();

      const previousKey = imageKeyFromUrl(vehicle.video_url || "", IMAGE_BASE, IMAGE_PREFIX);
      if (previousKey && previousKey !== key) {
        await bucket.delete(previousKey);
      }

      return json({ success: true, video_url: videoUrl }, 201);
    }

    if (isVideoRoute && method === "DELETE") {
      const currentVideoUrl = String(vehicle.video_url || "").trim();
      if (!currentVideoUrl) {
        return json({ success: true, deleted: false, message: "No vehicle video was set" });
      }

      // Delete only an R2 object inside this vehicle's own video directory.
      // External URLs are left untouched; only the database reference is cleared.
      const videoKey = imageKeyFromUrl(currentVideoUrl, IMAGE_BASE, IMAGE_PREFIX);
      if (videoKey) {
        const expectedPrefix = `${IMAGE_PREFIX}${vehicle.vehicle_code}/videos/`;
        if (!videoKey.startsWith(expectedPrefix)) {
          return json({ error: "Video is outside the expected vehicle folder" }, 400);
        }
        await bucket.delete(videoKey);
      }

      await db.prepare(
        "UPDATE vehicles SET video_url = '', updated_at = CURRENT_TIMESTAMP WHERE id = ?"
      ).bind(id).run();

      return json({ success: true, deleted: true });
    }

    if (isVideoRoute) {
      return json({ error: "Method not allowed" }, 405);
    }

    // Delete a single vehicle image
    // Reorder vehicle images
if (isImagesRoute && imageId === null && method === "PATCH") {
  let body;

  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const imageIds = body.image_ids;

  if (
    !Array.isArray(imageIds) ||
    imageIds.some(id => !Number.isSafeInteger(id) || id <= 0) ||
    new Set(imageIds).size !== imageIds.length
  ) {
    return json({ error: "Invalid image ID list" }, 400);
  }

  const existing = await db.prepare(
    "SELECT id FROM vehicle_images WHERE vehicle_id = ? ORDER BY sort_order, id"
  ).bind(id).all();

  const existingIds = existing.results.map(image => image.id);

  if (
    imageIds.length !== existingIds.length ||
    existingIds.some(id => !imageIds.includes(id))
  ) {
    return json({ error: "Image list does not match vehicle images" }, 400);
  }

  const statements = imageIds.map((imageId, index) =>
    db.prepare(
      "UPDATE vehicle_images SET sort_order = ? WHERE id = ? AND vehicle_id = ?"
    ).bind(index, imageId, id)
  );

  if (statements.length > 0) {
    await db.batch(statements);
  }

  return json({
    success: true,
    image_ids: imageIds
  });
}
// Set a vehicle image as the main image
if (isImagesRoute && imageId !== null && method === "PATCH") {
  const image = await db.prepare(
    "SELECT id FROM vehicle_images WHERE id = ? AND vehicle_id = ?"
  ).bind(imageId, id).first();

  if (!image) {
    return json({ error: "Image not found" }, 404);
  }

  await db.batch([
    db.prepare(
      "UPDATE vehicle_images SET is_main = 0 WHERE vehicle_id = ?"
    ).bind(id),

    db.prepare(
      "UPDATE vehicle_images SET is_main = 1 WHERE id = ? AND vehicle_id = ?"
    ).bind(imageId, id)
  ]);

  return json({
    success: true,
    main_image_id: imageId
  });
}
    if (isImagesRoute && imageId !== null && method === "DELETE") {
      const image = await db.prepare(
        "SELECT * FROM vehicle_images WHERE id = ? AND vehicle_id = ?"
      ).bind(imageId, id).first();

      if (!image) {
        return json({ error: "Image not found" }, 404);
      }

      let imageKey;

      try {
        const imageUrl = new URL(image.image_url);

        if (imageUrl.origin !== new URL(IMAGE_BASE).origin) {
          return json({ error: "Invalid image location" }, 400);
        }

        imageKey = decodeURIComponent(
          imageUrl.pathname.replace(/^\/+/, "")
        );
      } catch {
        return json({ error: "Invalid image URL" }, 400);
      }

      const expectedPrefix =
        `${IMAGE_PREFIX}${vehicle.vehicle_code}/`;

      if (!imageKey.startsWith(expectedPrefix)) {
        return json({ error: "Image is outside the expected vehicle folder" }, 400);
      }

      // Delete the R2 object first
      await bucket.delete(imageKey);

      // Delete the D1 image record
      await db.prepare(
        "DELETE FROM vehicle_images WHERE id = ? AND vehicle_id = ?"
      ).bind(imageId, id).run();

      // Reset main image status
      await db.prepare(
        "UPDATE vehicle_images SET is_main = 0 WHERE vehicle_id = ?"
      ).bind(id).run();

      const nextMain = await db.prepare(
        "SELECT id FROM vehicle_images WHERE vehicle_id = ? ORDER BY sort_order, id LIMIT 1"
      ).bind(id).first();

      if (nextMain) {
        await db.prepare(
          "UPDATE vehicle_images SET is_main = 1 WHERE id = ? AND vehicle_id = ?"
        ).bind(nextMain.id, id).run();
      }

      return json({
        success: true,
        deleted_image_id: imageId,
        new_main_image_id: nextMain ? nextMain.id : null
      });
    }


    // Upload multiple images
    if (isImagesRoute && method === "POST") {
      const form = await request.formData();
      const files = form.getAll("files").filter(
        file => file && typeof file.arrayBuffer === "function"
      );

      if (!files.length || files.length > MAX_FILES) {
        return json({ error: "Upload between 1 and 20 images" }, 400);
      }

      for (const file of files) {
        if (!IMAGE_TYPES[file.type] ||
            file.size <= 0 ||
            file.size > MAX_IMAGE_SIZE) {
          return json({
            error: "Only JPEG, PNG, WebP and AVIF images up to 12 MB are accepted"
          }, 400);
        }
      }

      const existing = await db.prepare(
        "SELECT COUNT(*) AS total FROM vehicle_images WHERE vehicle_id = ?"
      ).bind(id).first();

      let order = Number(existing?.total || 0);
      const uploadedKeys = [];
      const uploadedRows = [];

      try {
        for (const file of files) {
          const extension = IMAGE_TYPES[file.type];
          const key =
            `${IMAGE_PREFIX}${vehicle.vehicle_code}/${crypto.randomUUID()}.${extension}`;



          await bucket.put(key, await file.arrayBuffer(), {
  httpMetadata: { contentType: file.type }
});

uploadedKeys.push(key);

const result = await db.prepare(
  `INSERT INTO vehicle_images
   (vehicle_id, image_url, is_main, sort_order)
   VALUES (?, ?, ?, ?)`
).bind(
  id,
  makeImageUrl(key, IMAGE_BASE),
  order === 0 ? 1 : 0,
  order
).run();

uploadedRows.push({
  id: result.meta.last_row_id,
  image_url: makeImageUrl(key, IMAGE_BASE),
  file_name: file.name,
  is_main: order === 0,
  sort_order: order
});

order++;

        }
      } catch (error) {
        for (const row of uploadedRows) {
          await db.prepare(
            "DELETE FROM vehicle_images WHERE id = ?"
          ).bind(row.id).run();
        }

        for (const key of uploadedKeys) {
          await bucket.delete(key);
        }

        throw error;
      }

      return json({ success: true, images: uploadedRows }, 201);
    }

    if (isImagesRoute) {
      return json({ error: "Method not allowed" }, 405);
    }

    // Vehicle details and images
    if (method === "GET") {
      const images = await db.prepare(
        "SELECT * FROM vehicle_images WHERE vehicle_id = ? ORDER BY sort_order, id"
      ).bind(id).all();

      return json({
        vehicle,
        images: images.results || []
      });
    }

    // Update vehicle
    if (method === "PATCH") {
      const data = await readJson(request);

      if (data.status !== undefined && !STATUSES.includes(data.status)) {
        return json({ error: "Invalid vehicle status" }, 400);
      }

      const fields = VEHICLE_FIELDS.filter(
        field => data[field] !== undefined
      );

      const finalStatus = data.status !== undefined ? data.status : vehicle.status;
      const finalPublished = data.is_published !== undefined
        ? Boolean(data.is_published)
        : Boolean(vehicle.is_published);
      const currentFeatured = Boolean(vehicle.is_featured);
      const isFeatured = finalStatus === "available" && finalPublished &&
        (data.is_featured !== undefined
          ? data.is_featured === true
          : currentFeatured);
      let featuredOrder = data.featured_order !== undefined
        ? data.featured_order
        : vehicle.featured_order;
      if (isFeatured && !currentFeatured && data.featured_order === undefined) {
        const nextOrder = await db.prepare(
          "SELECT COALESCE(MAX(sort_order), 0) + 1 AS next_order FROM homepage_featured_vehicles"
        ).first();
        featuredOrder = Number(nextOrder?.next_order || 1);
      }

      const featuredError = await validateFeaturedSelection(
        db, id, isFeatured, featuredOrder, finalStatus, finalPublished
      );
      if (featuredError) return json({ error: featuredError }, 400);

      if (fields.length) {
        const assignments = fields.map(field => `${field} = ?`).join(", ");
        const values = fields.map(field => {
          if (field === "is_published") return data[field] ? 1 : 0;
          return data[field];
        });

        await db.prepare(
          `UPDATE vehicles SET ${assignments},
           updated_at = CURRENT_TIMESTAMP WHERE id = ?`
        ).bind(...values, id).run();
      }

      if (data.is_featured !== undefined ||
          finalStatus !== "available" || !finalPublished) {
        await saveFeaturedSelection(db, id, isFeatured, featuredOrder);
      } else if (currentFeatured && data.featured_order !== undefined) {
        await saveFeaturedSelection(db, id, true, featuredOrder);
      }

      if (!fields.length && data.is_featured === undefined &&
          data.featured_order === undefined) {
        return json({ error: "No editable fields supplied" }, 400);
      }

      return json({ success: true, id });
    }

    // Delete vehicle and its images
    if (method === "DELETE") {
      const images = await db.prepare(
        "SELECT image_url FROM vehicle_images WHERE vehicle_id = ?"
      ).bind(id).all();

      await db.batch([
        db.prepare("DELETE FROM vehicle_images WHERE vehicle_id = ?").bind(id),
        db.prepare("DELETE FROM homepage_featured_vehicles WHERE vehicle_id = ?").bind(id),
        db.prepare("DELETE FROM vehicles WHERE id = ?").bind(id)
      ]);

      for (const image of images.results || []) {
        const key = imageKeyFromUrl(image.image_url, IMAGE_BASE, IMAGE_PREFIX);
        const expectedVehiclePrefix =
          `${IMAGE_PREFIX}${vehicle.vehicle_code}/`;

        if (key && key.startsWith(expectedVehiclePrefix)) {
          await bucket.delete(key);
        }
      }

      return json({ success: true, deleted_id: id });
    }
  }

  // Individual image operations
  const imageMatch = path.match(/^\/api\/images\/(\d+)$/);

  if (imageMatch) {
    const imageId = validId(imageMatch[1]);
    if (!imageId) return json({ error: "Invalid image ID" }, 400);

    const image = await db.prepare(
      "SELECT * FROM vehicle_images WHERE id = ?"
    ).bind(imageId).first();

    if (!image) return json({ error: "Image not found" }, 404);

    if (method === "PATCH") {
      const data = await readJson(request);
      const statements = [];

      if (data.is_main === true) {
        statements.push(
          db.prepare(
            "UPDATE vehicle_images SET is_main = 0 WHERE vehicle_id = ?"
          ).bind(image.vehicle_id)
        );

        statements.push(
          db.prepare(
            "UPDATE vehicle_images SET is_main = 1 WHERE id = ?"
          ).bind(imageId)
        );
      }

      if (data.sort_order !== undefined) {
        const sortOrder = Number(data.sort_order);

        if (!Number.isInteger(sortOrder) || sortOrder < 0) {
          return json({ error: "Invalid sort_order" }, 400);
        }

        statements.push(
          db.prepare(
            "UPDATE vehicle_images SET sort_order = ? WHERE id = ?"
          ).bind(sortOrder, imageId)
        );
      }

      if (!statements.length) {
        return json({ error: "No image changes supplied" }, 400);
      }

      await db.batch(statements);
      return json({ success: true });
    }

    if (method === "DELETE") {
      await db.prepare(
        "DELETE FROM vehicle_images WHERE id = ?"
      ).bind(imageId).run();

      const key = imageKeyFromUrl(image.image_url, IMAGE_BASE, IMAGE_PREFIX);
      if (key) await bucket.delete(key);

      if (image.is_main) {
        const next = await db.prepare(
          `SELECT id FROM vehicle_images
           WHERE vehicle_id = ?
           ORDER BY sort_order, id LIMIT 1`
        ).bind(image.vehicle_id).first();

        if (next) {
          await db.prepare(
            "UPDATE vehicle_images SET is_main = 1 WHERE id = ?"
          ).bind(next.id).run();
        }
      }

      return json({ success: true, deleted_image_id: imageId });
    }
  }

  return json({ error: "Not found" }, 404);
}

export default {
  async fetch(request, env) {
    try {
      return await handle(request, env);
    } catch (error) {
      console.error("Truck Finder API error:", error);

      const message = String(error?.message || "");

      if (message.includes("UNIQUE constraint failed")) {
        const contentSlugConflict = message.includes("site_content.content_type") || message.includes("site_content.slug");
        return json({ error: contentSlugConflict ? "This content URL slug is already in use" : "Vehicle code already exists" }, 409);
      }

      if (message.includes("Request body too large")) {
        return json({ error: message }, 413);
      }

      return json({ error: "Internal server error" }, 500);
    }
  }
};

// Rich-text description editor: authenticated image upload endpoint.
// GitHub-to-Cloudflare auto-deploy verification: 2026-11-18.
