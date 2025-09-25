module.exports = {
  up: (queryInterface, { DataTypes }) => {
    return queryInterface.createTable(
      'users',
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
    return queryInterface.dropTable('users');
  },
};
