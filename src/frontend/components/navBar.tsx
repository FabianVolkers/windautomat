const navItems = [
  ["home", "homepage_alt.ico"],
  ["deployments", "directory_computer.ico"]
];

export const NavBar = () => (
  <nav>
    {navItems.map((i) => (
      <div class="nav-item">
        <img class="nav-icon" src={"./assets/" + i[1]} />
        <span>{i[0]}</span>
      </div>
    ))}
  </nav>
);
