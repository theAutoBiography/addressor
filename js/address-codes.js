/**
 * Addressor - Simple Building Address Codes
 * No backend required - works entirely in the browser
 */

class AddressCodes {
  constructor() {
    this.buildings = {};
    this.loaded = false;

    // Auto-detect data path: use CDN if loaded from CDN, otherwise local
    const scriptSrc = document.currentScript?.src || '';
    if (scriptSrc.includes('cdn.jsdelivr.net') || scriptSrc.includes('github.io')) {
      // Loaded from CDN - use CDN data path
      this.dataPath = scriptSrc.replace('/js/address-codes.js', '/data/buildings.json');
    } else {
      // Loaded locally - use relative path
      this.dataPath = 'data/buildings.json';
    }
  }

  /**
   * Initialize - Load building data from JSON
   */
  async init() {
    if (this.loaded) return;

    try {
      const response = await fetch(this.dataPath);
      this.buildings = await response.json();
      this.loaded = true;
      console.log(`✓ Loaded ${Object.keys(this.buildings).length} buildings`);
    } catch (error) {
      console.error('Failed to load building data:', error);
      this.buildings = {};
    }
  }

  /**
   * Generate unique building code
   * Format: LL### (e.g., AB123, XY456)
   * - First 2 chars: Letters (A-Z, excluding I, O to avoid confusion)
   * - Last 3 chars: Digits (0-9)
   * - Total permutations: 24 × 24 × 1000 = 576,000 codes
   */
  generateCode(pincode, buildingName) {
    // Letters only (excluding I, O to avoid confusion with 1, 0)
    const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    // All digits
    const digits = '0123456789';

    // Try to use first 2 letters from building name if available
    let letterPart = '';
    const cleanName = buildingName.toUpperCase().replace(/[^A-Z]/g, '');

    if (cleanName.length >= 2) {
      // Use first 2 letters from name (if not I or O)
      for (let i = 0; i < cleanName.length && letterPart.length < 2; i++) {
        if (letters.includes(cleanName[i])) {
          letterPart += cleanName[i];
        }
      }
    }

    // Fill remaining letters randomly
    while (letterPart.length < 2) {
      letterPart += letters[Math.floor(Math.random() * letters.length)];
    }

    // Generate 3 random digits
    let digitPart = '';
    for (let i = 0; i < 3; i++) {
      digitPart += digits[Math.floor(Math.random() * digits.length)];
    }

    const code = letterPart + digitPart;

    // Ensure uniqueness
    if (this.buildings[code]) {
      // If collision, randomize completely
      const randomLetters = letters[Math.floor(Math.random() * letters.length)] +
                           letters[Math.floor(Math.random() * letters.length)];
      const randomDigits = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
      const randomCode = randomLetters + randomDigits;

      // Recursive check (in practice, collisions are rare with 576k combinations)
      if (this.buildings[randomCode]) {
        return this.generateCode(pincode, Math.random().toString());
      }
      return randomCode;
    }

    return code;
  }

  /**
   * Lookup address by code
   */
  async lookup(code) {
    await this.init();
    const upperCode = code.toUpperCase().trim();
    return this.buildings[upperCode] || null;
  }

  /**
   * Get all buildings in a pincode
   */
  async getBuildingsByPincode(pincode) {
    await this.init();
    return Object.values(this.buildings).filter(
      building => building.pincode === pincode
    );
  }

  /**
   * Calculate distance between two coordinates using Haversine formula
   * Returns distance in meters
   */
  haversineDistance(lat1, lng1, lat2, lng2) {
    const R = 6371000; // Earth radius in meters
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lng2 - lng1) * Math.PI / 180;

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ / 2) * Math.sin(Δλ / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; // Distance in meters
  }

  /**
   * Find buildings near a given location
   * @param {number} lat - Latitude
   * @param {number} lng - Longitude
   * @param {number} radiusMeters - Search radius in meters (default: 100m)
   * @returns {Array} - Array of nearby buildings with distance
   */
  findNearby(lat, lng, radiusMeters = 100) {
    const nearby = [];

    // Optimization: Calculate bounding box first (cheap comparison)
    // 1 degree latitude ≈ 111km, 1 degree longitude ≈ 111km * cos(latitude)
    const latDelta = (radiusMeters / 111000); // degrees
    const lngDelta = (radiusMeters / (111000 * Math.cos(lat * Math.PI / 180))); // degrees

    const minLat = lat - latDelta;
    const maxLat = lat + latDelta;
    const minLng = lng - lngDelta;
    const maxLng = lng + lngDelta;

    for (const [code, building] of Object.entries(this.buildings)) {
      if (!building.lat || !building.lng) continue;

      // Fast bounding box check (avoids expensive haversine for most buildings)
      if (building.lat < minLat || building.lat > maxLat ||
          building.lng < minLng || building.lng > maxLng) {
        continue; // Skip buildings outside bounding box
      }

      // Only calculate precise distance for buildings inside bounding box
      const distance = this.haversineDistance(
        lat, lng,
        building.lat, building.lng
      );

      if (distance <= radiusMeters) {
        nearby.push({
          ...building,
          distance: Math.round(distance),
          confidence: this.calculateConfidence(distance, radiusMeters)
        });
      }
    }

    // Sort by distance (closest first)
    nearby.sort((a, b) => a.distance - b.distance);

    return nearby;
  }

  /**
   * Calculate confidence score (0-1) based on distance
   * Closer = higher confidence
   */
  calculateConfidence(distance, maxRadius) {
    return Math.max(0, Math.min(1, 1 - (distance / maxRadius)));
  }

  /**
   * Detect user's current building using geolocation
   * @returns {Promise} - Resolves to building object or null
   */
  async detectMyBuilding() {
    // Ensure data is loaded first
    await this.init();

    if (!navigator.geolocation) {
      throw new Error('Geolocation not supported by your browser');
    }

    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude, accuracy } = position.coords;

          console.log(`📍 Your location: ${latitude}, ${longitude}`);
          console.log(`🎯 GPS accuracy: ±${Math.round(accuracy)}m`);

          // Search radius: GPS accuracy + 50m buffer
          const searchRadius = Math.max(50, accuracy + 50);

          const nearby = this.findNearby(latitude, longitude, searchRadius);

          if (nearby.length === 0) {
            resolve({
              found: false,
              message: 'No buildings found nearby. Try registering your building!',
              location: { latitude, longitude, accuracy }
            });
          } else if (nearby.length === 1) {
            // Exact match!
            resolve({
              found: true,
              building: nearby[0],
              alternatives: []
            });
          } else {
            // Multiple buildings found - user needs to choose
            resolve({
              found: true,
              building: nearby[0], // Closest one
              alternatives: nearby.slice(1, 5), // Show up to 4 alternatives
              message: `Found ${nearby.length} buildings nearby. Please confirm.`
            });
          }
        },
        (error) => {
          let message = 'Unable to detect location.';

          switch (error.code) {
            case error.PERMISSION_DENIED:
              message = 'Location access denied. Please enable location permissions.';
              break;
            case error.POSITION_UNAVAILABLE:
              message = 'Location unavailable. Please try again.';
              break;
            case error.TIMEOUT:
              message = 'Location request timed out. Please try again.';
              break;
          }

          reject(new Error(message));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    });
  }

  /**
   * Register a new building
   * @param {Object} buildingData - Building information
   * @returns {Object} - Generated code and building data
   */
  async registerBuilding(buildingData) {
    await this.init();

    const {
      building_name,
      street,
      area,
      landmark = '',
      city,
      state,
      pincode,
      lat,
      lng
    } = buildingData;

    // Validate required fields
    if (!building_name || !area || !city || !pincode) {
      throw new Error('Missing required fields');
    }

    // Currently supported cities
    const supportedCities = ['bangalore', 'bengaluru', 'mumbai', 'navi mumbai', 'thane', 'gurgaon', 'gurugram'];
    if (!supportedCities.includes(city.toLowerCase())) {
      console.warn(`City "${city}" not yet in database, but allowing registration`);
    }

    // Generate unique code
    const code = this.generateCode(pincode, building_name);

    // Create building entry
    const building = {
      code,
      building_name,
      street,
      area,
      landmark,
      city,
      state,
      pincode,
      lat: lat || null,
      lng: lng || null
    };

    // Add to in-memory storage
    this.buildings[code] = building;

    console.log(`✓ Registered: ${building_name} → ${code}`);

    return {
      success: true,
      code,
      building,
      message: `Building registered successfully! Your code: ${code}`
    };
  }

  /**
   * Format address as string
   */
  formatAddress(building) {
    if (!building) return '';

    const parts = [
      building.building_name,
      building.street,
      building.area,
      building.landmark ? `(${building.landmark})` : '',
      `${building.city} - ${building.pincode}`,
      building.state
    ].filter(Boolean);

    return parts.join(', ');
  }

  /**
   * Export current data as JSON (for saving registrations)
   */
  exportData() {
    return JSON.stringify(this.buildings, null, 2);
  }

  /**
   * Search buildings by name or area
   */
  async search(query) {
    await this.init();
    const lowerQuery = query.toLowerCase();

    return Object.values(this.buildings).filter(building => {
      return building.building_name.toLowerCase().includes(lowerQuery) ||
             building.area.toLowerCase().includes(lowerQuery) ||
             building.street.toLowerCase().includes(lowerQuery);
    });
  }
}

// Create singleton instance
const addressCodes = new AddressCodes();

// Auto-initialize on load
if (typeof window !== 'undefined') {
  window.AddressCodes = addressCodes;
  window.addEventListener('DOMContentLoaded', () => {
    addressCodes.init();
  });
}

// Export for Node.js (if needed)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AddressCodes;
}
