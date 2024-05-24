const unlockForm = document.getElementById("unlock-form");
unlockForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const password = document.getElementById("master-password").value;
  const bitwardenAccessToken = document.getElementById("bitwarden-access-token").value;

  if (password === "" || bitwardenAccessToken === "") {
    alert("Fields must not be empty");
    return;
  }

  const response = await fetch("/json-rpc", {
    method: "POST",
    body: JSON.stringify({
      jsonrpc: "2.0",
      method: "lock",
      params: {
        password: password,
        secret: bitwardenAccessToken
      },
      id: 3
    })
  });

  const result = await response.json();
  if (result.result === "success") {
    alert("success");
    window.location.replace("/");
  } else {
    alert("Incorrect ");
  }
  console.log(result);
});
