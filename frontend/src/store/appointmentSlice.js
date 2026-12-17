import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { graphqlRequest } from '../api/graphqlClient';

export const fetchDashboardStats = createAsyncThunk(
  'appointments/fetchDashboardStats',
  async () => {
    const query = `
      query GetDashboardStats {
        dashboardStats {
          totalCustomers
          totalStaff
          pendingAppointments
          completedAppointments
          upcomingAppointments {
            id
            title
            appointmentDate
            appointmentTime
            status
            Customer {
              name
            }
          }
        }
      }
    `;
    const data = await graphqlRequest(query);
    return data.dashboardStats;
  }
);

export const fetchAppointments = createAsyncThunk(
  'appointments/fetchAppointments',
  async ({ search = '', status = 'All', date = '' } = {}) => {
    const query = `
      query GetAppointments($search: String, $status: String, $date: String) {
        appointments(search: $search, status: $status, date: $date) {
          id
          title
          description
          appointmentDate
          appointmentTime
          status
          customerId
          staffId
          Customer {
            id
            name
          }
          Staff {
            id
            name
          }
        }
      }
    `;
    const data = await graphqlRequest(query, { search, status, date });
    return data.appointments;
  }
);

export const addAppointment = createAsyncThunk(
  'appointments/addAppointment',
  async (appointmentData) => {
    const mutation = `
      mutation AddAppointment(
        $customerId: ID!
        $staffId: ID!
        $title: String!
        $description: String
        $appointmentDate: String!
        $appointmentTime: String!
        $status: String
      ) {
        addAppointment(
          customerId: $customerId
          staffId: $staffId
          title: $title
          description: $description
          appointmentDate: $appointmentDate
          appointmentTime: $appointmentTime
          status: $status
        ) {
          id
          title
          description
          appointmentDate
          appointmentTime
          status
          customerId
          staffId
          Customer { id name }
          Staff { id name }
        }
      }
    `;
    const data = await graphqlRequest(mutation, appointmentData);
    return data.addAppointment;
  }
);

export const updateAppointment = createAsyncThunk(
  'appointments/updateAppointment',
  async (appointmentData) => {
    const mutation = `
      mutation UpdateAppointment(
        $id: ID!
        $customerId: ID!
        $staffId: ID!
        $title: String!
        $description: String
        $appointmentDate: String!
        $appointmentTime: String!
        $status: String!
      ) {
        updateAppointment(
          id: $id
          customerId: $customerId
          staffId: $staffId
          title: $title
          description: $description
          appointmentDate: $appointmentDate
          appointmentTime: $appointmentTime
          status: $status
        ) {
          id
          title
          description
          appointmentDate
          appointmentTime
          status
          customerId
          staffId
          Customer { id name }
          Staff { id name }
        }
      }
    `;
    const data = await graphqlRequest(mutation, appointmentData);
    return data.updateAppointment;
  }
);

export const updateAppointmentStatus = createAsyncThunk(
  'appointments/updateAppointmentStatus',
  async ({ id, status }) => {
    const mutation = `
      mutation UpdateAppointmentStatus($id: ID!, $status: String!) {
        updateAppointmentStatus(id: $id, status: $status) {
          id
          title
          description
          appointmentDate
          appointmentTime
          status
          customerId
          staffId
          Customer { id name }
          Staff { id name }
        }
      }
    `;
    const data = await graphqlRequest(mutation, { id, status });
    return data.updateAppointmentStatus;
  }
);

export const deleteAppointment = createAsyncThunk(
  'appointments/deleteAppointment',
  async (id) => {
    const mutation = `
      mutation DeleteAppointment($id: ID!) {
        deleteAppointment(id: $id)
      }
    `;
    await graphqlRequest(mutation, { id });
    return id;
  }
);

const appointmentSlice = createSlice({
  name: 'appointments',
  initialState: {
    list: [],
    stats: {
      totalCustomers: 0,
      totalStaff: 0,
      pendingAppointments: 0,
      completedAppointments: 0,
      upcomingAppointments: [],
    },
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.stats = action.payload;
      })
      .addCase(fetchAppointments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAppointments.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchAppointments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addAppointment.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(updateAppointment.fulfilled, (state, action) => {
        const index = state.list.findIndex((a) => a.id === action.payload.id);
        if (index !== -1) state.list[index] = action.payload;
      })
      .addCase(updateAppointmentStatus.fulfilled, (state, action) => {
        const index = state.list.findIndex((a) => a.id === action.payload.id);
        if (index !== -1) state.list[index] = action.payload;
      })
      .addCase(deleteAppointment.fulfilled, (state, action) => {
        state.list = state.list.filter((a) => a.id !== action.payload);
      });
  },
});

export default appointmentSlice.reducer;