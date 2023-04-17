export const moveItemWithinArray = (arr, item, newIndex) => {
  const arrClone = [...arr];
  const oldIndex = arrClone.indexOf(item);
  arrClone.splice(newIndex, 0, arrClone.splice(oldIndex, 1)[0]);
  return arrClone;
};

export const insertItemIntoArray = (arr, item, index) => {
  const arrClone = [...arr];
  arrClone.splice(index, 0, item);
  return arrClone;
};

export const updateArrayItemById = (arr, itemId, fields) => {
  let arrClone = arr.map(item => {
    if (item.id == itemId) {
      item = { ...item, ...fields }
    }
    return item
  })
  return arrClone;
};

export const sortByNewest = (items, sortField) => {
  if (items) {
    return items.sort((a, b) => -a[sortField].localeCompare(b[sortField]));
  } else {
    return []
  }
}
