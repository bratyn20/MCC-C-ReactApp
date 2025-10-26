import { useState } from "react";
import "./App.css";
import TreeContainer from "./components/TreeContainer";
import AddNodeSection from "./components/AddNodeSection";
import Header from "./components/Header";

function App() {
  const initialTree = {
    id: 1,
    name: "Корневая папка",
    children: [
      {
        id: 2,
        name: "Документы",
        children: [
          { id: 3, name: "Работа", children: [] },
          { id: 4, name: "Личное", children: [] },
        ],
      },
      {
        id: 5,
        name: "Изображения",
        children: [
          { id: 6, name: "Фотографии", children: [] },
          { id: 7, name: "Иконки", children: [] },
        ],
      },
    ],
  };

  const [tree, setTree] = useState(initialTree);
  const [editingId, setEditingId] = useState(null);
  const [addingId, setAddingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [newNodeName, setNewNodeName] = useState("");

  const resetTree = () => {
    setTree(initialTree);
    setEditingId(null);
    setEditName("");
    setNewNodeName("");
  };

  return (
    <div className="tree-app">
      <Header onReset={resetTree} />

      <TreeContainer
        tree={tree}
        setTree={setTree}
        editingId={editingId}
        setEditingId={setEditingId}
        addingId={addingId}
        setAddingId={setAddingId}
        editName={editName}
        setEditName={setEditName}
        newNodeName={newNodeName}
        setNewNodeName={setNewNodeName}
      />

      {!addingId && (
        <AddNodeSection
          newNodeName={newNodeName}
          setNewNodeName={setNewNodeName}
          onAddNode={() => {
            if (newNodeName.trim()) {
              const newTree = JSON.parse(JSON.stringify(tree));
              const newNode = {
                id: Date.now(),
                name: newNodeName,
                children: [],
              };
              newTree.children.push(newNode);
              setTree(newTree);
              setNewNodeName("");
            }
          }}
        />
      )}
    </div>
  );
}

export default App;
