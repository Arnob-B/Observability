const { normalizeData } = require('../helper');

const log = (logFunction)=> {return {
	info: (msg, data = null) => logFunction('info', msg, {data:normalizeData(data)}),
	warn: (msg, data = null) => logFunction('warn', msg, {data:normalizeData(data)}),
	error: (msg, data = null) => logFunction('error', msg, {data:normalizeData(data)}),
	debug: (msg, data = null) => logFunction('debug', msg, {data:normalizeData(data)}),
}};

module.exports =  log;
