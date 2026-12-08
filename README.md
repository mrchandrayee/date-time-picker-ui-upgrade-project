# Date & Time Picker UI Upgrade

Runnable recreation of the uploaded video **“Date & Time Picker UI Upgrade — HTML | CSS | JS”**.

## Included UI
- Basic native date-and-time input.
- Premium custom date/time picker.
- Purple outlined date/time trigger with floating label.
- Month and year selectors with previous/next month navigation.
- 6-row calendar grid, selected date and today marker.
- Hour, minute and AM/PM selection.
- Today, Now and Done actions.
- Click outside or press Escape to close the popup.
- Responsive layout.

The premium picker opens initially with **Aug 04, 2026 — 06:00 PM**, matching the video preview.

## Run locally
No build step or package installation required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
date-time-picker-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Readable source snippets from the video

The visible HTML panel includes this premium input structure:

```html
<div class="premium-input">
  <i class="fa-regular fa-calendar"></i>
  <span>Aug 04, 2026</span>
  <span class="divider"></span>
  <i class="fa-regular fa-clock"></i>
  <span>06 : 00 PM</span>
  <button class="nav-btn">
    <i class="fa-solid fa-chevron-left"></i>
  </button>
</div>
```

The visible CSS panel includes:

```css
.premium-input {
  display: flex;
  align-items: center;
  gap: 20px;
  height: 64px;
  padding: 0 20px;
  border: 2px solid #6c4cff;
  border-radius: 18px;
  box-shadow: 0 12px 35px rgba(108,76,255,.12);
  transition: .35s;
}

.premium-input:hover {
  box-shadow: 0 18px 45px rgba(108,76,255,.18);
}
```

The visible JavaScript panel shows the date/time summary and popup toggle approach:

```javascript
const today = new Date();
selectedDate.textContent = today.toLocaleDateString("en-US");
selectedTime.textContent =
  `${hour.value}:${minute.value} ${ampm.value}`;

pickerInput.onclick = () => {
  pickerPopup.classList.toggle("show");
};
doneBtn.onclick = () => {
  pickerPopup.classList.remove("show");
};
```

These are readable fragments from the displayed code panels. The rest has been implemented as working code rather than claimed as verbatim extraction.

## Source fidelity
The uploaded editor panels are visible but small. This project preserves the visible design, labels,
default date/time and legible code patterns. It is a functional reconstruction, not a byte-for-byte
copy of the original creator's complete source.
