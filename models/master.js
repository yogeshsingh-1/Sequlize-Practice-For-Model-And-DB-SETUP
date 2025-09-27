module.exports = (sequelize, DataTypes) => {
  const Master = sequelize.define(
    "Master",
    {
      username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: "Master",
      timestamps: true,
    }
  );

  return Master;
};
