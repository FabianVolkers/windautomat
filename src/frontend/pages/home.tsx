import { Base } from "../components/base";
import { Window } from "../components/window";
import { DeploymentsWindow } from "../windows/deployments";

const Home = () => (
  <Base>
    <Window title="Home">
      <p>This is the widnaumtat</p>
    </Window>
    <DeploymentsWindow />
  </Base>
);

export const homePage = <Home />;
