import { CourseDescription } from './course-detail/course-description'
import { CourseHero } from './course-detail/course-hero'
import { CourseSidebar } from './course-detail/course-sidebar'
import { CourseSyllabus } from './course-detail/course-syllabus'

export function CourseDetailPage() {
  return (
    <main className="mx-auto max-w-screen-2xl space-y-12 pb-16">
      {/* Banner Section */}
      <CourseHero />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Column: Content */}
        <div className="space-y-10 lg:col-span-8">
          <CourseDescription />

          {/* Syllabus */}
          <CourseSyllabus />
        </div>

        {/* Right Column: Sidebar */}
        <CourseSidebar />
      </div>
    </main>
  )
}
