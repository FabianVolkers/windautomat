import { Window } from "../components/window";

export const DeploymentsWindow = (props: any) => (
  <Window title="Deployments">
    <aside>
      <ul class="tree-view">
        <li>
          <details open>
            <summary>Oerenburg</summary>
            <ul>
              <li>OPNsense @ 123</li>
            </ul>
          </details>
        </li>
      </ul>
    </aside>
    <div style="width: 100%">
      <menu role="tablist">
        <li role="tab" aria-selected="true">
          <a href="#">Overview</a>
        </li>
        <li role="tab">
          <a href="#tabs">Shell</a>
        </li>
        <li role="tab">
          <a href="#tabs">Logs</a>
        </li>
      </menu>
      <div class="window" role="tabpanel">
        <div class="window-body tab-window-body">
          <div id="terminal"></div>
          <script src="/assets/xterm.js"></script>
          <script src="./assets/terminal.js"></script>
        </div>
      </div>
    </div>
  </Window>
);
