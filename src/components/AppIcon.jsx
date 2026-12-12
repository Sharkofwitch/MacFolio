// A website presented as an app: rounded-square icon with a glyph,
// the way macOS/iOS show web apps in the Dock and on the Home Screen.
const AppIcon = ({ app, className = "" }) => (
  <span
    className={`web-app-icon ${className}`}
    style={{ background: app.bg, color: app.fg ?? "#fff" }}
    aria-hidden="true"
  >
    {app.glyph}
  </span>
);

export default AppIcon;
