import { Window } from "../components/window";

export const UpdatePasswordWindow = (props: any) => (
  <Window title="Create Encrypted Key" centered={true}>
    <form id="unlock-form">
      <div class="field-row-stacked" style="width: 200px">
        <label for="old-password">Old Password</label>
        <input autofocus id="old-password" type="password" placeholder="Old Password" />
      </div>
      <div class="field-row-stacked" style="width: 200px">
        <label for="new-password">New Password</label>
        <input id="new-password" placeholder="New Password" type="password" />
      </div>
      <button id="unlock-button" type="submit">
        Update Password
      </button>
    </form>
    <script src="./assets/updatePassword.js"></script>
  </Window>
);
