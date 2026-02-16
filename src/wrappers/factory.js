const electronLogger = require("./electron.wrapper");
const backendLogger = require("./backend.wrapper");



const LoggerFactory = function (loggerName, logger){
	const logFunction = (level, message, extra = {}) =>{
		logger.log({
			level,
			message,
			...extra
		});
	}
	if (loggerName === "default") {
		return logFunction;
	}
	if (loggerName === "electron-application") {
		return electronLogger(logFunction);
	}
	if (loggerName === "backend"){
		return backendLogger(logFunction);
	}
	return logFunction;
}



module.exports = LoggerFactory;
