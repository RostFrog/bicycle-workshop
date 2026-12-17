const path = require("path");

const serverRoot = path.resolve(__dirname, "../..");
const projectRoot = path.resolve(serverRoot, "..");

module.exports = {
  serverRoot,
  projectRoot,
  dataDir: path.join(serverRoot, "data"),
  uploadsDir: path.join(serverRoot, "uploads"),
  clientDist: path.join(projectRoot, "client", "dist")
};
