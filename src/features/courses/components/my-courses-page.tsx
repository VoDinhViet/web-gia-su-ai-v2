import {
  MdOutlineArrowForward,
  MdOutlineArrowRightAlt,
  MdOutlineCheckCircle,
  MdOutlineGridView,
  MdOutlineHistory,
  MdOutlineLanguage,
  MdOutlinePlayCircle,
  MdOutlineSort,
  MdOutlineStars,
  MdOutlineTrendingUp,
} from 'react-icons/md'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Card, CardContent } from '#/components/ui/card'
import { Progress } from '#/components/ui/progress'

export default function MyCoursesPage() {
  return (
    <>
      {/* Header Section */}
      <section className="mb-10 flex flex-col gap-6 justify-between md:flex-row md:items-end">
        <div>
          <h1 className="mb-2 text-4xl font-extrabold tracking-tight text-[#1E293B]">
            Khóa học của tôi
          </h1>
          <p className="font-medium text-[#64748B]">
            Chào mừng trở lại! Tiếp tục hành trình chinh phục tri thức của bạn.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <StatCard
            label="ĐANG HỌC"
            value="12"
            icon={<MdOutlinePlayCircle className="size-5" />}
            iconColor="text-blue-700"
            iconBg="bg-blue-100"
          />
          <StatCard
            label="HOÀN THÀNH"
            value="08"
            icon={<MdOutlineCheckCircle className="size-5" />}
            iconColor="text-emerald-700"
            iconBg="bg-emerald-100"
          />
          <StatCard
            label="CHỨNG CHỈ"
            value="05"
            icon={<MdOutlineStars className="size-5" />}
            iconColor="text-amber-700"
            iconBg="bg-amber-100"
          />
        </div>
      </section>

      {/* Filters & Tools */}
      <section className="mb-12 flex items-center justify-between rounded-3xl bg-[#F8FAFC] p-2">
        <div className="flex gap-1">
          <Button
            variant="ghost"
            className="rounded-2xl bg-white px-6 py-2.5 text-sm font-bold shadow-sm"
          >
            Tất cả
          </Button>
          <Button
            variant="ghost"
            className="rounded-2xl px-6 py-2.5 text-sm font-semibold text-[#64748B] hover:bg-white/50"
          >
            Đang học
          </Button>
          <Button
            variant="ghost"
            className="rounded-2xl px-6 py-2.5 text-sm font-semibold text-[#64748B] hover:bg-white/50"
          >
            Đã hoàn thành
          </Button>
        </div>
        <div className="flex items-center gap-3 pr-2">
          <Button
            variant="ghost"
            className="flex items-center gap-2 rounded-2xl bg-white p-2.5 text-sm font-medium text-[#64748B] shadow-sm hover:text-[#0047AB]"
          >
            <MdOutlineSort className="size-5" />
            Sắp xếp
          </Button>
          <Button
            variant="ghost"
            className="rounded-2xl bg-white p-2.5 text-[#64748B] shadow-sm hover:text-[#0047AB]"
          >
            <MdOutlineGridView className="size-5" />
          </Button>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="mb-16 grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-3">
        {/* Course Card 1: Active */}
        <CourseCard
          category="Công nghệ"
          status="Đang học"
          title="Lập trình Python từ cơ bản đến nâng cao"
          instructor="ThS. Nguyễn Thành Nam"
          instructorImage="https://lh3.googleusercontent.com/aida-public/AB6AXuCKWAuU78jMMU9fKZPInDVstIheoKd1yiQ2ug3D5ieXWEok63sMonaMTEe3LTOTgiohpCTXzEVQzCCdkaIi6liq5JpZPJQHMSlHfeHwBCtuslGisuYQdn4xGi1OBYIyEmpLqio7YB-MFMtDZ-qGggcW9Gt9BJK8MACwtC5uG8eJYEHMgy3p7OX_lVROLf5ZH1MJiUV-UI3raUQoXR2cdAwAaGONCI8AeRd0pr6jJZt6GOMOPx8GYxYVQi_Wo3VlZ6c6L38azaz4l2w"
          progress={65}
          thumbnail="https://lh3.googleusercontent.com/aida-public/AB6AXuCZjpsj9J0Jkn6OEL4JomV5A8zcuK0b-nzEbl99gZkbXZXp5zwCN2E0-QE_RwFEvbkUtV2Dyg0elPIZu5-Eik5Lu7P_yRP8rvS8ogVQgl0D4Jqy3GikHZ75hDOx561y4rGOi7XYW5jemZtobZYP_0K3oeOblyDunMCM12evdJxbJnVSySou6sizuTDqp7e53Y2buLE1oUCYRmIWYZhlpR1XCE4ehu3ly3sMf49y5mrKmimk7zk8Sw3qaWAuibMgk3L3cuiOs5oS-vo"
          primaryAction="Tiếp tục học"
        />
        {/* Course Card 2: Active */}
        <CourseCard
          category="Dữ liệu"
          status="Đang học"
          title="Phân tích dữ liệu với SQL và Power BI"
          instructor="TS. Lê Thị Mai Anh"
          instructorImage="https://lh3.googleusercontent.com/aida-public/AB6AXuDOZT-JoO3uhMCVGlLIEl4c3P1Agl91M9kmdoPV6IFtaW9U3bVgJhyk5Z3O9x8zm6n91uuMD5_6z9ywsCD90VrIwG3yLpkRNO6ghiQrw1OaffLdjxnBpZlmb5WnYGL07qvi47qZJC1IYsYFMFjnuy77RAXPAJCYPZ_Sag9saGR3rU8csIfJb7WdWAGff_OL2qxAqXrcAM7SExvjrCpfbmohb9CVfgM15XKFeGLLw-zB2eqIBcGZifCm5ZbSKj8F7xVuegrTYRER4h0"
          progress={28}
          thumbnail="https://lh3.googleusercontent.com/aida-public/AB6AXuCwNyAg8v61aksRhIaWAhVhsbrwdGfNiRNd7npNfQ8VZOB13kjr9rTzam4Ux4aD_DmKWO8D1fKBiAANRX4KO4Q7Eudw73ztZhQyEuh49OOjRYebRAYh29RP3sG18Rct7X1AO26F-6XNkag9MzFY3dCX6NSoCu9cMG4wSsJsLNMMVVYV9rjERJMNcXzt6EZl1kWVXbNLKBPfdA11emIJ7_ZUO3RfZRwJr0hUb8cfS33PUWkpPZMzdBy4WK6BRQwGEer3gW_sH5AyP48"
          primaryAction="Tiếp tục học"
        />
        {/* Course Card 3: Completed */}
        <CourseCard
          category="Kỹ năng mềm"
          status="Hoàn thành"
          title="Kỹ năng viết báo cáo khoa học chuẩn quốc tế"
          instructor="GS. Trần Hữu Phúc"
          instructorImage="https://lh3.googleusercontent.com/aida-public/AB6AXuDobB63syP8dhMnV7AvS4URwy_WBVK1JvuqpM_r52scInDWeOkzownDCcO7wSQUH2QPcTY20_nbj-B3ZdwJtmIQds3gMpy2wnjcNqJYU3u3Bx4HiYXNrmrhuQiWLcPzrxNVmiyqwrF1nTIoAibSoX__SjqNDqHPP67-zDgIu7i9DO2if_LcLt3q-HavJ7z565LoxdfSTmv5DIazAX80xpLOVWpTMhevF02abJ8dURNT3dboBgB0liWjj17opsVQHBo1PsWyEuA-LPU"
          progress={100}
          thumbnail="https://lh3.googleusercontent.com/aida-public/AB6AXuDzMvQ2ZI3y9hhrdtIr1LQENIqXEFZgzbghJnsgXAANk2MisYhUPoyBF77NmngIvz47F14Y_YJLTHo2j1UuNQwwDuUCGmg3tbt6O7j28zvj-PDem9pO7MVkt2ior5kwObN2Aj2rRNJMhMIA3v-c-uqAcCf2sZhBQ0wpmFj8NDZ25wltC8rbesnBr1yRhpj6NMkpOtwJ4iDw0akBXIEL9gBXf-eDxubTBbR7WchRTy_vKQ4O9ycbwsKDojyS5fIayPdoVXG0f0XNqLg"
          primaryAction="Xem lại nội dung"
        />
      </section>

      {/* Explore More Section (Bento Style) */}
      <section>
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#1E293B]">
            Khám phá thêm
          </h2>
          <Button variant="link" className="font-bold text-[#0047AB]">
            Xem tất cả gợi ý <MdOutlineArrowRightAlt className="ml-1 size-5" />
          </Button>
        </div>
        <div className="grid h-[600px] grid-cols-1 md:grid-cols-12 md:grid-rows-2 gap-8">
          {/* Large Feature Card */}
          <div className="group relative overflow-hidden rounded-[32px] shadow-lg md:col-span-7 md:row-span-2">
            <img
              alt="Course preview"
              className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyMgT9MQUnu4qDUdnchgs31gYQ2lwQL58wZwZPsQkYIpKawDr-5vm859j8CypY1EsAu_Gdj2lQgIwZEXntofQnrh48Rg3QDVihYiANhg7qXI1HMLovu8E4B7O_cRX5fwNQIUpYfqLUtlAiLHNZj9aZbvej-EnDDtuxaSPtSJVw5EO55bstx7MpFLfRLdigUe4WAu87LwfqU-PWHN9ILjuIljM9Hxz1Kp4bjksU68P3Jr83FWMIFWycHYSx1ftONHvRmZp6_ArObPk"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/80 via-black/20 to-transparent p-12">
              <span className="mb-4 w-fit rounded-full bg-amber-500 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
                Nổi bật nhất
              </span>
              <h3 className="mb-4 max-w-lg text-4xl font-extrabold leading-tight text-white">
                Tư duy thiết kế (Design Thinking) cho quản lý dự án
              </h3>
              <p className="mb-8 max-w-md text-lg font-medium text-white/80">
                Học cách giải quyết các vấn đề phức tạp theo phương pháp của các
                công ty công nghệ hàng đầu.
              </p>
              <Button className="w-fit rounded-2xl bg-white px-8 py-6 text-base font-bold text-[#1E293B] shadow-xl hover:bg-[#0047AB] hover:text-white transition-all">
                Đăng ký ngay
              </Button>
            </div>
          </div>
          {/* Small Grid 1 */}
          <div className="group relative overflow-hidden rounded-[32px] bg-blue-900 shadow-md md:col-span-5">
            <div className="absolute inset-0 opacity-40">
              <img
                alt="Course preview"
                className="size-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXqxpPDsRem0FAnsbDyQsdYQKKf6vMjjC7pXxDhP-Hd1EMoQUi-9YqP8HYsDzIwwZddE6aMhCTHAHsNA1NVZPaE3ri7MuzsCWPemgFzkknq0KQh2ONPJsgVOYrIOwDTrZ_VyNr9uJJJipi5JJ4huQPeUKF9xk4EABZpkn6UY8ESaHFnjYJ_5D-DLp4kBehrmYWVZavVbHK6lhe_j7ApYTs9EuNHYGuI5KU910fGi_iXow7aznsJy3gjV02DnGEZRwcfAPjEA8SXNM"
              />
            </div>
            <div className="relative flex h-full flex-col justify-between p-10">
              <div>
                <h4 className="mb-2 text-2xl font-bold text-white">
                  Trí tuệ nhân tạo (AI) căn bản
                </h4>
                <p className="text-white/70 font-medium">
                  Cập nhật xu hướng công nghệ mới nhất 2024.
                </p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-white">Mới nhất</span>
                <div className="flex size-14 items-center justify-center rounded-2xl bg-white/20 text-white backdrop-blur">
                  <MdOutlineTrendingUp className="size-7" />
                </div>
              </div>
            </div>
          </div>
          {/* Small Grid 2 */}
          <div className="rounded-[32px] bg-[#F1F5F9] shadow-md md:col-span-5">
            <div className="flex h-full flex-col justify-between p-10">
              <div className="flex items-start gap-5">
                <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-[#0047AB] text-white">
                  <MdOutlineLanguage className="size-8" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-[#1E293B]">
                    Tiếng Anh Giao Tiếp IELTs 7.5+
                  </h4>
                  <p className="mt-1 text-[#64748B] font-medium">
                    Lộ trình tinh gọn dành cho học sinh bận rộn.
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <img
                      key={i}
                      alt="Student"
                      className="size-10 rounded-full border-2 border-white object-cover"
                      src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    />
                  ))}
                  <div className="flex size-10 items-center justify-center rounded-full border-2 border-white bg-[#E2E8F0] text-[10px] font-bold text-[#64748B]">
                    +2.4k
                  </div>
                </div>
                <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
                  đã đăng ký học
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function StatCard({
  label,
  value,
  icon,
  iconColor,
  iconBg,
}: {
  label: string
  value: string
  icon: React.ReactNode
  iconColor: string
  iconBg: string
}) {
  return (
    <Card className="min-w-[160px] rounded-2xl border-none p-5 shadow-sm ring-1 ring-border">
      <div className="flex items-center gap-4">
        <div
          className={`flex size-12 items-center justify-center rounded-full ${iconBg} ${iconColor}`}
        >
          {icon}
        </div>
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#94A3B8]">
            {label}
          </p>
          <p className="text-2xl font-bold text-[#1E293B]">{value}</p>
        </div>
      </div>
    </Card>
  )
}

function CourseCard({
  category,
  status,
  title,
  instructor,
  instructorImage,
  progress,
  thumbnail,
  primaryAction,
}: {
  category: string
  status: string
  title: string
  instructor: string
  instructorImage: string
  progress: number
  thumbnail: string
  primaryAction: string
}) {
  const isCompleted = status === 'Hoàn thành'
  return (
    <Card className="group overflow-hidden rounded-[32px] border-none shadow-sm ring-1 ring-border transition-all hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-56 overflow-hidden">
        <img
          alt="Course thumbnail"
          className={`size-full object-cover transition-transform duration-500 group-hover:scale-110 ${isCompleted ? 'grayscale-[0.3]' : ''}`}
          src={thumbnail}
        />
        <Badge className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold text-[#0047AB] uppercase backdrop-blur-sm hover:bg-white shadow-sm border-none">
          {category}
        </Badge>
        <div className="absolute bottom-4 left-4">
          <Badge
            className={`rounded-full px-3 py-1 text-xs font-bold text-white shadow-md border-none ${
              isCompleted ? 'bg-emerald-600/90' : 'bg-[#0047AB]/90'
            } backdrop-blur-md`}
          >
            {status}
          </Badge>
        </div>
      </div>
      <CardContent className="p-8">
        <h3 className="mb-3 text-xl font-bold leading-tight text-[#1E293B] min-h-[56px] line-clamp-2">
          {title}
        </h3>
        <div className="mb-8 flex items-center gap-3">
          <img
            alt="Instructor"
            className="size-7 rounded-full object-cover shadow-sm"
            src={instructorImage}
          />
          <span className="text-sm font-medium text-[#64748B]">{instructor}</span>
        </div>
        <div className="mb-8 space-y-3">
          <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-tight">
            <span className="text-[#1E293B]">Tiến độ học tập</span>
            <span className={isCompleted ? 'text-emerald-600' : 'text-[#0047AB]'}>
              {progress}%
            </span>
          </div>
          <Progress
            value={progress}
            className={`h-2 rounded-full ${isCompleted ? 'bg-emerald-100' : 'bg-slate-100'}`}
            indicatorClassName={isCompleted ? 'bg-emerald-600' : 'bg-[#0047AB]'}
          />
        </div>
        <Button
          className={`w-full py-6 rounded-2xl font-bold text-sm shadow-lg transition-all ${
            isCompleted
              ? 'bg-[#F1F5F9] text-[#64748B] hover:bg-[#E2E8F0] shadow-none'
              : 'bg-[#0047AB] text-white hover:bg-[#003580] shadow-blue-500/20'
          }`}
        >
          {primaryAction === 'Xem lại nội dung' && (
            <MdOutlineHistory className="mr-2 size-5" />
          )}
          {primaryAction}
          {!isCompleted && <MdOutlineArrowForward className="ml-2 size-5" />}
        </Button>
      </CardContent>
    </Card>
  )
}
