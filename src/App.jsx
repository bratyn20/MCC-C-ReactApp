import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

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

  const findNode = (node, id, parent = null, path = []) => {
    if (node.id === id) {
      return { node, parent, path };
    }

    for (let i = 0; i < node.children.length; i++) {
      const child = node.children[i];
      const result = findNode(child, id, node, [...path, i]);
      if (result) return result;
    }

    return null;
  };

  // Добавление нового узла
  const addNode = (parentId) => {
    if (!newNodeName.trim()) return;

    const newTree = JSON.parse(JSON.stringify(tree));
    const found = findNode(newTree, parentId);

    if (found) {
      const newNode = {
        id: Date.now(),
        name: newNodeName,
        children: [],
      };

      found.node.children.push(newNode);
      setTree(newTree);
      setNewNodeName("");
      setAddingId("");
    }
  };

  // Удаление узла
  const deleteNode = (id) => {
    if (id === tree.id) {
      alert("Нельзя удалить корневой узел");
      return;
    }

    const newTree = JSON.parse(JSON.stringify(tree));
    const found = findNode(newTree, id);

    if (found && found.parent) {
      found.parent.children = found.parent.children.filter(
        (child) => child.id !== id
      );
      setTree(newTree);
    }
  };

  // Начало редактирования
  const startEdit = (id, currentName) => {
    setEditingId(id);
    setEditName(currentName);
  };

  // Начало добавления
  const startAdd = (id) => {
    setAddingId(id);
  };

  // Сохранение редактирования
  const saveEdit = (id) => {
    if (!editName.trim()) return;

    const newTree = JSON.parse(JSON.stringify(tree));
    const found = findNode(newTree, id);

    if (found) {
      found.node.name = editName;
      setTree(newTree);
      setEditingId(null);
      setEditName("");
    }
  };

  // Отмена редактирования
  const cancelEdit = () => {
    setEditingId(null);
    setEditName("");
  };

  const cancelAdd = () => {
    setAddingId(null);
    setAddName("");
  };

  // Сброс к начальному состоянию
  const resetTree = () => {
    setTree(initialTree);
    setEditingId(null);
    setEditName("");
    setNewNodeName("");
  };

  const renderTree = (node) => {
    let nodeContent;

    if (editingId === node.id) {
      nodeContent = (
        <div className="edit-form">
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            className="edit-input"
            autoFocus
          />
          <button onClick={() => saveEdit(node.id)} className="btn save-btn">
            ✓
          </button>
          <button onClick={cancelEdit} className="btn cancel-btn">
            ✕
          </button>
        </div>
      );
    } else if (addingId === node.id) {
      nodeContent = (
        <div className="node-display">
          <span className="node-name">{node.name}</span>
          <div className="edit-form">
            <input
              type="text"
              value={newNodeName}
              onChange={(e) => setNewNodeName(e.target.value)}
              className="add-input"
              autoFocus
            />
            <button onClick={() => addNode(node.id)} className="btn save-btn">
              ✓
            </button>
            <button onClick={cancelAdd} className="btn cancel-btn">
              ✕
            </button>
          </div>
        </div>
      );
    } else {
      nodeContent = (
        <div className="node-display">
          <span className="node-name">{node.name}</span>
          <div className="node-actions">
            <button
              onClick={() => startEdit(node.id, node.name)}
              className="btn edit-btn"
            >
              ✏️
            </button>
            <button
              onClick={() => deleteNode(node.id)}
              className="btn delete-btn"
            >
              🗑️
            </button>
            <button onClick={() => startAdd(node.id)} className="btn add-btn">
              ➕
            </button>
          </div>
        </div>
      );
    }

    return (
      <div key={node.id} className="tree-node">
        <div className="node-content">{nodeContent}</div>

        {node.children.length > 0 && (
          <div className="children">
            {node.children.map((child) => renderTree(child))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="tree-app">
      <header className="app-header">
        <h1>Древовидная структура</h1>
        <button onClick={resetTree} className="btn reset-btn">
          🔄 Сбросить
        </button>
      </header>

      <div className="tree-container">{renderTree(tree)}</div>

      {!addingId && (
        <div className="add-node-section">
          <input
            type="text"
            value={newNodeName}
            onChange={(e) => setNewNodeName(e.target.value)}
            placeholder="Введите название нового узла"
            className="add-input"
          />
          <button onClick={() => addNode(tree.id)} className="btn add-root-btn">
            Добавить в корень
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
