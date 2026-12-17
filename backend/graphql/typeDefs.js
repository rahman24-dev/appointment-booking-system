const typeDefs = `#graphql
  type Customer {
    id: ID!
    name: String!
    email: String!
    phone: String!
    address: String
  }

  type Staff {
    id: ID!
    name: String!
    email: String!
    phone: String!
    role: String!
  }

  type Appointment {
    id: ID!
    title: String!
    description: String
    appointmentDate: String!
    appointmentTime: String!
    status: String!
    customerId: ID!
    staffId: ID!
    Customer: Customer
    Staff: Staff
  }

  type DashboardStats {
    totalCustomers: Int!
    totalStaff: Int!
    pendingAppointments: Int!
    completedAppointments: Int!
    upcomingAppointments: [Appointment!]!
  }

  type Query {
    customers(search: String): [Customer!]!
    staffMembers(search: String): [Staff!]!
    appointments(search: String, status: String, date: String): [Appointment!]!
    dashboardStats: DashboardStats!
  }

  type Mutation {
    
    addCustomer(name: String!, email: String!, phone: String!, address: String): Customer!
    updateCustomer(id: ID!, name: String!, email: String!, phone: String!, address: String): Customer!
    deleteCustomer(id: ID!): Boolean!

    
    addStaff(name: String!, email: String!, phone: String!, role: String!): Staff!
    updateStaff(id: ID!, name: String!, email: String!, phone: String!, role: String!): Staff!
    deleteStaff(id: ID!): Boolean!

  
    addAppointment(
      customerId: ID!
      staffId: ID!
      title: String!
      description: String
      appointmentDate: String!
      appointmentTime: String!
      status: String
    ): Appointment!

    updateAppointment(
      id: ID!
      customerId: ID!
      staffId: ID!
      title: String!
      description: String
      appointmentDate: String!
      appointmentTime: String!
      status: String!
    ): Appointment!

    updateAppointmentStatus(id: ID!, status: String!): Appointment!
    deleteAppointment(id: ID!): Boolean!
  }
`;

module.exports = typeDefs;