const unlockForm = document.getElementById("unlock-form");
unlockForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const password = document.getElementById("master-password").value;

  if (password === "") {
    alert("Password must not be empty");
    return;
  }

  const response = await fetch("/json-rpc", {
    method: "POST",
    body: JSON.stringify({
      jsonrpc: "2.0",
      method: "unlock",
      params: {
        password: password
      },
      id: 3
    })
  });

  const result = await response.json();
  if (result.result === "success") {
    alert("success");
    window.location.replace("/home");
  } else {
    alert("Incorrect ");
  }
  console.log(result);
});
