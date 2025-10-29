import UniversityDashboard from "@/components/university/university-dashboard";
import Header from "@/components/header/header";

export default function UniversityPage() {
  return (
    <div>
      <Header showAvatar={true} />
      <UniversityDashboard />
    </div>
  );
}
