import React, { useState } from "react";


const TableRow = ({ row, handlePercent, handleValue, level }) => {
  const [inputVal, setInputVal] = useState("");

  let varianceClass = "variance-zero";
  if (row.variance > 0.01) varianceClass = "variance-positive";
  if (row.variance < -0.01) varianceClass = "variance-negative";

  return (
    <>
      <tr>
  <td className="label-cell" style={{ paddingLeft: `${level * 20}px` }}>{row.label}</td>
  <td className="input-cell">
          <input
            type="number"
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
          />
        </td>
  <td className="action-cell">
          <button onClick={() => handlePercent(row.id, parseFloat(inputVal || 0))}>
            Allocation %
          </button>
          <button onClick={() => handleValue(row.id, parseFloat(inputVal || 0))}>
            Allocation Val
          </button>
        </td>
        <td>{row.value}</td>
        <td className={varianceClass}>{row.variance !== undefined ? `${row.variance.toFixed(2)}%` : '-'}</td>
      </tr>
      {row.children?.length > 0 &&
        row.children.map(child => (
          <TableRow
            key={child.id}
            row={child}
            handlePercent={handlePercent}
            handleValue={handleValue}
            level={level + 1}
          />
        ))}
    </>
  );
};

export default TableRow;
