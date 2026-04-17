import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Profile from "../components/Profile";

export default function ProfilePage() {
  return (
    <main className="bg-loly-light-bg/10 min-h-screen ">
      <Navbar />
      <Profile />
      <Footer />
     </main>
  );
}