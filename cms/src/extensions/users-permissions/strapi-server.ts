// The site has no visitor accounts: hide the users-permissions "User" table from the Content Manager menu
// (it stays in Settings → Users & Permissions plugin).
export default (plugin: any) => {
  const schema = plugin.contentTypes.user.schema;
  schema.pluginOptions = { ...(schema.pluginOptions || {}), 'content-manager': { visible: false } };
  return plugin;
};
