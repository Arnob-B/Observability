const winston = require('winston');
const {getActiveIds} = require('./../otel');

const traceContextFormat = winston.format((info) => {
  const context = getActiveIds();
  if (context) {
		info.context = context
  }
  return info;
});

module.exports = {traceContextFormat};
