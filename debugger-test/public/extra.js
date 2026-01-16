console.log("Before:", window.DEBUG);

debugger;

window.DEBUG = "Changed by extra.js";

console.log("After:", window.DEBUG);