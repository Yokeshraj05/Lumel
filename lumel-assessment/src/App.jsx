import React, { useState } from "react";
import TableComponent from "./components/table";

const initialData = [
  {
    id: "electronics",
    label: "Electronics",
    value: 1500,
    children: [
      { id: "phones", label: "Phones", value: 800 },
      { id: "laptops", label: "Laptops", value: 700 }
    ]
  },
  {
    id: "furniture",
    label: "Furniture",
    value: 1000,
    children: [
      { id: "tables", label: "Tables", value: 300 },
      { id: "chairs", label: "Chairs", value: 700 }
    ]
  }
];

const getInitialValueMap = (rows, map = {}) => {
  rows.forEach(row => {
    map[row.id] = row.value;
    if (row.children) getInitialValueMap(row.children, map);
  });
  return map;
};

const initialValueMap = getInitialValueMap(initialData);
export default function App() {
  const [data, setData] = useState(initialData);

  const recalcParentValues = rows => {
    return rows.map(row => {
      if (row.children?.length > 0) {
        const updatedChildren = recalcParentValues(row.children);
        const parentTotal = updatedChildren.reduce((sum, c) => sum + c.value, 0);
        return { ...row, children: updatedChildren, value: parentTotal };
      }
      return row;
    });
  };

  const findRowValue = (rows, id) => {
    for (let row of rows) {
      if (row.id === id) return row.value;
      if (row.children?.length) {
        const val = findRowValue(row.children, id);
        if (val !== null) return val;
      }
    }
    return null;
  };

  const updateValue = (rows, id, newValue) => {
    return rows.map(row => {
      if (row.id === id) {
        if (row.children && row.children.length > 0) {
          const currentTotal = row.children.reduce((sum, c) => sum + c.value, 0);
          let updatedChildren;
          if (currentTotal === 0) {
            const equalShare = newValue / row.children.length;
            updatedChildren = row.children.map(child => ({ ...child, value: equalShare }));
          } else {
            updatedChildren = row.children.map(child => {
              const percent = child.value / currentTotal;
              return { ...child, value: newValue * percent };
            });
          }
          return { ...row, value: newValue, children: updatedChildren };
        } else {
          return { ...row, value: newValue };
        }
      }
      if (row.children?.length > 0) {
        const updatedChildren = updateValue(row.children, id, newValue);
        const parentTotal = updatedChildren.reduce((sum, c) => sum + c.value, 0);
        return { ...row, children: updatedChildren, value: parentTotal };
      }
      return row;
    });
  };

  const handlePercent = (id, percent) => {
    setData(prev => {
      const currentVal = findRowValue(prev, id);
      const newVal = currentVal + (currentVal * percent) / 100;
      const updated = updateValue(prev, id, newVal);
      return recalcParentValues(updated);
    });
  };

  const handleValue = (id, val) => {
    setData(prev => {
      const updated = updateValue(prev, id, val);
      return recalcParentValues(updated);
    });
  };

   const getGrandTotal = rows => rows.reduce((sum, row) => sum + row.value, 0);


  const addVariance = (rows) => {
    return rows.map(row => {
      let children = row.children ? addVariance(row.children) : undefined;
      let value = row.value;
      if (children && children.length > 0) {
        value = children.reduce((sum, c) => sum + c.value, 0);
      }
      const initial = initialValueMap[row.id] || 0;
      let variance = undefined;
      if (initial !== 0) {
        variance = ((value - initial) / initial) * 100;
      } else if (value !== 0) {
        variance = 100;
      } else {
        variance = 0;
      }
      return { ...row, value, variance, children };
    });
  };

  const tableData = addVariance(recalcParentValues(data));

  return (
    <div style={{ padding: "20px" }}>
      <TableComponent
        data={tableData}
        handlePercent={handlePercent}
        handleValue={handleValue}
        getGrandTotal={getGrandTotal}
      />
    </div>
  );
}
