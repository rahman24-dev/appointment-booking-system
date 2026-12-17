import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { graphqlRequest } from '../api/graphqlClient';

export const fetchCustomers = createAsyncThunk(
  'customers/fetchCustomers',
  async (search = '') => {
    const query = `
      query GetCustomers($search: String) {
        customers(search: $search) {
          id
          name
          email
          phone
          address
        }
      }
    `;
    const data = await graphqlRequest(query, { search });
    return data.customers;
  }
);

export const addCustomer = createAsyncThunk(
  'customers/addCustomer',
  async (customerData) => {
    const mutation = `
      mutation AddCustomer($name: String!, $email: String!, $phone: String!, $address: String) {
        addCustomer(name: $name, email: $email, phone: $phone, address: $address) {
          id
          name
          email
          phone
          address
        }
      }
    `;
    const data = await graphqlRequest(mutation, customerData);
    return data.addCustomer;
  }
);

export const updateCustomer = createAsyncThunk(
  'customers/updateCustomer',
  async (customerData) => {
    const mutation = `
      mutation UpdateCustomer($id: ID!, $name: String!, $email: String!, $phone: String!, $address: String) {
        updateCustomer(id: $id, name: $name, email: $email, phone: $phone, address: $address) {
          id
          name
          email
          phone
          address
        }
      }
    `;
    const data = await graphqlRequest(mutation, customerData);
    return data.updateCustomer;
  }
);

export const deleteCustomer = createAsyncThunk(
  'customers/deleteCustomer',
  async (id) => {
    const mutation = `
      mutation DeleteCustomer($id: ID!) {
        deleteCustomer(id: $id)
      }
    `;
    await graphqlRequest(mutation, { id });
    return id;
  }
);

const customerSlice = createSlice({
  name: 'customers',
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCustomers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCustomers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchCustomers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addCustomer.fulfilled, (state, action) => {
        state.list.unshift(action.payload);
      })
      .addCase(updateCustomer.fulfilled, (state, action) => {
        const index = state.list.findIndex((c) => c.id === action.payload.id);
        if (index !== -1) state.list[index] = action.payload;
      })
      .addCase(deleteCustomer.fulfilled, (state, action) => {
        state.list = state.list.filter((c) => c.id !== action.payload);
      });
  },
});

export default customerSlice.reducer;