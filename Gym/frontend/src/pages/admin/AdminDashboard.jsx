import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  useNavigate,
} from "react-router-dom";

import {
  RiDashboardFill,
  RiUser3Fill,
  RiMessage3Fill,
  RiMoneyDollarCircleFill,
  RiBarChartBoxFill,
  RiLogoutBoxRLine,
  RiSearchLine,
  RiDeleteBin6Line,
  RiShieldCheckFill,
  RiVipCrownFill,
  RiArrowUpLine,
} from "react-icons/ri";

import {
  FaUsers,
  
} from "react-icons/fa";

import {
  getAllUsers,
  getMessages,
} from "../../services/firestore";

import {
  logoutUser,
} from "../../services/auth";

// ======================================================
// ADMIN DASHBOARD
// ======================================================

const AdminDashboard = () => {

  const navigate =
    useNavigate();

  // ======================================================
  // STATES
  // ======================================================

  const [activeTab, setActiveTab] =
    useState("dashboard");

  const [users, setUsers] =
    useState([]);

  const [messages, setMessages] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  // ======================================================
  // FETCH DATA
  // ======================================================

  useEffect(() => {

    const fetchData =
      async () => {

        try {

          const userData =
            await getAllUsers();

          const msgData =
            await getMessages();

          setUsers(
            userData || []
          );

          setMessages(
            msgData || []
          );

        } catch (err) {

          console.log(err);

        } finally {

          setLoading(false);
        }
      };

    fetchData();

    const interval =
      setInterval(
        fetchData,
        5000
      );

    return () =>
      clearInterval(
        interval
      );

  }, []);

  // ======================================================
  // LOGOUT
  // ======================================================

  const handleLogout =
    async () => {

      try {

        await logoutUser();

        navigate("/login");

      } catch (err) {

        console.log(err);
      }
    };

  // ======================================================
  // STATS
  // ======================================================

  const totalRevenue =
    users.length * 99;

  const premiumUsers =
    users.filter(
      (u) =>
        u.plan ===
        "Premium"
    ).length;

  const standardUsers =
    users.filter(
      (u) =>
        u.plan ===
        "Standard"
    ).length;

  const basicUsers =
    users.filter(
      (u) =>
        u.plan ===
        "Basic"
    ).length;

  // ======================================================
  // FILTER USERS
  // ======================================================

  const filteredUsers =
    useMemo(() => {

      return users.filter(
        (user) =>
          user.name
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||
          user.email
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );

    }, [users, search]);

  // ======================================================
  // MENU
  // ======================================================

  const menu = [
    {
      key: "dashboard",
      label: "Dashboard",
      icon:
        <RiDashboardFill />,
    },

    {
      key: "users",
      label: "Users",
      icon:
        <RiUser3Fill />,
    },

    {
      key: "messages",
      label: "Messages",
      icon:
        <RiMessage3Fill />,
    },

    {
      key: "analytics",
      label: "Analytics",
      icon:
        <RiBarChartBoxFill />,
    },
  ];

  // ======================================================
  // LOADING
  // ======================================================

  if (loading) {

    return (
      <div className="
      min-h-screen
      bg-black
      flex items-center justify-center
      ">

        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            repeat:
              Infinity,
            duration: 1,
            ease: "linear",
          }}
          className="
          w-14 h-14
          border-4
          border-cyan-400
          border-t-transparent
          rounded-full
          "
        />

      </div>
    );
  }

  return (
    <div className="
    min-h-screen
    bg-black
    text-white
    flex
    overflow-hidden
    ">

      {/* ====================================================== */}
      {/* SIDEBAR */}
      {/* ====================================================== */}

      <aside className="
      hidden lg:flex
      flex-col
      w-[290px]
      bg-[#0b0b0b]
      border-r border-white/10
      p-6
      ">

        {/* LOGO */}

        <div className="
        mb-10
        ">

          <h1 className="
          text-3xl
          font-black
          uppercase
          ">

            Admin
            {" "}
            <span className="
            text-cyan-400
            ">
              Panel
            </span>

          </h1>

          <p className="
          text-gray-500
          text-sm
          mt-2
          ">

            Iron Forge Gym Management

          </p>

        </div>

        {/* ADMIN CARD */}

        <div className="
        bg-gradient-to-r
        from-cyan-500/10
        to-blue-500/10
        border border-cyan-500/20
        rounded-3xl
        p-5
        mb-10
        ">

          <div className="
          flex items-center gap-4
          ">

            <div className="
            w-14 h-14
            rounded-full
            bg-cyan-400
            text-black
            flex items-center justify-center
            text-2xl
            font-black
            ">

              A

            </div>

            <div>

              <h3 className="
              font-bold
              text-lg
              ">

                Administrator

              </h3>

              <p className="
              text-gray-400
              text-sm
              ">

                Full Access

              </p>

            </div>

          </div>

        </div>

        {/* MENU */}

        <div className="
        flex-1
        space-y-3
        ">

          {menu.map(
            (item) => (

              <button
                key={item.key}
                onClick={() =>
                  setActiveTab(
                    item.key
                  )
                }
                className={`
                w-full
                flex items-center
                gap-4
                px-5 py-4
                rounded-2xl
                transition-all duration-300
                ${
                  activeTab ===
                  item.key
                    ? "bg-cyan-400 text-black"
                    : "bg-[#111111] text-gray-400 hover:text-white hover:border-cyan-400/20 border border-transparent"
                }
                `}
              >

                <span className="
                text-xl
                ">

                  {item.icon}

                </span>

                <span className="
                font-semibold
                ">

                  {item.label}

                </span>

              </button>
            )
          )}

        </div>

        {/* LOGOUT */}

        <button
          onClick={
            handleLogout
          }
          className="
          mt-8
          w-full
          bg-red-500/10
          border border-red-500/20
          text-red-400
          py-4
          rounded-2xl
          font-bold
          flex items-center justify-center
          gap-3
          hover:bg-red-500
          hover:text-white
          transition-all duration-300
          "
        >

          <RiLogoutBoxRLine
            className="
            text-xl
            "
          />

          Logout

        </button>

      </aside>

      {/* ====================================================== */}
      {/* MAIN */}
      {/* ====================================================== */}

      <main className="
      flex-1
      overflow-y-auto
      ">

        {/* ====================================================== */}
        {/* TOPBAR */}
        {/* ====================================================== */}

        <div className="
        sticky top-0
        z-40
        bg-black/80
        backdrop-blur-xl
        border-b border-white/10
        px-6 md:px-10
        py-5
        flex items-center justify-between
        ">

          <div>

            <h2 className="
            text-3xl
            font-black
            capitalize
            ">

              {activeTab}

            </h2>

            <p className="
            text-gray-500
            text-sm
            mt-1
            ">

              Manage your gym system efficiently

            </p>

          </div>

          <div className="
          hidden md:flex
          items-center gap-3
          bg-[#111111]
          border border-white/10
          rounded-2xl
          px-5 py-3
          ">

            <RiShieldCheckFill
              className="
              text-cyan-400
              text-xl
              "
            />

            <span className="
            text-sm
            text-gray-300
            ">

              Secure Admin Access

            </span>

          </div>

        </div>

        {/* ====================================================== */}
        {/* CONTENT */}
        {/* ====================================================== */}

        <div className="
        p-6 md:p-10
        ">

          <AnimatePresence
            mode="wait"
          >

            {/* ====================================================== */}
            {/* DASHBOARD */}
            {/* ====================================================== */}

            {activeTab ===
              "dashboard" && (

              <motion.div
                key="dashboard"
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                }}
                className="
                space-y-8
                "
              >

                {/* STATS */}

                <div className="
                grid
                md:grid-cols-2
                xl:grid-cols-4
                gap-6
                ">

                  <StatCard
                    title="Total Users"
                    value={
                      users.length
                    }
                    icon={
                      <FaUsers />
                    }
                    color="text-cyan-400"
                  />

                  <StatCard
                    title="Revenue"
                    value={`$${totalRevenue}`}
                    icon={
                      <RiMoneyDollarCircleFill />
                    }
                    color="text-green-400"
                  />

                  <StatCard
                    title="Messages"
                    value={
                      messages.length
                    }
                    icon={
                      <RiMessage3Fill />
                    }
                    color="text-yellow-400"
                  />

                  <StatCard
                    title="Premium Users"
                    value={
                      premiumUsers
                    }
                    icon={
                      <RiVipCrownFill />
                    }
                    color="text-purple-400"
                  />

                </div>

                {/* ANALYTICS */}

                <div className="
                grid
                lg:grid-cols-3
                gap-7
                ">

                  <AnalyticsCard
                    title="Basic Plan"
                    value={
                      basicUsers
                    }
                    color="from-yellow-500/10 to-orange-500/10"
                  />

                  <AnalyticsCard
                    title="Standard Plan"
                    value={
                      standardUsers
                    }
                    color="from-cyan-500/10 to-blue-500/10"
                  />

                  <AnalyticsCard
                    title="Premium Plan"
                    value={
                      premiumUsers
                    }
                    color="from-purple-500/10 to-pink-500/10"
                  />

                </div>

              </motion.div>
            )}

            {/* ====================================================== */}
            {/* USERS */}
            {/* ====================================================== */}

            {activeTab ===
              "users" && (

              <motion.div
                key="users"
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                className="
                bg-[#111111]
                border border-white/10
                rounded-[32px]
                overflow-hidden
                "
              >

                {/* HEADER */}

                <div className="
                p-6
                border-b border-white/10
                flex flex-col md:flex-row
                gap-4
                items-center justify-between
                ">

                  <div>

                    <h2 className="
                    text-2xl
                    font-black
                    mb-1
                    ">

                      Registered Users

                    </h2>

                    <p className="
                    text-gray-500
                    text-sm
                    ">

                      Manage all gym members

                    </p>

                  </div>

                  {/* SEARCH */}

                  <div className="
                  relative
                  w-full md:w-[320px]
                  ">

                    <RiSearchLine
                      className="
                      absolute
                      left-4 top-1/2
                      -translate-y-1/2
                      text-gray-500
                      "
                    />

                    <input
                      type="text"
                      placeholder="Search users..."
                      value={search}
                      onChange={(e) =>
                        setSearch(
                          e.target.value
                        )
                      }
                      className="
                      w-full
                      bg-black
                      border border-white/10
                      rounded-2xl
                      pl-12 pr-4 py-3
                      outline-none
                      focus:border-cyan-400/30
                      "
                    />

                  </div>

                </div>

                {/* TABLE */}

                <div className="
                overflow-x-auto
                ">

                  <table className="
                  w-full
                  ">

                    <thead className="
                    bg-black/40
                    text-gray-400
                    text-left
                    ">

                      <tr>

                        <th className="
                        px-6 py-4
                        ">
                          User
                        </th>

                        <th>
                          Email
                        </th>

                        <th>
                          Plan
                        </th>

                        <th>
                          Status
                        </th>

                        <th>
                          Joined
                        </th>

                      </tr>

                    </thead>

                    <tbody>

                      {filteredUsers.map(
                        (user) => (

                          <tr
                            key={user.id}
                            className="
                            border-t border-white/5
                            hover:bg-white/[0.03]
                            transition-all
                            "
                          >

                            <td className="
                            px-6 py-5
                            ">

                              <div className="
                              flex items-center gap-4
                              ">

                                <div className="
                                w-12 h-12
                                rounded-full
                                bg-cyan-400
                                text-black
                                flex items-center justify-center
                                font-black
                                ">

                                  {user.name?.charAt(
                                    0
                                  )}

                                </div>

                                <div>

                                  <h4 className="
                                  font-semibold
                                  ">

                                    {user.name}

                                  </h4>

                                  <p className="
                                  text-xs
                                  text-gray-500
                                  ">

                                    Gym Member

                                  </p>

                                </div>

                              </div>

                            </td>

                            <td className="
                            text-gray-400
                            ">

                              {user.email}

                            </td>

                            <td>

                              <span className={`
                              px-3 py-1
                              rounded-full
                              text-xs
                              font-semibold
                              ${
                                user.plan === "Premium"
                                  ? "bg-purple-500/20 text-purple-400"
                                  : user.plan === "Standard"
                                  ? "bg-cyan-500/20 text-cyan-400"
                                  : "bg-yellow-500/20 text-yellow-400"
                              }
                              `}>

                                {user.plan}

                              </span>

                            </td>

                            <td>

                              <span className="
                              text-green-400
                              text-sm
                              ">

                                Active

                              </span>

                            </td>

                            <td className="
                            text-gray-500
                            text-sm
                            ">

                              Recently

                            </td>

                          </tr>
                        )
                      )}

                    </tbody>

                  </table>

                </div>

              </motion.div>
            )}

            {/* ====================================================== */}
            {/* MESSAGES */}
            {/* ====================================================== */}

            {activeTab ===
              "messages" && (

              <motion.div
                key="messages"
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                className="
                grid
                md:grid-cols-2
                xl:grid-cols-3
                gap-6
                "
              >

                {messages.length === 0 && (

                  <div className="
                  text-gray-500
                  ">
                    No messages found
                  </div>
                )}

                {messages.map(
                  (msg) => (

                    <div
                      key={msg.id}
                      className="
                      bg-[#111111]
                      border border-white/10
                      rounded-[28px]
                      p-6
                      hover:border-cyan-400/20
                      transition-all duration-300
                      "
                    >

                      <div className="
                      flex items-center justify-between
                      mb-5
                      ">

                        <div>

                          <h3 className="
                          font-bold
                          text-lg
                          text-cyan-400
                          ">

                            {msg.name}

                          </h3>

                          <p className="
                          text-xs
                          text-gray-500
                          mt-1
                          ">

                            {msg.email}

                          </p>

                        </div>

                        <button className="
                        w-10 h-10
                        rounded-xl
                        bg-red-500/10
                        text-red-400
                        flex items-center justify-center
                        hover:bg-red-500
                        hover:text-white
                        transition-all duration-300
                        ">

                          <RiDeleteBin6Line />

                        </button>

                      </div>

                      <p className="
                      text-gray-300
                      leading-relaxed
                      text-sm
                      ">

                        {msg.message}

                      </p>

                    </div>
                  )
                )}

              </motion.div>
            )}

            {/* ====================================================== */}
            {/* ANALYTICS */}
            {/* ====================================================== */}

            {activeTab ===
              "analytics" && (

              <motion.div
                key="analytics"
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                className="
                grid
                md:grid-cols-2
                gap-7
                "
              >

                <AnalyticsLargeCard
                  title="Growth Rate"
                  value="+28%"
                  desc="Monthly active member growth"
                />

                <AnalyticsLargeCard
                  title="Retention"
                  value="94%"
                  desc="Member retention this month"
                />

                <AnalyticsLargeCard
                  title="Premium Conversion"
                  value="62%"
                  desc="Users upgraded to premium"
                />

                <AnalyticsLargeCard
                  title="Workout Sessions"
                  value="1,240"
                  desc="Completed sessions"
                />

              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </main>

    </div>
  );
};

// ======================================================
// STAT CARD
// ======================================================

function StatCard({
  title,
  value,
  icon,
  color,
}) {

  return (
    <div className="
    bg-[#111111]
    border border-white/10
    rounded-[30px]
    p-6
    hover:border-cyan-400/20
    transition-all duration-300
    ">

      <div className="
      flex items-center justify-between
      mb-5
      ">

        <div className={`
        text-4xl
        ${color}
        `}>

          {icon}

        </div>

        <div className="
        flex items-center gap-1
        text-green-400
        text-sm
        ">

          <RiArrowUpLine />

          +12%

        </div>

      </div>

      <p className="
      text-gray-500
      mb-2
      ">

        {title}

      </p>

      <h3 className="
      text-4xl
      font-black
      ">

        {value}

      </h3>

    </div>
  );
}

// ======================================================
// ANALYTICS CARD
// ======================================================

function AnalyticsCard({
  title,
  value,
  color,
}) {

  return (
    <div className={`
    bg-gradient-to-br
    ${color}
    border border-white/10
    rounded-[30px]
    p-7
    `}>

      <p className="
      text-gray-400
      mb-3
      ">

        {title}

      </p>

      <h3 className="
      text-5xl
      font-black
      ">

        {value}

      </h3>

    </div>
  );
}

// ======================================================
// ANALYTICS LARGE CARD
// ======================================================

function AnalyticsLargeCard({
  title,
  value,
  desc,
}) {

  return (
    <div className="
    bg-[#111111]
    border border-white/10
    rounded-[32px]
    p-8
    ">

      <p className="
      text-gray-500
      mb-4
      ">

        {title}

      </p>

      <h2 className="
      text-6xl
      font-black
      text-cyan-400
      mb-4
      ">

        {value}

      </h2>

      <p className="
      text-gray-400
      ">

        {desc}

      </p>

    </div>
  );
}

export default AdminDashboard;