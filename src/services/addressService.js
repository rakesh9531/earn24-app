import api from '../components/api'; // Import your central, configured Axios instance

// GET / - Fetches all of a user's addresses
const getAddresses = async () => {
  try {
    const response = await api.get('/addresses/');
    return response.data;
  } catch (error) {
    console.error('API Error in getAddresses:', error.response?.data || error.message);
    throw error.response?.data || new Error('Failed to fetch addresses');
  }
};

// POST /add - Adds a new address
const addAddress = async (addressData) => {
  try {
    const response = await api.post('/addresses/add', addressData);
    return response.data;
  } catch (error) {
    console.error('API Error in addAddress:', error.response?.data || error.message);
    throw error.response?.data || new Error('Failed to add address');
  }
};

// PUT /update/:id - Updates an existing address
const updateAddress = async (addressId, addressData) => {
  try {
    const response = await api.put(`/addresses/update/${addressId}`, addressData);
    return response.data;
  } catch (error) {
    console.error('API Error in updateAddress:', error.response?.data || error.message);
    throw error.response?.data || new Error('Failed to update address');
  }
};

// DELETE /delete/:id - Deletes an address
const deleteAddress = async (addressId) => {
  try {
    const response = await api.delete(`/addresses/delete/${addressId}`);
    return response.data;
  } catch (error) {
    console.error('API Error in deleteAddress:', error.response?.data || error.message);
    throw error.response?.data || new Error('Failed to delete address');
  }
};

// PATCH /set-default/:id - Sets an address as the default
const setDefaultAddress = async (addressId) => {
  try {
    const response = await api.patch(`/addresses/set-default/${addressId}`);
    return response.data;
  } catch (error) {
    console.error('API Error in setDefaultAddress:', error.response?.data || error.message);
    throw error.response?.data || new Error('Failed to set default address');
  }
};

/**
 * Formats an address object into readable street, landmark, city/state/pincode, and alternate phone strings.
 */
export const formatAddressLines = (addr) => {
  if (!addr) {
    return { streetLine: '', landmarkLine: '', cityStatePinLine: '', alternatePhone: '' };
  }
  const line1 = (addr.addressLine1 || addr.address_line_1 || '').toString().trim();
  const line2 = (addr.addressLine2 || addr.address_line_2 || '').toString().trim();
  const landmark = (addr.landmark || '').toString().trim();
  const city = (addr.city || '').toString().trim();
  const state = (addr.state || '').toString().trim();
  const pincode = (addr.pincode || '').toString().trim();
  const alternatePhone = (addr.alternatePhone || addr.alternate_phone || '').toString().trim();

  const streetLine = [line1, line2].filter(Boolean).join(', ');
  const landmarkLine = landmark ? `Landmark: ${landmark}` : '';
  const cityState = [city, state].filter(Boolean).join(', ');
  const cityStatePinLine = pincode ? (cityState ? `${cityState} - ${pincode}` : pincode) : cityState;

  return { streetLine, landmarkLine, cityStatePinLine, alternatePhone };
};

export const addressService = {
  getAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
};