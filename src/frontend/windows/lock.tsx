import { Window } from "../components/window";

export const LockWindow = (props: any) => (
  <Window title="Create Encrypted Key">
    <form id="unlock-form">
      <div class="field-row-stacked" style="width: 200px">
        <label for="bitwarden-secret">Bitwarden Secret Key</label>
        <input id="bitwarden-secret" type="text" />
      </div>
      <div class="field-row-stacked" style="width: 200px">
        <label for="password">Password</label>
        <input id="password" type="password" />
      </div>
      <button id="unlock-button" type="submit">
        Set Password
      </button>
    </form>
    <script src="./assets/lock.js"></script>
  </Window>
);
