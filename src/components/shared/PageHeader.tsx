interface PageHeaderProps {
  title: string
  description: string
  children?: React.ReactNode
}

export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <div className="flex items-end justify-between">
      <div className="space-y-1">
        <h2 className="text-4xl font-extrabold tracking-tight text-[#2b3437]">
          {title}
        </h2>
        <p className="text-[#586064]">
          {description}
        </p>
      </div>
      <div>{children}</div>
    </div>
  )
}
