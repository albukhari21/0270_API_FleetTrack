/**
 * Helper format respons JSON standar SRS FleetTrack:
 * { status, message, data }
 */

const sendSuccess = (res, { statusCode = 200, message = 'Berhasil', data = null } = {}) => {
  return res.status(statusCode).json({
    status: 'success',
    message,
    data,
  });
};

const sendError = (res, { statusCode = 500, message = 'Terjadi kesalahan pada server', data = null } = {}) => {
  return res.status(statusCode).json({
    status: 'error',
    message,
    data,
  });
};

module.exports = {
  sendSuccess,
  sendError,
};
