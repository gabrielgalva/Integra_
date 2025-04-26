import Candidature from "@/components/backend/Candidatura/content";
import Header from "@/components/header/header";

export default function Candidaturas() {
  return (
    <div>
      <Header showAvatar={true} />
      <Candidature />
    </div>
  );
}
