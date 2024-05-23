let socket;

var term = new Terminal();
socket = new WebSocket(
  `ws://${window.location.host}/pty-socket?deployment=3655779f-72e5-4535-b944-f5e8ccbe55d6`
);
socket.onmessage = (event) => {
  term.write(event.data);
};
term.open(document.getElementById("terminal"));
//   term.write('Hello from \x1B[1;3;31mxterm.js\x1B[0m $ ')
function init() {
  if (term._initialized) {
    return;
  }

  term._initialized = true;

  term.prompt = () => {
    runCommand("\n");
  };
  setTimeout(() => {
    term.prompt();
  }, 300);

  term.onKey((keyObj) => {
    runCommand(keyObj.key);
  });
}

function runCommand(command) {
  socket.send(command);
}

init();
