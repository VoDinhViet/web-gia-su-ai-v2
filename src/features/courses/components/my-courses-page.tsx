import {
  MdOutlineArrowRightAlt,
  MdOutlineCheckCircle,
  MdOutlineGridView,
  MdOutlineLanguage,
  MdOutlinePlayCircle,
  MdOutlineSort,
  MdOutlineStars,
  MdOutlineTrendingUp,
} from 'react-icons/md'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'

import { CourseCard } from './course-card'
import { StatCard } from './stat-card'

export default function MyCoursesPage() {
  return (
    <div className="space-y-10">

      {/* Statistics Section */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <StatCard
          label="ĐANG HỌC"
          value="12"
          subValue="Khóa học tích cực"
          icon={<MdOutlinePlayCircle className="size-5" />}
          color="primary"
        />
        <StatCard
          label="HOÀN THÀNH"
          value="08"
          subValue="Đã tốt nghiệp"
          icon={<MdOutlineCheckCircle className="size-5" />}
          color="emerald"
        />
        <StatCard
          label="CHỨNG CHỈ"
          value="05"
          subValue="Kỹ năng đạt được"
          icon={<MdOutlineStars className="size-5" />}
          color="amber"
        />
      </section>

      <Card>
        <CardHeader>
          <CardTitle className="font-bold capitalize">
            Khóa học của tôi
          </CardTitle>
          <CardDescription>
            Tiếp tục hành trình chinh phục tri thức của bạn
          </CardDescription>
          <CardAction>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-1">
                <Button variant="secondary" size="sm">
                  Tất cả
                </Button>
                <Button variant="ghost" size="sm">
                  Đang học
                </Button>
                <Button variant="ghost" size="sm">
                  Đã hoàn thành
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <MdOutlineSort className="size-4" />
                  Sắp xếp
                </Button>
                <Button variant="outline" size="icon">
                  <MdOutlineGridView className="size-4" />
                </Button>
              </div>
            </div>
          </CardAction>
        </CardHeader>
        <CardContent>
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            <CourseCard
              id="1"
              category="Công nghệ"
              status="Đang học"
              title="Lập trình Python từ cơ bản đến nâng cao"
              instructor="ThS. Nguyễn Thành Nam"
              progress={65}
              thumbnail="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=800&auto=format&fit=crop"
            />
            <CourseCard
              id="2"
              category="Dữ liệu"
              status="Đang học"
              title="Phân tích dữ liệu với SQL và Power BI"
              instructor="TS. Lê Thị Mai Anh"
              progress={28}
              thumbnail="https://images.unsplash.com/photo-1543286386-713bdd548da4?q=80&w=800&auto=format&fit=crop"
            />
            <CourseCard
              id="3"
              category="Kỹ năng mềm"
              status="Hoàn thành"
              title="Kỹ năng viết báo cáo khoa học chuẩn quốc tế"
              instructor="GS. Trần Hữu Phúc"
              progress={100}
              thumbnail="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=800&auto=format&fit=crop"
            />
          </section>
        </CardContent>
      </Card>

      {/* Explore More - Bento Grid */}
      <section className="space-y-8 pt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black tracking-tight text-foreground">
            Khám phá thêm
          </h2>
          <Button variant="link" className="gap-1 font-bold text-primary">
            Xem tất cả gợi ý <MdOutlineArrowRightAlt className="size-5" />
          </Button>
        </div>
        <div className="grid h-[500px] grid-cols-1 gap-6 md:grid-cols-12">
          {/* Main Feature */}
          <Card className="group relative overflow-hidden ring-0 md:col-span-12 lg:col-span-7">
            <img
              alt="Feature"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/80 via-black/20 to-transparent p-10">
              <Badge className="mb-4 w-fit border-none bg-amber-500 text-white">
                Nổi bật
              </Badge>
              <h3 className="mb-2 text-3xl font-black leading-tight text-white">
                Design Thinking cho quản lý dự án
              </h3>
              <p className="mb-6 max-w-md text-sm font-medium text-white/80">
                Học cách giải quyết các vấn đề phức tạp theo phương pháp của các
                công ty hàng đầu.
              </p>
              <Button className="w-fit" size="lg">
                Đăng ký ngay
              </Button>
            </div>
          </Card>

          <div className="flex flex-col gap-6 md:col-span-12 lg:col-span-5">
            {/* AI Card */}
            <Card className="group relative flex-1 overflow-hidden border-none bg-blue-900">
              <img
                alt="AI"
                className="absolute inset-0 size-full object-cover opacity-30 transition-opacity group-hover:opacity-40"
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop"
              />
              <div className="relative flex h-full flex-col justify-between p-8">
                <div>
                  <h4 className="mb-2 text-xl font-bold text-white">
                    Trí tuệ nhân tạo (AI) căn bản
                  </h4>
                  <p className="text-sm font-medium text-white/70">
                    Cập nhật xu hướng công nghệ mới nhất 2024.
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black uppercase tracking-wider text-white">
                    Mới nhất
                  </span>
                  <div className="flex size-10 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur">
                    <MdOutlineTrendingUp className="size-6" />
                  </div>
                </div>
              </div>
            </Card>

            {/* Language Card */}
            <Card className="flex-1">
              <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MdOutlineLanguage className="size-6" />
                </div>
                <div className="space-y-1">
                  <CardTitle className="text-lg font-bold">
                    Tiếng Anh Giao Tiếp IELTs 7.5+
                  </CardTitle>
                  <CardDescription>
                    Lộ trình tinh gọn dành cho người bận rộn.
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="size-8 rounded-full border-2 border-background bg-muted"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    +2.4k học viên
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

