'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable(
      { tableName: 'affiliate_product_returns', schema: 'affiliate' },
      {
        id: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
          primaryKey: true,
        },
        affiliate_product_id: { type: Sequelize.UUID, allowNull: false },
        affiliate_id: { type: Sequelize.UUID, allowNull: false },
        product_id: { type: Sequelize.UUID, allowNull: false },
        quantity_returned: { type: Sequelize.INTEGER, allowNull: false },
        quantity_before: { type: Sequelize.INTEGER, allowNull: false },
        quantity_after: { type: Sequelize.INTEGER, allowNull: false },
        reason: { type: Sequelize.TEXT, allowNull: true },
        returned_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.NOW,
        },
        recorded_by: { type: Sequelize.UUID, allowNull: false },
        created_at: { type: Sequelize.DATE, allowNull: false },
        updated_at: { type: Sequelize.DATE, allowNull: false },
      }
    );

    await queryInterface.addIndex(
      { tableName: 'affiliate_product_returns', schema: 'affiliate' },
      ['affiliate_id'],
      { name: 'apr_affiliate_id_idx' }
    );
    await queryInterface.addIndex(
      { tableName: 'affiliate_product_returns', schema: 'affiliate' },
      ['affiliate_product_id'],
      { name: 'apr_affiliate_product_id_idx' }
    );
    await queryInterface.addIndex(
      { tableName: 'affiliate_product_returns', schema: 'affiliate' },
      ['returned_at'],
      { name: 'apr_returned_at_idx' }
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable({
      tableName: 'affiliate_product_returns',
      schema: 'affiliate',
    });
  },
};