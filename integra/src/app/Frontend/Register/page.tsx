import RegisterFront from "@/components/frontend/register-front";
import Header from "@/components/header/header";

export default function Register() {
  return (
    <div>
        <Header/>
        <RegisterFront redirectPath={""} />;
    </div>
  );
  
  
}
