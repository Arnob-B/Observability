function normalizeData(data){
	if (data === null || data === undefined) {
		return '';
	}
	if (data instanceof Error) {
		data = {
			name: data.name,
			message: data.message,
			stack: data.stack
		};
	}
	return data;
}

module.exports = { 
	normalizeData
};
