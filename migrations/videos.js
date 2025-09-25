module.exports = {
  up: (queryInterface, { DataTypes }) => {
    return queryInterface.createTable(
      'videos',
      {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        title: {
          type: DataTypes.STRING(128),
          allowNull: false,
          required: true,
        },
        description: {
          type: DataTypes.STRING,
          allowNull: true,
          required: false,
        },
        url: {
          type: DataTypes.STRING,
          allowNull: false,
          required: true,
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
    return queryInterface.dropTable('videos');
  },
};
