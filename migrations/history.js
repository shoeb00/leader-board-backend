module.exports = {
  up: (queryInterface, { DataTypes }) => {
    return queryInterface.createTable(
      'history',
      {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        videoId: {
          type: DataTypes.INTEGER,
          require: true,
        },
        email: {
          type: DataTypes.STRING,
          allowNull: false,
          required: true,
        },
        completed: {
          type: DataTypes.BOOLEAN,
          default: true,
          required: false,
        },
        remaining: {
          type: DataTypes.STRING(8),
          default: null,
          required: false,
        },
        createdAt: {
          type: DataTypes.DATE,
          required: true,
          allowNull: false,
        },
        updatedAt: {
          type: DataTypes.DATE,
          required: true,
          allowNull: false,
        },
      },
      {
        timestamps: true,
      }
    );
  },
  down: queryInterface => {
    return queryInterface.dropTable('history');
  },
};
