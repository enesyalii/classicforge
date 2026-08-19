document.getElementById("installer-link")?.addEventListener("click", (event) => {
  const hosted = window.CLASSICFORGE_INSTALLER;
  if (hosted) {
    event.currentTarget.href = hosted;
  }
});
