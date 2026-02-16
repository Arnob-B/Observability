const { traceExecution, traceAsyncExecution, startTracedExecution } = require("./otel");
const {attachHooksOnTransport} = require("./logger");
const Observability = require("./observability");


module.exports = {
	Observability,
	traceExecution,
	traceAsyncExecution,
	startTracedExecution,
	attachHooksOnTransport
}
