// Generic table. Each column: { key, header, render?(row), className? }.
//
// The outer .table-container lets the CSS measure the space the table really
// has. When that is too narrow for every column, rows stack into cards that
// use each cell's data-label.
function DataTable({ columns, rows, getRowKey = (row) => row.id, caption }) {
  return (
    <div className="table-container">
      <div className="table-wrap">
        <table className="data-table">
          {caption && <caption className="visually-hidden">{caption}</caption>}
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key} scope="col" className={col.className}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={getRowKey(row)}>
                {columns.map((col) => (
                  <td key={col.key} data-label={col.header} className={col.className}>
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DataTable
