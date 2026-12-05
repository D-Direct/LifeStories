import AppShell from "./app/AppShell";
import Auth from "./screens/Auth";
import Contribute from "./screens/Contribute";
import Landing from "./screens/Landing";
import Setup from "./screens/Setup";
import { StoreProvider, useStore } from "./store";
import { Icon } from "./ui";

function Screen() {
  const { screen } = useStore();
  if (screen === "landing") return <Landing />;
  if (screen === "login" || screen === "signup") return <Auth mode={screen} />;
  if (screen === "setup") return <Setup />;
  if (screen === "contribute") return <Contribute />;
  return <AppShell />;
}

function Router() {
  const { toast } = useStore();
  return (
    <>
      <Screen />
      {toast && <div className="toast" role="status"><Icon name="check" size={18} /> {toast}</div>}
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Router />
    </StoreProvider>
  );
}
