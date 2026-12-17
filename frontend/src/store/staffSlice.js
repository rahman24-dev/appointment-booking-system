import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { graphqlRequest } from '../api/graphqlClient';

export const fetchStaff = createAsyncThunk(
  'staff/fetchStaff',
  async (search = '') => {
    const query = `
      query GetStaff($search: String) {
        staffMembers(search: $search) {
          id
          name
          email
          phone
          role
        }
      }
    `;
    const data = await graphqlRequest(query, { search });
    return data.staffMembers;
  }
);

export const addStaff = createAsyncThunk(
  'staff/addStaff',
  async (staffData) => {
    const mutation = `
      mutation AddStaff($name: String!, $email: String!, $phone: String!, $role: String!) {
        addStaff(name: $name, email: $email, phone: $phone, role: $role) {
          id
          name
          email
          phone
          role
        }
      }
    `;
    const data = await graphqlRequest(mutation, staffData);
    return data.addStaff;
  }
);

export const updateStaff = createAsyncThunk(
  'staff/updateStaff',
  async (staffData) => {
    const mutation = `
      mutation UpdateStaff($id: ID!, $name: String!, $email: String!, $phone: String!, $role: String!) {
        updateStaff(id: $id, name: $name, email: $email, phone: $phone, role: $role) {
          id
          name
          email
          phone
          role
        }
      }
    `;
    const data = await graphqlRequest(mutation, staffData);
    return data.updateStaff;
  }
);

export const deleteStaff = createAsyncThunk(
  'staff/deleteStaff',
  async (id) => {
    const mutation = `
      mutation DeleteStaff($id: ID!) {
        deleteStaff(id: $id)
      }
    `;
    await graphqlRequest(mutation, { id });
    return id;
  }
);

const staffSlice = createSlice({
  name: 'staff',
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStaff.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStaff.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchStaff.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addStaff.fulfilled, (state, action) => {
        state.list.unshift(action.payload);
      })
      .addCase(updateStaff.fulfilled, (state, action) => {
        const index = state.list.findIndex((s) => s.id === action.payload.id);
        if (index !== -1) state.list[index] = action.payload;
      })
      .addCase(deleteStaff.fulfilled, (state, action) => {
        state.list = state.list.filter((s) => s.id !== action.payload);
      });
  },
});

export default staffSlice.reducer;