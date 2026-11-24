import PageHero from '../../components/PageHero'
import { OpportunityDetail, OpportunityList } from '../../components/opportunities'

export function JobsPage() {
  return (
    <>
      <PageHero title="Jobs Abroad" subtitle="Verified vacancies with trusted employers overseas. Create a free account to apply and track your applications." />
      <section className="bg-slate-50 py-10 sm:py-14"><div className="container-x"><OpportunityList kind="job" /></div></section>
    </>
  )
}

export function ProgramsPage() {
  return (
    <>
      <PageHero title="Study Abroad" subtitle="Further education opportunities, from short courses to postgraduate degrees, with admission and visa support." />
      <section className="bg-slate-50 py-10 sm:py-14"><div className="container-x"><OpportunityList kind="program" /></div></section>
    </>
  )
}

export const JobDetailPage = () => <OpportunityDetail kind="job" />
export const ProgramDetailPage = () => <OpportunityDetail kind="program" />
