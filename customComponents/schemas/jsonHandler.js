// Node filesystem imports
const fs = require('node:fs');
const path = require('node:path');

// Function to check if an folder or file exist
function check(type, item) {
	// Falsy check
	if (!type || !item) return console.log('Faltando "type" ou "path" no json checker');

	// Path type system
	if (type == 'file') {
		// Get file path
		const filePath = path.join(__dirname, `../../${item}.json`);

		// Result
		return fs.existsSync(filePath) && fs.statSync(filePath).isFile()? true: false;
	} else if (type == 'folder') {
		// Get folder path
		const filePath = path.join(__dirname, `../../${item}`);

		// Result
		return fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()? true: false;
	} else {
		return console.log('Tipo inválido no parmetro! Use "file" ou "folder"');
	};
};

// Function to try save an file
function save(type, item, data) {
	// Falsy check
	if (!type || !item) return console.log('Faltando "type" ou "path" no json checker');

	// Path type system
	if (type == 'file') {
		// Get file path
		const filePath = path.join(__dirname, `../../${item}.json`);

		// Create file
		return fs.writeFileSync(filePath, JSON.stringify(data?? 'empty file', null, 4));
	} else if (type == 'folder') {
		// Get folder path
		const filePath = path.join(__dirname, `../../${item}`);

		// Create folder
		return fs.mkdirSync(folder, { recursive: true });
	} else{
		return console.log('Tipo inválido no parmetro! Use "file" ou "folder"');
	};
};

// Function to try load an file
function load(file) {
	// Get file path
	const filePath = path.join(__dirname, `../../${file}.json`);

	// Try load file
	try {
		// Load file data
		const data = fs.readFileSync(filePath, 'utf8');
		return JSON.parse(data);
	} catch (error) {
		return console.log(erro);
	};
};

// Final object
const jsonHandler = {
	check: check,
	save: save,
	load: load
};

module.exports = { jsonHandler };