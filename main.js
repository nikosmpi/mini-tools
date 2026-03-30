const [,, arg1, arg2, arg3] = process.argv;

if (!arg1 || arg1 === "help") {
  console.log("Επελεξε το εργαλειο");
  console.log("help: Βοηθεια");
  console.log("png-to-svg - p2s: PNG to SVG Converter");
  process.exit(1);
}

if (arg1 === "png-to-svg" || arg1 === "p2s") {
	const potrace = require('potrace');
	const fs = require('fs');
	const params = {
		threshold: 128,       // Ρύθμιση ευαισθησίας (0-255)
		color: '#000000',   // Χρώμα γραμμής
		turdSize: 100,        // Αφαιρεί "θόρυβο" (μικρά στίγματα)
		optCurve: true,       // Βελτιστοποίηση καμπυλών
		optTolerance: 0.2,    // Ανοχή βελτιστοποίησης
	};
	const source = arg2 ? `./${arg2}.png` : "./source.png";
	const output = arg3 ? `./${arg3}.svg` : "./output.svg";
	potrace.trace(source, params, function (err, svg) {
		if (err) throw err;
		fs.writeFileSync(output, svg);
		console.log('Το SVG δημιουργήθηκε επιτυχώς!');
	});
}
