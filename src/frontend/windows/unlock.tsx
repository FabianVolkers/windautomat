import { Window } from "../components/window";

export const UnlockWindow = (props: any) => (
  <Window title="Unlock Windautomat" centered={true}>
    <form id="unlock-form">
      <div class="field-row-stacked" style="width: 200px">
        <input autofocus id="master-password" placeholder="Password" type="password" />
        <button id="unlock-button" type="submit">
          Unlock
        </button>
      </div>
    </form>
    <script src="./assets/unlock.js"></script>
  </Window>
);
