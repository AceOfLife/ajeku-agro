module.exports = (sequelize, DataTypes) => {
  const AffiliateProductReturn = sequelize.define(
    'AffiliateProductReturn',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      affiliateProductId: { type: DataTypes.UUID, allowNull: false },
      affiliateId: { type: DataTypes.UUID, allowNull: false },
      productId: { type: DataTypes.UUID, allowNull: false },
      quantityReturned: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 1 },
      },
      quantityBefore: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 0 },
      },
      quantityAfter: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 0 },
      },
      reason: { type: DataTypes.TEXT, allowNull: true },
      returnedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      recordedBy: { type: DataTypes.UUID, allowNull: false },
    },
    {
      tableName: 'affiliate_product_returns',
      schema: 'affiliate',
      indexes: [
        { fields: ['affiliate_id'], name: 'apr_affiliate_id_idx' },
        { fields: ['affiliate_product_id'], name: 'apr_affiliate_product_id_idx' },
        { fields: ['returned_at'], name: 'apr_returned_at_idx' },
      ],
    }
  );
  return AffiliateProductReturn;
};