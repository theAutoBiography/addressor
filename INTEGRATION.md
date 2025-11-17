# Addressor Integration Guide

Add building-level address auto-fill to your website in under 5 minutes!

## Quick Start (CDN)

### 1. Include the Script

Add this to your HTML `<head>` or before `</body>`:

```html
<!-- Via jsDelivr CDN (GitHub) -->
<script src="https://cdn.jsdelivr.net/gh/theAutoBiography/addressor@main/js/address-codes.js"></script>

<!-- OR via unpkg (if published to npm) -->
<script src="https://unpkg.com/addressor/js/address-codes.js"></script>
```

### 2. Add a Button

```html
<button onclick="autoFillAddress()">📍 Auto-fill My Address</button>
```

### 3. Implement Auto-fill

```javascript
async function autoFillAddress() {
  try {
    // Auto-detect building using GPS
    const result = await AddressCodes.detectMyBuilding();

    if (result.found && result.building) {
      const b = result.building;

      // Fill your form fields
      document.getElementById('building').value = b.building_name;
      document.getElementById('street').value = b.street;
      document.getElementById('area').value = b.area;
      document.getElementById('city').value = b.city;
      document.getElementById('pincode').value = b.pincode;
      document.getElementById('state').value = b.state;

      alert('✓ Address filled!');
    } else {
      alert('No building found. Please enter manually.');
    }
  } catch (error) {
    alert('Error: ' + error.message);
  }
}
```

## Full Example

```html
<!DOCTYPE html>
<html>
<head>
  <title>Checkout</title>
</head>
<body>
  <h1>Delivery Address</h1>

  <!-- Quick fill -->
  <button onclick="autoFillAddress()">📍 Auto-detect My Building</button>
  <p>OR enter code: <input id="code" placeholder="e.g., PU592">
     <button onclick="lookupCode()">Find</button></p>

  <!-- Form -->
  <form>
    <input id="building" placeholder="Building name">
    <input id="street" placeholder="Street">
    <input id="area" placeholder="Area">
    <input id="city" placeholder="City">
    <input id="pincode" placeholder="Pincode">
    <input id="state" placeholder="State">
    <button type="submit">Place Order</button>
  </form>

  <!-- Include Addressor -->
  <script src="https://cdn.jsdelivr.net/gh/theAutoBiography/addressor@main/js/address-codes.js"></script>

  <script>
    // Auto-detect
    async function autoFillAddress() {
      const result = await AddressCodes.detectMyBuilding();
      if (result.found) fillForm(result.building);
    }

    // Manual lookup
    function lookupCode() {
      const code = document.getElementById('code').value;
      const building = AddressCodes.lookup(code);
      if (building) fillForm(building);
    }

    // Fill form helper
    function fillForm(b) {
      document.getElementById('building').value = b.building_name;
      document.getElementById('street').value = b.street || '';
      document.getElementById('area').value = b.area;
      document.getElementById('city').value = b.city;
      document.getElementById('pincode').value = b.pincode;
      document.getElementById('state').value = b.state;
    }
  </script>
</body>
</html>
```

## API Reference

### Initialize (automatic)

The library auto-initializes when loaded. Data is fetched from CDN.

### Methods

#### `AddressCodes.detectMyBuilding()`

Auto-detect user's building using geolocation.

```javascript
const result = await AddressCodes.detectMyBuilding();

// Success with single building
{
  found: true,
  building: {
    code: "PU592",
    building_name: "Purva Riviera",
    street: "Marathahalli Bridge",
    area: "Marathahalli",
    city: "Bangalore",
    pincode: "560102",
    state: "Karnataka",
    lat: 12.9592,
    lng: 77.7156,
    distance: 25  // meters
  },
  alternatives: []  // if multiple buildings found
}

// Not found
{
  found: false,
  message: "No buildings found nearby",
  location: { latitude, longitude, accuracy }
}
```

#### `AddressCodes.lookup(code)`

Lookup building by code.

```javascript
const building = AddressCodes.lookup('PU592');

// Returns building object or null
{
  code: "PU592",
  building_name: "Purva Riviera",
  ...
}
```

#### `AddressCodes.search(query)`

Search buildings by name or area.

```javascript
const results = AddressCodes.search('marathahalli');

// Returns array of matching buildings
[
  { code: "PU592", building_name: "Purva Riviera", ... },
  { code: "SG956", building_name: "Salarpuria Sattva Greenage", ... }
]
```

#### `AddressCodes.findNearby(lat, lng, radius)`

Find buildings near coordinates.

```javascript
const nearby = AddressCodes.findNearby(12.9592, 77.7156, 100);

// Returns array with distance
[
  {
    code: "PU592",
    building_name: "Purva Riviera",
    distance: 15,  // meters
    confidence: 0.95
  }
]
```

#### `AddressCodes.formatAddress(building)`

Format building as readable address string.

```javascript
const address = AddressCodes.formatAddress(building);
// "Purva Riviera, Marathahalli Bridge, Marathahalli, Bangalore - 560102, Karnataka"
```

## WordPress Plugin

```php
// functions.php
function addressor_enqueue() {
  wp_enqueue_script('addressor',
    'https://cdn.jsdelivr.net/gh/theAutoBiography/addressor@main/js/address-codes.js',
    [], null, true);
}
add_action('wp_enqueue_scripts', 'addressor_enqueue');
```

## Shopify Integration

```liquid
<!-- In checkout template -->
<script src="https://cdn.jsdelivr.net/gh/theAutoBiography/addressor@main/js/address-codes.js"></script>

<button onclick="autoFillShopify()">📍 Auto-fill Address</button>

<script>
async function autoFillShopify() {
  const result = await AddressCodes.detectMyBuilding();
  if (result.found) {
    const b = result.building;
    document.querySelector('[name="checkout[shipping_address][address1]"]').value = b.building_name;
    document.querySelector('[name="checkout[shipping_address][address2]"]').value = b.street;
    document.querySelector('[name="checkout[shipping_address][city]"]').value = b.city;
    document.querySelector('[name="checkout[shipping_address][zip]"]').value = b.pincode;
  }
}
</script>
```

## React/Next.js

```jsx
import { useEffect, useState } from 'react';

function AddressForm() {
  const [AddressCodes, setAddressCodes] = useState(null);

  useEffect(() => {
    // Load script dynamically
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/gh/theAutoBiography/addressor@main/js/address-codes.js';
    script.onload = () => setAddressCodes(window.AddressCodes);
    document.body.appendChild(script);
  }, []);

  const autoFill = async () => {
    if (!AddressCodes) return;
    const result = await AddressCodes.detectMyBuilding();
    if (result.found) {
      // Update state with building data
      setFormData(result.building);
    }
  };

  return (
    <button onClick={autoFill}>Auto-fill Address</button>
  );
}
```

## CDN Options

### 1. jsDelivr (GitHub)
```html
<script src="https://cdn.jsdelivr.net/gh/theAutoBiography/addressor@main/js/address-codes.js"></script>
```

**Pros**: Free, fast, auto-updates with GitHub
**Cons**: None

### 2. GitHub Pages
```html
<script src="https://theautobiography.github.io/addressor/js/address-codes.js"></script>
```

**Pros**: Direct from your repo
**Cons**: Requires GitHub Pages enabled

### 3. Cloudflare Pages / Netlify
```html
<script src="https://addressor.pages.dev/js/address-codes.js"></script>
```

**Pros**: Ultra-fast, global CDN
**Cons**: Requires deployment

## Browser Support

- ✅ Chrome 50+
- ✅ Firefox 50+
- ✅ Safari 10+
- ✅ Edge 14+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- **File Size**: ~15KB (uncompressed)
- **Data Size**: ~8KB (16 buildings, will grow)
- **Load Time**: < 100ms on 3G
- **No dependencies**: Pure JavaScript

## Privacy & Security

- ✅ No tracking or analytics
- ✅ No data sent to servers
- ✅ Location data never leaves the browser
- ✅ No cookies
- ✅ GDPR compliant

## Troubleshooting

### "AddressCodes is not defined"
Wait for script to load:
```javascript
window.addEventListener('DOMContentLoaded', async () => {
  await AddressCodes.init();
  // Now you can use it
});
```

### Location permission denied
Fallback to manual code entry:
```javascript
try {
  const result = await AddressCodes.detectMyBuilding();
} catch (error) {
  // Show manual code input
  document.getElementById('manualCodeInput').style.display = 'block';
}
```

### Building not found
Register new buildings at: [addressor.github.io/register](https://theautobiography.github.io/addressor/register.html)

## Support

- 📖 Docs: [github.com/theAutoBiography/addressor](https://github.com/theAutoBiography/addressor)
- 🐛 Issues: [github.com/theAutoBiography/addressor/issues](https://github.com/theAutoBiography/addressor/issues)
- 💬 Discussions: Open an issue for questions

## License

MIT - Free for commercial and personal use
