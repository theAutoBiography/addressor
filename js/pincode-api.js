/**
 * Pincode API Integration
 * Uses India Post Pincode API for auto-fill and validation
 */

class PincodeAPI {
  static BASE_URL = 'https://api.postalpincode.in';

  /**
   * Get details for a pincode
   * @param {string} pincode - 6-digit pincode
   * @returns {Promise<Object>} - Pincode details
   */
  static async getDetails(pincode) {
    try {
      const response = await fetch(`${this.BASE_URL}/pincode/${pincode}`);
      const data = await response.json();

      if (data[0].Status === 'Success' && data[0].PostOffice.length > 0) {
        const postOffice = data[0].PostOffice[0];
        return {
          success: true,
          pincode: pincode,
          city: postOffice.District || postOffice.Name,
          state: postOffice.State,
          region: postOffice.Region,
          division: postOffice.Division,
          postOffices: data[0].PostOffice.map(po => ({
            name: po.Name,
            type: po.BranchType,
            delivery: po.DeliveryStatus
          }))
        };
      }

      return {
        success: false,
        message: 'Invalid pincode or no data found'
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to fetch pincode data',
        error: error.message
      };
    }
  }

  /**
   * Validate if pincode exists
   */
  static async validate(pincode) {
    if (!/^\d{6}$/.test(pincode)) {
      return { valid: false, message: 'Pincode must be 6 digits' };
    }

    const result = await this.getDetails(pincode);
    return {
      valid: result.success,
      message: result.success ? 'Valid pincode' : result.message,
      data: result.success ? result : null
    };
  }

  /**
   * Search pincodes by post office name
   */
  static async searchByPostOffice(postOfficeName) {
    try {
      const response = await fetch(`${this.BASE_URL}/postoffice/${postOfficeName}`);
      const data = await response.json();

      if (data[0].Status === 'Success') {
        return {
          success: true,
          results: data[0].PostOffice.map(po => ({
            name: po.Name,
            pincode: po.Pincode,
            district: po.District,
            state: po.State
          }))
        };
      }

      return { success: false, message: 'No results found' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }
}

// Export for use in registration form
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PincodeAPI;
}
