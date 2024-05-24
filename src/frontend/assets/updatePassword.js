const unlockForm = document.getElementById("unlock-form");
unlockForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const newPassword = document.getElementById("new-password").value;
  const oldPassword = document.getElementById("old-password").value;

  if (newPassword === "" || oldPassword === "") {
    alert("Fields must not be empty");
    return;
  }

  const response = await fetch("/json-rpc", {
    method: "POST",
    body: JSON.stringify({
      jsonrpc: "2.0",
      method: "updatePassword",
      params: {
        newPassword,
        oldPassword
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
