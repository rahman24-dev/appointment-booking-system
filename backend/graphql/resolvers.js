const { Op } = require('sequelize');
const { Customer, Staff, Appointment } = require('../models');

const resolvers = {
  Query: {
    customers: async (_, { search }) => {
      const where = search
        ? {
            [Op.or]: [
              { name: { [Op.like]: `%${search}%` } },
              { email: { [Op.like]: `%${search}%` } },
            ],
          }
        : {};
      return await Customer.findAll({ where, order: [['id', 'DESC']] });
    },

    staffMembers: async (_, { search }) => {
      const where = search
        ? {
            [Op.or]: [
              { name: { [Op.like]: `%${search}%` } },
              { email: { [Op.like]: `%${search}%` } },
            ],
          }
        : {};
      return await Staff.findAll({ where, order: [['id', 'DESC']] });
    },

    appointments: async (_, { search, status, date }) => {
      const where = {};

      if (status && status !== 'All') {
        where.status = status;
      }
      if (date) {
        where.appointmentDate = date;
      }
      if (search) {
        where[Op.or] = [
          { title: { [Op.like]: `%${search}%` } },
          { '$Customer.name$': { [Op.like]: `%${search}%` } },
        ];
      }

      return await Appointment.findAll({
        where,
        include: [Customer, Staff],
        order: [['appointmentDate', 'ASC'], ['appointmentTime', 'ASC']],
      });
    },

    dashboardStats: async () => {
      const totalCustomers = await Customer.count();
      const totalStaff = await Staff.count();
      const pendingAppointments = await Appointment.count({ where: { status: 'Pending' } });
      const completedAppointments = await Appointment.count({ where: { status: 'Completed' } });

      const upcomingAppointments = await Appointment.findAll({
        where: {
          status: { [Op.in]: ['Pending', 'Confirmed'] },
        },
        include: [Customer, Staff],
        order: [['appointmentDate', 'ASC'], ['appointmentTime', 'ASC']],
        limit: 5,
      });

      return {
        totalCustomers,
        totalStaff,
        pendingAppointments,
        completedAppointments,
        upcomingAppointments,
      };
    },
  },

  Mutation: {

    addCustomer: async (_, args) => {
      return await Customer.create(args);
    },
    updateCustomer: async (_, { id, ...updates }) => {
      const customer = await Customer.findByPk(id);
      if (!customer) throw new Error('Customer not found');
      return await customer.update(updates);
    },
    deleteCustomer: async (_, { id }) => {
      const deleted = await Customer.destroy({ where: { id } });
      return deleted > 0;
    },

  
    addStaff: async (_, args) => {
      return await Staff.create(args);
    },
    updateStaff: async (_, { id, ...updates }) => {
      const staff = await Staff.findByPk(id);
      if (!staff) throw new Error('Staff member not found');
      return await staff.update(updates);
    },
    deleteStaff: async (_, { id }) => {
      const deleted = await Staff.destroy({ where: { id } });
      return deleted > 0;
    },


    addAppointment: async (_, args) => {
      const created = await Appointment.create({
        ...args,
        status: args.status || 'Pending',
      });
      return await Appointment.findByPk(created.id, { include: [Customer, Staff] });
    },
    updateAppointment: async (_, { id, ...updates }) => {
      const appointment = await Appointment.findByPk(id);
      if (!appointment) throw new Error('Appointment not found');
      await appointment.update(updates);
      return await Appointment.findByPk(id, { include: [Customer, Staff] });
    },
    updateAppointmentStatus: async (_, { id, status }) => {
      const appointment = await Appointment.findByPk(id);
      if (!appointment) throw new Error('Appointment not found');
      await appointment.update({ status });
      return await Appointment.findByPk(id, { include: [Customer, Staff] });
    },
    deleteAppointment: async (_, { id }) => {
      const deleted = await Appointment.destroy({ where: { id } });
      return deleted > 0;
    },
  },
};

module.exports = resolvers;