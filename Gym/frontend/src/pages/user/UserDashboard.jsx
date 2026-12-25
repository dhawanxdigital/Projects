import {
  useEffect,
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
  RiFireFill,
  RiUser3Fill,
  RiLogoutBoxRLine,
  RiBarChartBoxFill,
  RiVipCrown2Fill,
  RiHeartPulseFill,
  RiTrophyFill,
  RiLock2Fill,
  RiCheckboxCircleFill,
  RiArrowRightUpLine,
} from "react-icons/ri";

import {
  FaDumbbell,
} from "react-icons/fa";

import {
  getUser,
} from "../../services/firestore";

import {
  logoutUser,
} from "../../services/auth";

// ======================================================
// USER DASHBOARD
// ======================================================

const UserDashboard = ({
  user,
}) => {

  const navigate =
    useNavigate();

  // ======================================================
  // STATES
  // ======================================================

  const [activeTab, setActiveTab] =
    useState("dashboard");

  const [userData, setUserData] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  // ======================================================
  // FETCH USER
  // ======================================================

  useEffect(() => {

    if (!user) return;

    const fetchUser =
      async () => {

        try {

          const data =
            await getUser(
              user.uid
            );

          setUserData(data);

        } catch (err) {

          console.log(err);

        } finally {

          setLoading(false);
        }
      };

    fetchUser();

  }, [user]);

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
  // MENU
  // ======================================================

  const menuItems = [
    {
      key: "dashboard",
      label: "Dashboard",
      icon: (
        <RiDashboardFill />
      ),
    },

    {
      key: "workouts",
      label: "Workouts",
      icon: (
        <FaDumbbell />
      ),
    },

    {
      key: "plans",
      label: "Membership",
      icon: (
        <RiVipCrown2Fill />
      ),
    },

    {
      key: "progress",
      label: "Progress",
      icon: (
        <RiBarChartBoxFill />
      ),
    },

    {
      key: "profile",
      label: "Profile",
      icon: (
        <RiUser3Fill />
      ),
    },
  ];

  // ======================================================
  // WORKOUTS
  // ======================================================

  const workouts = [
    {
      title:
        "Strength Builder",
      category:
        "Strength",
      level:
        "Intermediate",
      premium: false,
      duration:
        "45 Min",
    },

    {
      title:
        "HIIT Fat Burn",
      category:
        "Cardio",
      level:
        "Advanced",
      premium: false,
      duration:
        "30 Min",
    },

    {
      title:
        "Athletic Performance",
      category:
        "Premium",
      level:
        "Elite",
      premium: true,
      duration:
        "60 Min",
    },

    {
      title:
        "Muscle Hypertrophy",
      category:
        "Premium",
      level:
        "Pro",
      premium: true,
      duration:
        "75 Min",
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
      text-white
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
          border-[#39FF14]
          border-t-transparent
          rounded-full
          "
        />

      </div>
    );
  }

  // ======================================================
  // PLAN
  // ======================================================

  const userPlan =
    userData?.plan ||
    "Basic";

  const isPremium =
    userPlan ===
    "Premium";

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
      w-[280px]
      border-r border-white/10
      bg-[#0b0b0b]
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
          tracking-wide
          ">

            Iron
            <span className="
            text-[#39FF14]
            ">
              Forge
            </span>

          </h1>

          <p className="
          text-gray-500
          text-sm
          mt-2
          ">

            Elite Fitness Dashboard

          </p>

        </div>

        {/* USER */}

        <div className="
        bg-[#111111]
        border border-white/10
        rounded-3xl
        p-5
        flex items-center gap-4
        mb-10
        ">

          <div className="
          w-14 h-14
          rounded-full
          bg-[#39FF14]
          text-black
          flex items-center justify-center
          text-2xl
          font-black
          ">

            {userData?.name
              ?.charAt(0)}

          </div>

          <div>

            <h3 className="
            font-bold
            text-lg
            ">

              {userData?.name}

            </h3>

            <p className="
            text-sm
            text-gray-500
            ">

              {userData?.email}

            </p>

          </div>

        </div>

        {/* MENU */}

        <div className="
        flex-1
        space-y-3
        ">

          {menuItems.map(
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
                    ? "bg-[#39FF14] text-black"
                    : "bg-[#111111] text-gray-400 hover:text-white hover:border-[#39FF14]/20 border border-transparent"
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

              Welcome back,
              {" "}
              {userData?.name}

            </p>

          </div>

          <div className="
          hidden md:flex
          items-center gap-4
          ">

            <div className="
            px-5 py-2
            rounded-full
            bg-[#39FF14]
            text-black
            font-bold
            ">

              {userPlan}

            </div>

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

                  <DashboardCard
                    title="Current Plan"
                    value={
                      userPlan
                    }
                    icon={
                      <RiVipCrown2Fill />
                    }
                    color="text-yellow-400"
                  />

                  <DashboardCard
                    title="Calories Burned"
                    value="1,240"
                    icon={
                      <RiFireFill />
                    }
                    color="text-orange-400"
                  />

                  <DashboardCard
                    title="Workout Days"
                    value="18"
                    icon={
                      <FaDumbbell />
                    }
                    color="text-cyan-400"
                  />

                  <DashboardCard
                    title="Health Score"
                    value="92%"
                    icon={
                      <RiHeartPulseFill />
                    }
                    color="text-pink-400"
                  />

                </div>

                {/* WELCOME */}

                <div className="
                bg-gradient-to-r
                from-[#39FF14]/10
                to-cyan-500/10
                border border-[#39FF14]/20
                rounded-[32px]
                p-8
                relative
                overflow-hidden
                ">

                  <div className="
                  absolute
                  top-[-40px]
                  right-[-40px]
                  w-40 h-40
                  rounded-full
                  bg-[#39FF14]/10
                  blur-3xl
                  " />

                  <h2 className="
                  text-4xl
                  font-black
                  mb-4
                  ">

                    Keep Pushing
                    💪

                  </h2>

                  <p className="
                  text-gray-300
                  max-w-2xl
                  leading-relaxed
                  text-lg
                  ">

                    Your transformation
                    journey is progressing.
                    Stay disciplined,
                    trust the process,
                    and become the
                    strongest version
                    of yourself.

                  </p>

                </div>

              </motion.div>
            )}

            {/* ====================================================== */}
            {/* WORKOUTS */}
            {/* ====================================================== */}

            {activeTab ===
              "workouts" && (

              <motion.div
                key="workouts"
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
                gap-7
                "
              >

                {workouts.map(
                  (
                    workout,
                    index
                  ) => {

                    const locked =
                      workout.premium &&
                      !isPremium;

                    return (
                      <div
                        key={index}
                        className={`
                        relative
                        rounded-[30px]
                        border
                        overflow-hidden
                        p-6
                        transition-all duration-300
                        ${
                          locked
                            ? "bg-[#111111] border-white/10 opacity-70"
                            : "bg-gradient-to-br from-[#111111] to-black border-[#39FF14]/10 hover:border-[#39FF14]/40 hover:-translate-y-1"
                        }
                        `}
                      >

                        {locked && (

                          <div className="
                          absolute
                          inset-0
                          bg-black/70
                          backdrop-blur-sm
                          z-20
                          flex flex-col
                          items-center justify-center
                          text-center
                          p-5
                          ">

                            <RiLock2Fill
                              className="
                              text-5xl
                              text-[#39FF14]
                              mb-4
                              "
                            />

                            <h3 className="
                            text-xl
                            font-bold
                            mb-2
                            ">

                              Premium Only

                            </h3>

                            <button
                              onClick={() =>
                                navigate(
                                  "/pricing"
                                )
                              }
                              className="
                              mt-4
                              px-5 py-3
                              rounded-2xl
                              bg-[#39FF14]
                              text-black
                              font-bold
                              "
                            >

                              Upgrade Now

                            </button>

                          </div>
                        )}

                        <div className="
                        flex items-center justify-between
                        mb-5
                        ">

                          <span className="
                          px-4 py-1
                          rounded-full
                          bg-[#39FF14]/10
                          text-[#39FF14]
                          text-xs
                          uppercase
                          tracking-widest
                          ">

                            {
                              workout.category
                            }

                          </span>

                          <span className="
                          text-gray-500
                          text-sm
                          ">

                            {
                              workout.duration
                            }

                          </span>

                        </div>

                        <h3 className="
                        text-2xl
                        font-black
                        mb-3
                        ">

                          {
                            workout.title
                          }

                        </h3>

                        <p className="
                        text-gray-400
                        mb-6
                        ">

                          Level:
                          {" "}
                          {
                            workout.level
                          }

                        </p>

                        <button className="
                        w-full
                        py-4
                        rounded-2xl
                        bg-[#39FF14]
                        text-black
                        font-bold
                        flex items-center justify-center
                        gap-2
                        ">

                          Start Workout

                          <RiArrowRightUpLine />

                        </button>

                      </div>
                    );
                  }
                )}

              </motion.div>
            )}

            {/* ====================================================== */}
            {/* MEMBERSHIP */}
            {/* ====================================================== */}

            {activeTab ===
              "plans" && (

              <motion.div
                key="plans"
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                className="
                max-w-4xl
                "
              >

                <div className="
                bg-[#111111]
                border border-white/10
                rounded-[32px]
                p-8
                ">

                  <div className="
                  flex items-center justify-between
                  mb-8
                  ">

                    <div>

                      <h2 className="
                      text-4xl
                      font-black
                      mb-2
                      ">

                        {userPlan}
                        {" "}
                        Plan

                      </h2>

                      <p className="
                      text-gray-500
                      ">

                        Your current
                        active membership

                      </p>

                    </div>

                    <div className="
                    text-6xl
                    text-[#39FF14]
                    ">

                      <RiVipCrown2Fill />

                    </div>

                  </div>

                  <div className="
                  space-y-4
                  ">

                    {[
                      "Unlimited Gym Access",
                      "Personal Training",
                      "Diet Plans",
                      "Workout Tracking",
                      "Premium Programs",
                    ].map(
                      (
                        feature,
                        i
                      ) => (

                        <div
                          key={i}
                          className="
                          flex items-center gap-3
                          "
                        >

                          <RiCheckboxCircleFill
                            className="
                            text-[#39FF14]
                            text-xl
                            "
                          />

                          <span className="
                          text-gray-300
                          ">

                            {
                              feature
                            }

                          </span>

                        </div>
                      )
                    )}

                  </div>

                </div>

              </motion.div>
            )}

            {/* ====================================================== */}
            {/* PROGRESS */}
            {/* ====================================================== */}

            {activeTab ===
              "progress" && (

              <motion.div
                key="progress"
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

                <ProgressCard
                  title="Monthly Progress"
                  value="78%"
                />

                <ProgressCard
                  title="Workout Completion"
                  value="92%"
                />

                <ProgressCard
                  title="Strength Gain"
                  value="+14%"
                />

                <ProgressCard
                  title="Body Fat Reduced"
                  value="-6%"
                />

              </motion.div>
            )}

            {/* ====================================================== */}
            {/* PROFILE */}
            {/* ====================================================== */}

            {activeTab ===
              "profile" && (

              <motion.div
                key="profile"
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                className="
                max-w-3xl
                "
              >

                <div className="
                bg-[#111111]
                border border-white/10
                rounded-[32px]
                p-8
                text-center
                ">

                  <div className="
                  w-28 h-28
                  rounded-full
                  bg-[#39FF14]
                  text-black
                  flex items-center justify-center
                  text-5xl
                  font-black
                  mx-auto
                  mb-6
                  ">

                    {userData?.name
                      ?.charAt(0)}

                  </div>

                  <h2 className="
                  text-4xl
                  font-black
                  mb-2
                  ">

                    {userData?.name}

                  </h2>

                  <p className="
                  text-gray-500
                  mb-8
                  ">

                    {userData?.email}

                  </p>

                  <div className="
                  grid
                  md:grid-cols-2
                  gap-5
                  text-left
                  ">

                    <ProfileInfo
                      label="Membership"
                      value={
                        userPlan
                      }
                    />

                    <ProfileInfo
                      label="Status"
                      value="Active"
                    />

                    <ProfileInfo
                      label="Workout Days"
                      value="18"
                    />

                    <ProfileInfo
                      label="Fitness Level"
                      value="Intermediate"
                    />

                  </div>

                </div>

              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </main>

    </div>
  );
};

// ======================================================
// DASHBOARD CARD
// ======================================================

function DashboardCard({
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
    hover:border-[#39FF14]/20
    transition-all duration-300
    ">

      <div className={`
      text-4xl
      mb-5
      ${color}
      `}>

        {icon}

      </div>

      <p className="
      text-gray-500
      mb-2
      ">

        {title}

      </p>

      <h3 className="
      text-3xl
      font-black
      ">

        {value}

      </h3>

    </div>
  );
}

// ======================================================
// PROGRESS CARD
// ======================================================

function ProgressCard({
  title,
  value,
}) {

  return (
    <div className="
    bg-[#111111]
    border border-white/10
    rounded-[30px]
    p-8
    ">

      <div className="
      flex items-center justify-between
      ">

        <div>

          <p className="
          text-gray-500
          mb-2
          ">

            {title}

          </p>

          <h3 className="
          text-5xl
          font-black
          text-[#39FF14]
          ">

            {value}

          </h3>

        </div>

        <RiTrophyFill
          className="
          text-5xl
          text-yellow-400
          "
        />

      </div>

    </div>
  );
}

// ======================================================
// PROFILE INFO
// ======================================================

function ProfileInfo({
  label,
  value,
}) {

  return (
    <div className="
    bg-black
    border border-white/10
    rounded-2xl
    p-5
    ">

      <p className="
      text-gray-500
      text-sm
      mb-2
      ">

        {label}

      </p>

      <h3 className="
      text-xl
      font-bold
      ">

        {value}

      </h3>

    </div>
  );
}

export default UserDashboard;