// Import rules between the projects of the monorepo. A new rule says why in a comment.
module.exports = {
  forbidden: [
    { name: "no-cycles", severity: "error", from: {}, to: { circular: true } },
    { name: "no-unresolved", severity: "error", from: {}, to: { couldNotResolve: true } },
    {
      // A package is a library: it never reaches into a deployable.
      name: "packages-do-not-import-apps",
      severity: "error",
      from: { path: "^packages/" },
      to: { path: "^apps/" },
    },
    {
      // The atoms render to static markup (pages without JS): from the icons they take the named
      // exports, never the whole catalog.
      name: "ui-atoms-stay-static",
      severity: "error",
      from: { path: "^packages/ui/" },
      to: { path: "^packages/icons/src/catalog\\.ts$" },
    },
    {
      // The primitives sit below the blocks (StackForge DEC-0157): a block may use a primitive, never
      // the other way. Only the index barrel re-exports the blocks.
      name: "ui-primitives-do-not-import-blocks",
      severity: "error",
      from: {
        path: "^packages/ui/src/",
        pathNot: "^packages/ui/src/(blocks/|index\\.ts$)|\\.test\\.tsx?$",
      },
      to: { path: "^packages/ui/src/blocks/" },
    },
  ],
  options: {
    doNotFollow: { path: "(^|/)(node_modules|dist)/" },
    exclude: "(^|/)(node_modules|dist|\\.astro|\\.wrangler)/",
    tsPreCompilationDeps: true,
    tsConfig: { fileName: "tsconfig.json" },
    enhancedResolveOptions: {
      exportsFields: ["exports"],
      conditionNames: ["import", "types", "default"],
    },
  },
};
