import { cn } from '@/lib/utils'

interface DataTableProps {
  headers: string[]
  rows: { label: string; cells: string[] }[]
  strongLast?: boolean
  note?: string
}

const DataTable = ({
  headers: [firstHeader, ...headers],
  rows,
  strongLast = false,
  note,
}: DataTableProps) => (
  <>
    <table className="block w-full text-left text-foreground md:table">
      <thead className="hidden md:table-header-group">
        <tr className="border-b border-foreground/40">
          {[firstHeader, ...headers].map(header => (
            <th
              key={header}
              scope="col"
              className="py-4 pr-6 text-base font-medium text-foreground/80"
            >
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block md:table-row-group">
        {rows.map(row => (
          <tr
            key={row.label}
            className="block border-b border-foreground/20 py-6 md:table-row md:py-0"
          >
            <th
              scope="row"
              className="block pb-3 text-[22px] font-bold md:table-cell md:py-6 md:pr-6 md:text-lg"
            >
              {row.label}
            </th>
            {row.cells.map((cell, index) => (
              <td
                key={headers[index]}
                className="flex justify-between gap-6 py-1.5 text-base tabular-nums md:table-cell md:py-6 md:pr-6 md:text-lg"
              >
                <span className="max-w-[45%] shrink-0 text-foreground/80 md:hidden">
                  {headers[index]}
                </span>
                <span
                  className={cn(
                    'min-w-0 text-right wrap-break-word max-[359px]:hyphens-auto md:text-left',
                    cell.length <= 16 && 'md:whitespace-nowrap',
                    strongLast && index === row.cells.length - 1 && 'font-bold'
                  )}
                >
                  {cell}
                </span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    {note && (
      <p className="mt-6 max-w-[860px] text-base tracking-[-0.02em] text-foreground/80">
        {note}
      </p>
    )}
  </>
)

export default DataTable
