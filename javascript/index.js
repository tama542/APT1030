const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('Enter student name: ', name => {
  readline.question('Enter number of registered units: ', units => {
    const unitCount = parseInt(units);
    const status = unitCount > 7 ? "Overload - Approval Required" : "Registration Accepted";

    console.log("\n--- Final Summary ---");
    console.log(`Student Name: ${name}`);
    console.log(`Units: ${unitCount}`);
    console.log(`Status: ${status}`);

    readline.close();
  });
});



