export const enabledCommands: any = {
  db: {
    migrate: () => console.log("migrate"),
    init: () => console.log("init"),
    drop: () => console.log("drop")
  },
  matrix: {
    auth: () => console.log("auth")
  }
};
