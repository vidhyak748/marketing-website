import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import type { ApproachTileBlock } from '@/payload-types'

type Props = Omit<ApproachTileBlock, 'blockType' | 'id' | 'blockName'> & { className?: string }

export function ApproachTile({ tags, eyebrow, title, className }: Props) {
  return (
    <Card
      className={cn(
        'relative isolate min-h-64 justify-between md:min-h-52 bg-linear-to-br from-sand via-blush to-coral text-foreground lg:min-h-0',
        className,
      )}
    >
      {/* Soft petal glow, decorative only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-radial-[at_90%_100%] from-petal/40 to-transparent to-70%"
      />
      <CardHeader>
        {tags?.length ? (
          <div className="flex flex-wrap gap-2">
            {tags.map((item, i) => (
              <Badge key={item.id ?? i} variant={i === 0 ? 'outline' : 'default'}>
                {item.tag}
              </Badge>
            ))}
          </div>
        ) : null}
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <CardDescription className="text-sm font-medium text-foreground">{eyebrow}</CardDescription>
        <Separator className="bg-foreground/25" />
        <CardTitle className="text-balance text-2xl leading-tight font-medium sm:text-3xl lg:text-2xl xl:text-3xl">
          {title}
        </CardTitle>
      </CardContent>
    </Card>
  )
}
