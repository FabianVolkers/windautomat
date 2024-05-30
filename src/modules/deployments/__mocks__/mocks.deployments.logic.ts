import { mock } from "bun:test";

export const getDeployments = mock(() => {
  return [
    {
      id: "3655779f-72e5-4535-b944-f5e8ccbe55d6",
      application_id: "198be6e8-8dd3-4b15-b755-8f7aff1cef3e",
      version_installed: "24.1.1",
      auto_update: true,
      machine_id: "6d029daf-5a92-49f1-91ed-31e9c0db4e1f",
      application_update_available: false
    }
  ];
});
