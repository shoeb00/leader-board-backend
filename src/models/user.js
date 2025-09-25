const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../../db.js');

const User = sequelize.define(
  'user',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      required: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      required: true,
    },
    gender: {
      type: DataTypes.STRING(1),
      allowNull: false,
      required: true,
      values: ['M', 'F', 'O'],
    },
    department: {
      type: DataTypes.STRING,
      allowNull: false,
      required: true,
    },
    totalPoints: {
      type: DataTypes.INTEGER,
      default: 0,
      required: false,
    },
  },
  {
    sequelize,
    modelName: 'user',
    timestamps: true,
    freezeTableName: true,
  }
);

module.exports = User;
