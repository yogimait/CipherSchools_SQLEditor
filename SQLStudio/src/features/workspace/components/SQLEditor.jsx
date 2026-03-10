import Editor from "@monaco-editor/react";

function SQLEditor({ query, setQuery }) {

  return (
    <div className="sql-editor">

      <Editor
  height="250px"
  defaultLanguage="sql"
  value={query}
  onChange={(value) => setQuery(value)}
  theme="vs-dark"
/>

    </div>
  );
}

export default SQLEditor;