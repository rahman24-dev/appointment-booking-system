const sequelize = require('../config/db');
const Customer = require('../models/Customer');
const Staff = require('../models/Staff');
const Appointment = require('../models/Appointment');

Customer.hasMany(Appointment, { foreignKey: 'customerId', onDelete: 'CASCADE'});
Appointment.belongsTo(Customer, { foreignKey: 'customerId'});

Staff.hasMany(Appointment, { foreignKey: 'staffId', onDelete: 'CASCADE'});
Appointment.belongsTo(Staff, { foreignKey: 'staffId'});

module.exports = {
    sequelize,
    Customer,
    Staff,
    Appointment,
};