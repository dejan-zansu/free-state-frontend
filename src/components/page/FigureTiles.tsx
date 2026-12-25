import EnergyIcon, { type EnergyIconName } from '@/components/icons/EnergyIcon'

export type FigureTile = {
  icon: EnergyIconName
  value: string
  label: string
}

const FigureTiles = ({
  items,
  note,
}: {
  items: FigureTile[]
  note?: string
}) => (
  <>
    <dl className="mt-12 grid gap-6 md:grid-cols-3" aria-live="polite">
      {items.map(({ icon, value, label }) => (
        <div
          key={label}
          className="flex flex-col rounded-[20px] bg-[linear-gradient(180deg,#DCE6E1_0%,#C3D5CD_100%)] p-6 sm:p-8"
        >
          <dt className="order-last mt-2 text-base tracking-[-0.02em] text-foreground/80">
            {label}
          </dt>
          <dd>
            <EnergyIcon name={icon} size={64} />
            <span className="mt-6 block text-3xl lg:text-[40px] font-medium tabular-nums">
              {value}
            </span>
          </dd>
        </div>
      ))}
    </dl>
    {note && (
      <p className="mt-6 max-w-[860px] text-base tracking-[-0.02em] text-foreground/80">
        {note}
      </p>
    )}
  </>
)

export default FigureTiles
