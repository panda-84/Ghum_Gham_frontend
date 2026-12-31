import Left from "../components/auth/login/left_sec";
import RightSec from "../components/auth/login/right_sec";

export default function Page() {
    return (
        <main className="grid min-h-screen w-full grid-cols-1 lg:grid-cols-2">
            <Left />
            <RightSec />
        </main>
    );
}