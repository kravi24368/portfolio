import type { Metadata } from 'next';

import Courses from '@/components/Resume/Courses';
import Education from '@/components/Resume/Education';
import Experience from '@/components/Resume/Experience';
import References from '@/components/Resume/References';
import ResumeNav from '@/components/Resume/ResumeNav';
import Skills from '@/components/Resume/Skills';
import PageWrapper from '@/components/Template/PageWrapper';
import courses from '@/data/resume/courses';
import degrees from '@/data/resume/degrees';
import { categories, skills } from '@/data/resume/skills';
import work from '@/data/resume/work';
import { createPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Resume',
  description:
    "Ravi Kumar's Resume. Zoocasa, Botree, Samsidh, Zepo, VGDC.",
  path: '/resume/',
});

export default function ResumePage() {
  return (
    <PageWrapper>
      <section className="resume-page">
        <header className="resume-header">
          <h1 className="resume-title">Resume</h1>
          <p className="resume-summary">
            <b>Senior Software Engineer</b> with experience designing, developing, 
            and delivering scalable <b>Full-Stack Applications</b>, <b>Backend Services</b>, 
            <b>RESTful APIs</b>, <b>Microservices</b>, and <b>Cloud-Native Solutions</b> 
            across <b>Enterprise SaaS</b>, <b>AI-Powered Applications</b>, <b>Digital 
              Transformation</b>, and <b>Real Estate Technology</b>. Experienced throughout 
              the <b>Software Development Life Cycle (SDLC)</b>, collaborating with 
              <b>Cross-Functional Teams</b> to architect secure, reliable, and high-performance 
              software. Proficient in <b>System Design</b>, <b>Software Architecture</b>, 
              <b>Cloud Technologies</b>, <b>Database Design</b>, <b>Performance Optimization</b>, 
              and <b>Agile Development</b>, with a strong focus on building scalable, 
              business-critical applications that deliver measurable business value.
          </p>
        </header>

        <ResumeNav />

        <div className="resume-content">
          <section id="experience" className="resume-section">
            <Experience data={work} />
          </section>

          <section id="education" className="resume-section">
            <Education data={degrees} />
          </section>

          <section id="skills" className="resume-section">
            <Skills skills={skills} categories={categories} />
          </section>

          <section id="courses" className="resume-section">
            <Courses data={courses} />
          </section>

          <section id="references" className="resume-section">
            <References />
          </section>
        </div>
      </section>
    </PageWrapper>
  );
}
