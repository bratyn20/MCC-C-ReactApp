export const findNode = (node, id, parent = null, path = []) => {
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
