import AdvancedJobFilter from "@/components/jobs/advanced-job-filter";
import Header from "@/components/header/header";

export default function JobsPage() {
  return (
    <div>
      <Header showAvatar={true} />
      <div className="container mx-auto px-6 py-8">
        <AdvancedJobFilter />
      </div>
    </div>
  );
}
