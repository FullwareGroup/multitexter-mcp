const { listDocs } = require("../data/docsCatalog");

async function listApiDocsTool() {
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(
          {
            docs: listDocs(),
          },
          null,
          2,
        ),
      },
    ],
  };
}

module.exports = listApiDocsTool;
