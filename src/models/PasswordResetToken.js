const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

/**
 * Never stores the raw reset token - only its SHA-256 hash (see
 * services/passwordResetService.js), same principle as password storage
 * itself. `usedAt` is the single-use flag (null = still usable); a token
 * is valid only while `usedAt` is null AND `expiresAt` is in the future.
 * Old/used/expired rows are left in place as a trail of reset activity
 * rather than deleted - they carry no recoverable secret once hashed.
 */
class PasswordResetToken extends Model {}

PasswordResetToken.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    tokenHash: { type: DataTypes.STRING, allowNull: false, unique: true },
    expiresAt: { type: DataTypes.DATE, allowNull: false },
    usedAt: { type: DataTypes.DATE },
  },
  { sequelize, modelName: 'PasswordResetToken', tableName: 'password_reset_tokens', updatedAt: false }
);

module.exports = PasswordResetToken;
