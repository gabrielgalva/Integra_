import LoginDB from "@/components/database/login-db";
import Header from "@/components/header/header";

export default function Login() {
  return (
    <div>
      <Header />
      <LoginDB redirectPath={""} />
    </div>
  );
}
