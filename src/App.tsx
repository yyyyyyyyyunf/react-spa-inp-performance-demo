import { usePath } from "./utils/use-client-router";

import { TasksPage } from "./pages/tasks";
import { LoginPage } from "./pages/login";
import { SettingsPage } from "./pages/settings";

function App() {
  const path = usePath();

  if (path.startsWith("/settings")) {
    return <SettingsPage />;
  }

  switch (path) {
    case "/login":
      return <LoginPage />;
    default:
      return <TasksPage />;
  }
}

export default App;

