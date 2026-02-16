const {normalizeData} = require('../helper');

const log = (logFunction)=>{
	return {
		info: (msg, data = null) => logFunction('info', msg, {process:'main', data:normalizeData(data)}),
		error: (msg, data = null) => logFunction('warn', msg, {process:'main', data:normalizeData(data)}),
		debug: (msg, data = null) => logFunction('debug', msg, {process:'main', data:normalizeData(data)}),
		warn: (msg, data = null) => logFunction('warn', msg, {process:'main', data:normalizeData(data)}),

		renderer: {
			info: (msg, data) => logFunction('info', msg, {process:'renderer', data:normalizeData(data)}),
			error: (msg, data) => logFunction('error', msg, {process:'renderer', data:normalizeData(data)}),
			warn: (msg, data) => logFunction('warn', msg, {process:'renderer', data:normalizeData(data)}),
			debug: (msg, data) => logFunction('debug', msg, {process:'renderer', data:normalizeData(data)}),
		}
	};
} 

module.exports = log;
