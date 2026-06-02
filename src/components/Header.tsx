import { useState, type ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { FaUserCircle, FaRegQuestionCircle } from "react-icons/fa";
import { IoSearchSharp } from "react-icons/io5";

interface HeaderProps {
  children: ReactNode;
}

export default function Header({ children }: HeaderProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [firstName, setFirstName] = useState(
    localStorage.getItem("user_firstname") || "Foydalanuvchi"
  );
  const [lastName, setLastName] = useState(
    localStorage.getItem("user_lastname") || ""
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("user_firstname", firstName);
    localStorage.setItem("user_lastname", lastName);
    setIsModalOpen(false);
  };

  const initialLetter = firstName
    ? firstName.charAt(0).toUpperCase()
    : "U";

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `relative pb-5 text-[18px] transition ${
      isActive
        ? "text-blue-600 after:absolute after:left-0 after:bottom-0 after:w-full after:h-[3px] after:bg-blue-600"
        : "text-gray-600 hover:text-black"
    }`;

  return (
    <>
      <header className="border-b border-gray-200 sticky top-0 bg-white z-50">
        <div className="max-w-[1400px] mx-auto h-20 px-8 flex items-center justify-between">
          <div className="flex items-center gap-14 flex-1">
            <div className="flex items-center gap-3">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Play_Arrow_logo.svg"
                alt="logo"
                className="w-10 h-10"
              />
              <h1 className="text-3xl font-medium text-gray-700">
                Google Play
              </h1>
            </div>
             {isSearchOpen ? (
  <div className="flex-1 ml-8">
    <input
      type="text"
      placeholder="Search apps, games, books..."
      autoFocus
      className="w-full h-14 px-6 bg-white border border-gray-200 rounded-full outline-none text-lg shadow-md focus:shadow-lg focus:border-blue-500 transition-all duration-300"
    />
  </div>
) : (
  <nav className="flex items-center gap-10">
    <NavLink to="/games" className={navClass}>
      Games
    </NavLink>

    <NavLink to="/apps" className={navClass}>
      Apps
    </NavLink>

    <NavLink to="/books" className={navClass}>
      Books
    </NavLink>

    <NavLink to="/kids" className={navClass}>
      Kids
    </NavLink>
  </nav>
)}
            {/* <nav className="flex items-center gap-10">
              <NavLink to="/games" className={navClass}>
                Games
              </NavLink>

              <NavLink to="/apps" className={navClass}>
                Apps
              </NavLink>

              <NavLink to="/books" className={navClass}>
                Books
              </NavLink>

              <NavLink to="/kids" className={navClass}>
                Kids
              </NavLink>
            </nav> */}
          </div>

          <div className="flex items-center gap-7 text-gray-600">
            <IoSearchSharp
  size={28}
  className="cursor-pointer"
  onClick={() => setIsSearchOpen(!isSearchOpen)}
/>

            <FaRegQuestionCircle
              size={28}
              className="cursor-pointer"
              onClick={() => setIsHelpOpen(true)}
            />

            <div
              onClick={() => setIsModalOpen(true)}
              className="w-10 h-10 rounded-full bg-purple-700 text-white flex items-center justify-center text-sm font-semibold cursor-pointer hover:opacity-90"
            >
              {initialLetter}
            </div>
          </div>
        </div>
      </header>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4"
            >
              <FaUserCircle className="w-5 h-5 text-gray-400" />
            </button>

            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-14 h-14 rounded-full bg-purple-700 text-white flex items-center justify-center text-xl font-bold">
                {initialLetter}
              </div>

              <h3 className="font-bold mt-3">
                {firstName} {lastName}
              </h3>

              <p className="text-xs text-gray-400">
                Mahalliy Profil
              </p>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm mb-1">Ism</label>

                <input
                  type="text"
                  value={firstName}
                  onChange={(e) =>
                    setFirstName(e.target.value)
                  }
                  className="w-full border rounded-lg p-2"
                />
              </div>

              <div>
                <label className="block text-sm mb-1">
                  Familiya
                </label>

                <input
                  type="text"
                  value={lastName}
                  onChange={(e) =>
                    setLastName(e.target.value)
                  }
                  className="w-full border rounded-lg p-2"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-700 text-white py-2 rounded-lg"
              >
                Saqlash
              </button>
            </form>
          </div>
        </div>
      )}

      {isHelpOpen && (
        <div className="fixed inset-0 bg-black/20 z-50 flex justify-end">
          <div className="w-[460px] h-[760px] bg-white rounded-3xl shadow-2xl mt-20 mr-6 overflow-hidden">
            <div className="flex items-center justify-between px-8 py-6 border-b">
              <h2 className="text-3xl font-normal">Help</h2>

              <button
                onClick={() => setIsHelpOpen(false)}
                className="text-4xl text-gray-500"
              >
                ×
              </button>
            </div>

            <div className="overflow-y-auto h-full">
              <h3 className="px-8 py-4 text-xl">
                Popular help resources
              </h3>

              {[
                "Request your Google Play refund - Google Play Help",
                "Find the Google Play Store app",
                "Fix problems with the Google Play Store app",
                "Update the Google Play app",
                "Reinstall & re-enable apps",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 px-8 py-5 hover:bg-gray-100 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    📄
                  </div>

                  <p className="text-lg">{item}</p>
                </div>
              ))}

              <div className="px-8 py-4">
                <button className="text-blue-600">
                  Visit help forum ↗
                </button>
              </div>

              <div className="px-8 py-4">
                <input
                  type="text"
                  placeholder="Search Help"
                  className="w-full bg-gray-100 rounded-full px-5 py-4 outline-none"
                />
              </div>

              <div className="border-t mt-4">
                <button className="w-full text-left px-8 py-6 text-blue-600 hover:bg-gray-50">
                  Send feedback
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <main>{children}</main>
    </>
  );
}