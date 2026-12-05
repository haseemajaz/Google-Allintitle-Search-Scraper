module.exports = {
  version: "1.0",
  title: "Google Allintitle Search Scraper",
  description: "Check keyword competition in bulk with Google's allintitle: operator. Enter your Google API key and Custom Search Engine ID, point it at a keywords.txt file, and get allintitle result counts saved to Excel.",
  icon: "icon.png",
  menu: async (kernel) => {
    let installed = await kernel.exists(__dirname, "env")
    let installing = kernel.running(__dirname, "install.json")
    if (installing) {
      return [{ default: true, icon: "fa-solid fa-plug", text: "Installing", href: "install.json" }]
    } else if (installed) {
      let running = kernel.running(__dirname, "start.json")
      if (running) {
        return [{ default: true, icon: "fa-solid fa-terminal", text: "Running", href: "start.json" }]
      } else {
        return [
          { default: true, icon: "fa-solid fa-power-off", text: "Start", href: "start.json" },
          { icon: "fa-solid fa-arrow-rotate-right", text: "Update", href: "update.json" },
          { icon: "fa-solid fa-trash", text: "Reset", href: "reset.json" }
        ]
      }
    } else {
      return [{ default: true, icon: "fa-solid fa-plug", text: "Install", href: "install.json" }]
    }
  }
}
