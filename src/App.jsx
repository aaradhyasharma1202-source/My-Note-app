
import { useNavigate } from "react-router-dom";
import { useStudentStore } from "./useStudentStore";
import { useAuthStore } from "./useAuthStore";
import { toast } from "react-toastify";
import { Notes } from "./Notes";
import { Routes, Route } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import students from "./Students.jsx";
export function App() {
  const user = useAuthStore((s) => s.user);
  const displayName = user?.user_metadata?.name ?? user?.email ?? "";

  const logout = useAuthStore((s) => s.signOut);
  const clearRecords = useStudentStore((s) => s.clearRecords);
  const navigate = useNavigate();

  async function handleLogout() {
    const result = await logout();

    if (result.success) {
      clearRecords();
      toast.success("Signed out successfully");
      navigate("/");
    } else {
      toast.error(result.message);
    }
  }

  return (
    <div className="hf fy" style={{ gap: "0px" }}>
      <section>
        <header className="h5 bg50 fxc jsb p2">
          <div>Logo</div>
          <div className="fxc jsb">
            {displayName}
            <button onClick={handleLogout}>Logout</button>
          </div>
        </header>
      </section>

      <Notes />
    </div>
  );
}
