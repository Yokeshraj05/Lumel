import React from "react"
const GrandTotal = ({ total }) => (
	<tr className="grand-total-row">
		<td>Grand Total</td>
		<td colSpan={2}>{total}</td>
		<td colSpan={2}></td>
	</tr>
);

export default GrandTotal;
