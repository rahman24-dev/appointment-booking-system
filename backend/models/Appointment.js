const {DataTypes} = require('sequelize');
const sequelize = require('../config/db');

const Appointment = sequelize.define('Appointment',{
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    title:{
        type: DataTypes.STRING,
        allowNull: false,
    },
    description:{
        type: DataTypes.STRING,
        allowNull: true,
    },
    appointmentDate:{
        type: DataTypes.STRING,
        allowNull: false,
    },
    appointmentTime:{
        type: DataTypes.STRING,
        allowNull: false,
    },
    status:{
        type: DataTypes.ENUM('Pending', 'Confirmed', 'Completed', 'Cancelled'),
        defaultValue: 'Pending',
        allowNull: false,
    }
})


module.exports = Appointment;