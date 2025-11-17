# Addressor - Simple Building Address Codes for India

A lightweight, **no-backend** solution for building-level address codes in India. Each building gets a unique, memorable code that can be used for deliveries, navigation, and form auto-fill.

## Coverage

**130 major residential societies** across India:
- **Bangalore** (115 societies): Comprehensive coverage across all major areas
  * **Whitefield** (15+): Brigade, Prestige, Adarsh, Rohan, Godrej properties
  * **Sarjapur Road** (12+): Sobha, Salarpuria Sattva, Prestige, Rohan projects
  * **Bellandur** (10+): Mantri, Embassy, Adarsh, Sobha complexes
  * **Electronic City** (5+): Sobha Silicon Oasis, Prestige, Electronic City apartments
  * **Hebbal/Manyata** (8+): Godrej, Mantri, Prestige, Brigade near tech parks
  * **Yelahanka** (6+): Brigade, Purva, Sobha societies
  * **JP Nagar/BTM** (8+): Brigade, Prestige, BTM Sapphire
  * **HSR Layout** (3): Parkview, HSR Emerald, Rohan Abhilasha
  * **Koramangala** (2): Oakwood Apartments, Koramangala Greens
  * **Indiranagar** (1): Silverstone
  * **Bannerghatta Road** (8+): Brigade, Prestige, Adarsh projects
  * **Hennur/Banaswadi** (6+): Mantri, Sobha, Brigade properties
  * **Kanakapura Road** (5+): Mantri, Godrej, Prestige, Rohan
  * **Devanahalli** (3): Brigade Orchards, Sobha Creek near Airport
  * **Other areas**: Marathahalli, Varthur, Kalyan Nagar, Jakkur, Kengeri, Frazer Town, Yeshwanthpur, RT Nagar, Padmanabhanagar, and more

- **Mumbai & MMR** (14 societies): Powai, Andheri, Thane, Navi Mumbai, Chembur, Mulund, Parel, Kharghar
- **Gurgaon** (1 society): Golf Course Road area

**Major Builders Covered**: Brigade, Prestige, Sobha, Mantri, Salarpuria Sattva, Adarsh, Purva, Godrej, Rohan, and more

## How It Works

### Address Code Format
```
LL###
```
- **LL**: 2 letters (A-Z, excluding I and O to avoid confusion)
- **###**: 3 digits (0-9)
- **Total Permutations**: 24 × 24 × 1,000 = **576,000 unique codes**

**Examples**:
- `PU592` → Purva Riviera, Marathahalli
- `BR897` → Brigade Metropolis, Whitefield
- `AB123` → Your Building

### Core Features

1. **Geolocation-Based Detection**
   - Enable location → Auto-detect your building
   - Uses GPS coordinates + haversine distance
   - Accuracy: 20-50 meters (building-level)

2. **Simple Code Lookup**
   - Enter code → Get full address
   - Works offline after first load
   - No API calls needed

3. **Building Registration**
   - Add your building to the database
   - Generates unique code automatically
   - Crowdsourced data collection

4. **E-commerce Integration**
   - Auto-fill checkout forms
   - One-click address selection
   - Reduces delivery errors

## Architecture

```
📦 Addressor (Static Files Only)
├── index.html              # Main lookup interface
├── register.html           # Building registration form
├── example-integration.html # E-commerce checkout demo
├── data/
│   └── buildings.json      # Building database (static JSON)
├── js/
│   └── address-codes.js    # Core logic (no dependencies)
└── css/
    └── styles.css          # Simple styling
```

### Why No Backend?

- **Simplicity**: Just HTML/CSS/JS - deploy anywhere
- **Speed**: No API latency, works offline
- **Cost**: $0 hosting (GitHub Pages, Netlify, Vercel)
- **Scale**: CDN handles millions of requests
- **Privacy**: No server-side tracking

## Quick Start

### For End Users

**Try the Live Demo**: [theautobiography.github.io/addressor](https://theautobiography.github.io/addressor)

### For Developers

**Add to your website** (one line):

```html
<script src="https://cdn.jsdelivr.net/gh/theAutoBiography/addressor@main/js/address-codes.js"></script>
```

Then use:
```javascript
const result = await AddressCodes.detectMyBuilding();
```

See [INTEGRATION.md](INTEGRATION.md) for full integration guide.

### For Local Testing

```bash
# Clone the repo
git clone https://github.com/theAutoBiography/addressor.git
cd addressor

# Open in browser
open index.html

# Or serve with Python
python3 -m http.server 8000
```

### 2. Find Your Building

1. Open `index.html`
2. Click "Use My Location"
3. System auto-detects nearby buildings
4. Confirm your building → Get your code

### 3. Register a New Building

1. Open `register.html`
2. Fill building details (or use GPS)
3. Submit → Get unique code
4. Share with neighbors

## Integration Example

Add to your e-commerce checkout:

```html
<script src="js/address-codes.js"></script>

<button onclick="detectAddress()">Auto-fill Address</button>

<script>
async function detectAddress() {
  const building = await AddressCodes.detectMyBuilding();

  if (building) {
    document.getElementById('building').value = building.building_name;
    document.getElementById('street').value = building.street;
    document.getElementById('area').value = building.area;
    document.getElementById('pincode').value = building.pincode;
  }
}
</script>
```

## Data Collection Strategy

### Phase 1: Bangalore Apartments/Societies
- Target large residential complexes first
- Partner with RWAs (Resident Welfare Associations)
- "Claim Your Building Code" campaign

### Phase 2: Commercial Buildings
- Office complexes, malls, hospitals
- Partner with facility management

### Phase 3: Expansion
- Replicate model in other metro cities
- Crowdsource remaining addresses

## Data Format

`data/buildings.json`:
```json
{
  "PU592": {
    "code": "PU592",
    "building_name": "Purva Riviera",
    "street": "Marathahalli Bridge",
    "area": "Marathahalli",
    "landmark": "Near Innovative Multiplex",
    "city": "Bangalore",
    "state": "Karnataka",
    "pincode": "560102",
    "lat": 12.9592,
    "lng": 77.7156
  }
}
```

## Development Roadmap

- [x] Core lookup functionality
- [x] Geolocation-based detection
- [x] Building registration
- [ ] QR code generation for building entrances
- [ ] Mobile app (PWA)
- [ ] Bulk import tools
- [ ] Analytics dashboard
- [ ] Expand to other cities

## Tech Stack

- **Frontend**: Vanilla JavaScript (no frameworks)
- **Storage**: Static JSON files
- **Hosting**: GitHub Pages (or any CDN)
- **Geolocation**: Browser Geolocation API
- **No dependencies**: Works in any modern browser

## Contributing

We're crowdsourcing building data! To add your building:

1. Use the registration form
2. Or submit a PR with your building details
3. Ensure coordinates are accurate (use Google Maps)

## 🚀 Use It Today

Your code is **already live** and ready to use!

### One-Line Integration

```html
<script src="https://cdn.jsdelivr.net/gh/theAutoBiography/addressor@main/js/address-codes.js"></script>
```

### Full Deployment Options

- **jsDelivr CDN**: ✅ Live now (no setup needed)
- **GitHub Pages**: 5 min setup
- **Netlify/Vercel**: 2 min setup
- **NPM Package**: Coming soon

See [DEPLOYMENT.md](DEPLOYMENT.md) for all options.

## 📚 Documentation

- **[INTEGRATION.md](INTEGRATION.md)** - How to add to your website
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - How to deploy and make it available

## License

MIT License - Free to use and modify

## Contact

- 🐛 Issues: [github.com/theAutoBiography/addressor/issues](https://github.com/theAutoBiography/addressor/issues)
- 💬 Discussions: Open an issue for questions
- 📧 Email: [Contact via GitHub]

---

**Built with simplicity in mind. No backend, no complexity, just addresses.**

**Status**: ✅ Live and ready to use | 📍 Bangalore MVP | 🚀 576,000 possible codes
