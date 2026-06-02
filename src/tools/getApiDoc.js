const { getDoc, listDocs } = require("../data/docsCatalog");

async function getApiDocTool(args) {
  const doc = getDoc(args.doc_key, {
    api_version: args.api_version,
    package_version: args.package_version,
    version_context: args.version_context,
  });

  if (!doc) {
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              error: `Unknown doc_key: ${args.doc_key}`,
              available_docs: listDocs(),
            },
            null,
            2,
          ),
        },
      ],
      isError: true,
    };
  }

  if (args.target_stack) {
    doc.sections = doc.sections.map((section) => {
      const preferredSnippet = section.code_snippets?.[args.target_stack]
        ? {
            stack: args.target_stack,
            code: section.code_snippets[args.target_stack],
          }
        : null;

      return {
        ...section,
        preferred_snippet: preferredSnippet,
      };
    });
  }

  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(doc, null, 2),
      },
    ],
  };
}

module.exports = getApiDocTool;
