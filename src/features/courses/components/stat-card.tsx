import { cn } from '#/lib/utils'
import { Card, CardContent } from '#/components/ui/card'

interface StatCardProps {
  label: string
  value: string
  subValue: string
  icon: React.ReactNode
  color: 'primary' | 'emerald' | 'amber'
}

export function StatCard({
  label,
  value,
  subValue,
  icon,
  color,
}: StatCardProps) {
  const colorMap = {
    primary: 'bg-primary/10 text-primary',
    emerald: 'bg-emerald-100/80 text-emerald-700',
    amber: 'bg-amber-100/80 text-amber-700',
  }

  return (
    <Card className="overflow-hidden">
      <CardContent>
        <div className="flex items-center gap-4">
          <div
            className={cn(
              'flex size-12 items-center justify-center rounded-lg',
              colorMap[color],
            )}
          >
            {icon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                {label}
              </p>
              <div
                className={cn(
                  'size-1.5 rounded-full',
                  color === 'primary'
                    ? 'bg-primary'
                    : color === 'emerald'
                      ? 'bg-emerald-500'
                      : 'bg-amber-500',
                )}
              />
            </div>
            <p className="text-2xl font-black">{value}</p>
            <p className="text-xs font-medium text-muted-foreground">
              {subValue}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
