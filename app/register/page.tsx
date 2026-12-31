
import Left from "../components/auth/register/left_sec";
import RightSec from "../components/auth/register/right_sec";

export default function RegisterPage() {
  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
      <Left />
      <RightSec />
    </div>
  );
}
