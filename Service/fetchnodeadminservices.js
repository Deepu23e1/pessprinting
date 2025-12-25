/**
 * API Service for Node Admin Services
 * 
 * This service handles all API calls to the backend.
 * Update the BASE_URL to match your backend API endpoint.
 */

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

/**
 * Get current date in ISO format
 */
export const currentDate = () => {
  return new Date().toISOString();
};

/**
 * Generic POST request handler
 * @param {string} endpoint - API endpoint (e.g., "products/add")
 * @param {Object|FormData} data - Data to send
 * @returns {Promise<Object>} Response object with status, data, and message
 */
export const postData = async (endpoint, data) => {
  try {
    const url = `${BASE_URL}/${endpoint}`;
    
    // Determine if we're sending FormData or JSON
    const isFormData = data instanceof FormData;
    
    const options = {
      method: "POST",
      headers: isFormData ? {} : { "Content-Type": "application/json" },
      body: isFormData ? data : JSON.stringify(data),
    };

    // Add authentication token if available
    const token = localStorage.getItem("authToken");
    if (token) {
      options.headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(url, options);
    const result = await response.json();

    if (!response.ok) {
      return {
        status: false,
        message: result.message || `Error: ${response.statusText}`,
        data: null,
      };
    }

    return {
      status: true,
      data: result.data || result,
      message: result.message || "Success",
    };
  } catch (error) {
    console.error("API Error:", error);
    return {
      status: false,
      message: error.message || "Network error. Please check your connection.",
      data: null,
    };
  }
};

/**
 * Generic GET request handler
 * @param {string} endpoint - API endpoint (e.g., "category/display_all_category")
 * @returns {Promise<Object>} Response object with status, data, and message
 */
export const getData = async (endpoint) => {
  try {
    const url = `${BASE_URL}/${endpoint}`;
    
    const options = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    };

    // Add authentication token if available
    const token = localStorage.getItem("authToken");
    if (token) {
      options.headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(url, options);
    const result = await response.json();

    if (!response.ok) {
      return {
        status: false,
        message: result.message || `Error: ${response.statusText}`,
        data: null,
      };
    }

    return {
      status: true,
      data: result.data || result,
      message: result.message || "Success",
    };
  } catch (error) {
    console.error("API Error:", error);
    return {
      status: false,
      message: error.message || "Network error. Please check your connection.",
      data: null,
    };
  }
};

/**
 * Generic PUT request handler
 * @param {string} endpoint - API endpoint
 * @param {Object|FormData} data - Data to send
 * @returns {Promise<Object>} Response object with status, data, and message
 */
export const putData = async (endpoint, data) => {
  try {
    const url = `${BASE_URL}/${endpoint}`;
    
    const isFormData = data instanceof FormData;
    
    const options = {
      method: "PUT",
      headers: isFormData ? {} : { "Content-Type": "application/json" },
      body: isFormData ? data : JSON.stringify(data),
    };

    const token = localStorage.getItem("authToken");
    if (token) {
      options.headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(url, options);
    const result = await response.json();

    if (!response.ok) {
      return {
        status: false,
        message: result.message || `Error: ${response.statusText}`,
        data: null,
      };
    }

    return {
      status: true,
      data: result.data || result,
      message: result.message || "Success",
    };
  } catch (error) {
    console.error("API Error:", error);
    return {
      status: false,
      message: error.message || "Network error. Please check your connection.",
      data: null,
    };
  }
};

/**
 * Generic DELETE request handler
 * @param {string} endpoint - API endpoint
 * @returns {Promise<Object>} Response object with status, data, and message
 */
export const deleteData = async (endpoint) => {
  try {
    const url = `${BASE_URL}/${endpoint}`;
    
    const options = {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    };

    const token = localStorage.getItem("authToken");
    if (token) {
      options.headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(url, options);
    const result = await response.json();

    if (!response.ok) {
      return {
        status: false,
        message: result.message || `Error: ${response.statusText}`,
        data: null,
      };
    }

    return {
      status: true,
      data: result.data || result,
      message: result.message || "Success",
    };
  } catch (error) {
    console.error("API Error:", error);
    return {
      status: false,
      message: error.message || "Network error. Please check your connection.",
      data: null,
    };
  }
};

