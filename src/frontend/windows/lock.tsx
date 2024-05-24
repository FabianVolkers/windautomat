import { Window } from "../components/window";

export const LockWindow = (props: any) => (
  <Window title="Create Encrypted Key" centered={true}>
    <form id="unlock-form">
      <div class="field-row-stacked" style="width: 200px">
        <label for="bitwarden-access-token">Bitwarden Secret Key</label>
        <input id="bitwarden-access-token" type="text" />
      </div>
      <div class="field-row-stacked" style="width: 200px">
        <label for="master-password">Password</label>
        <input id="master-password" type="password" />
      </div>
      <button id="unlock-button" type="submit">
        Set Password
      </button>
    </form>
    <script src="./assets/lock.js"></script>
  </Window>
);
