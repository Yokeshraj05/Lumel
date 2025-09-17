import "./table.css";
import React from "react";
import TableRow from "./tableRow";
import GrandTotal from "./grandTotal";



const TableComponent = ({ data, handlePercent, handleValue, getGrandTotal }) => {
  return (
    <div className="table-container">
      <h1 style={{
        color: '#fff',
        fontSize: '2.5rem',
        fontWeight: 700,
        marginBottom: '2rem',
        letterSpacing: '1px',
        textAlign: 'center',
        textShadow: '0 2px 8px rgba(0,0,0,0.18)'
      }}>Hierarchical Table</h1>
      <table className="table-component">
        <thead>
          <tr>
            <th rowSpan="2">Label</th>
            <th colSpan="2">Input</th>
            <th rowSpan="2">Value</th>
            <th rowSpan="2">Variance (%)</th>
          </tr>
          <tr>
            <th>Actions</th>
            <th>Field</th>
          </tr>
        </thead>
        <tbody>
          {data.map(row => (
            <TableRow
              key={row.id}
              row={row}
              handlePercent={handlePercent}
              handleValue={handleValue}
              level={0}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableComponent;
