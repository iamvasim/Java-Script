console.log("1");
setTimeout(() => {
    console.log("2");
  }, 1000);//This goes to Web API, then to the Callback Queue after 1 sec.
  //It does not block the code. JavaScript keeps running.


  console.log("3");



// +-------------------+
// |   Call Stack      |  ← Executes functions
// +-------------------+
// |   Web APIs        |  ← setTimeout, fetch, DOM
// +-------------------+
// |   Callback Queue  |  ← Tasks waiting to run
// +-------------------+
//        ↑
//        |  ← Event Loop moves tasks from queue to stack
//        |
//   Event Loop


console.log("Start");

Promise.resolve().then(() => {
  console.log("Promise resolved");
});

console.log("End");
