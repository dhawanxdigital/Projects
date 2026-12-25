import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  Sparkles,
  Shield,
  Zap,
  Users,
  Trophy,
  Target,
  Heart,
  Rocket,
  ArrowRight,
} from "lucide-react";

// STORY IMAGE
import storyImage from "../assets/about-story.jpg";

// TEAM IMAGES
import team1 from "../assets/team1.jpg";
import team2 from "../assets/team2.jpg";
import team3 from "../assets/team3.jpg";
import team4 from "../assets/team4.jpg";

const stats = [
  {
    value: 15000,
    suffix: "+",
    label: "PCs Built",
    icon: Trophy,
  },
  {
    value: 50000,
    suffix: "+",
    label: "Happy Customers",
    icon: Users,
  },
  {
    value: 500,
    suffix: "+",
    label: "Components",
    icon: Zap,
  },
  {
    value: 8,
    suffix: "+",
    label: "Years Experience",
    icon: Shield,
  },
];

const values = [
  {
    icon: Target,
    title: "Quality First",
    description:
      "Every component is rigorously tested and verified. We only stock parts from trusted manufacturers with proven track records.",
  },
  {
    icon: Rocket,
    title: "Performance Obsessed",
    description:
      "We live and breathe high performance. Our team of enthusiasts ensures every build is optimized for maximum frame rates.",
  },
  {
    icon: Heart,
    title: "Community Driven",
    description:
      "Built by gamers, for gamers. We listen to our community and constantly improve based on your feedback.",
  },
  {
    icon: Shield,
    title: "Lifetime Support",
    description:
      "Our relationship does not end at purchase. We provide ongoing support, upgrade advice, and troubleshooting.",
  },
];

const team = [
  {
    name: "Alex Chen",
    role: "Founder & Lead Builder",
    image: team1,
  },
  {
    name: "Sarah Mitchell",
    role: "Head of Product",
    image: team2,
  },
  {
    name: "Marcus Rivera",
    role: "Lead Technician",
    image: team3,
  },
  {
    name: "Emily Watson",
    role: "Customer Success",
    image: team4,
  },
];

// COUNTER COMPONENT

function Counter({ end, suffix }) {

  const [count, setCount] = useState(0);

  useEffect(() => {

    let start = 0;

    const duration = 2000;

    const increment = end / (duration / 16);

    const timer = setInterval(() => {

      start += increment;

      if (start >= end) {

        setCount(end);

        clearInterval(timer);

      } else {

        setCount(Math.floor(start));

      }

    }, 16);

    return () => clearInterval(timer);

  }, [end]);

  return (
    <span>

      {count >= 1000
        ? `${Math.floor(count / 1000)}K`
        : count}

      {suffix}

    </span>
  );
}

function About() {

  return (
    <div className="relative min-h-screen bg-[#02030F] text-white overflow-hidden pt-28 pb-24">

      {/* BACKGROUND */}

      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(to_right,#fff_1px,transparent_1px)] bg-[size:60px_60px]" />

      <motion.div
        animate={{
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute top-20 left-0 w-[400px] h-[400px] bg-cyan-500/10 blur-[140px] rounded-full"
      />

      <motion.div
        animate={{
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/10 blur-[140px] rounded-full"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">

        {/* HERO */}

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          className="text-center mb-24"
        >

          <motion.div
            animate={{
              y: [0, -12, 0],
              rotate: [0, 3, -3, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="w-20 h-20 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center mx-auto mb-10 shadow-[0_0_50px_rgba(34,211,238,0.3)]"
          >

            <Sparkles className="w-10 h-10 text-white" />

          </motion.div>

          <motion.h1
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.2,
            }}
            className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-8"
          >

            About{" "}

            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              CyberRig
            </span>

          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.4,
            }}
            className="text-gray-400 text-lg leading-9 max-w-3xl mx-auto"
          >

            We believe everyone deserves a powerful, beautifully crafted gaming PC.
            Our mission is to make premium PC building accessible, intuitive,
            and exciting for everyone — from first-time builders to seasoned enthusiasts.

          </motion.p>

        </motion.div>

        {/* STATS */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24">

          {stats.map((stat, index) => (

            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * 0.15,
                duration: 0.7,
              }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="group relative overflow-hidden bg-[#0B1020] border border-purple-500/20 rounded-2xl p-8 text-center"
            >

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-cyan-500/10 to-purple-500/10" />

              <motion.div
                whileHover={{
                  rotate: 8,
                  scale: 1.1,
                }}
                className="relative z-10"
              >

                <stat.icon className="w-8 h-8 text-cyan-400 mx-auto mb-5" />

              </motion.div>

              <h2 className="relative z-10 text-4xl font-black mb-2">

                <Counter
                  end={stat.value}
                  suffix={stat.suffix}
                />

              </h2>

              <p className="relative z-10 text-gray-400 text-sm">
                {stat.label}
              </p>

            </motion.div>

          ))}

        </div>

        {/* STORY */}

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
          className="mb-28"
        >

          <div className="bg-[#0B1020] border border-purple-500/20 rounded-3xl overflow-hidden grid lg:grid-cols-2">

            <motion.div
              whileHover={{
                scale: 1.02,
              }}
              className="relative overflow-hidden"
            >

              <img
                src={storyImage}
                alt="CyberRig Story"
                className="w-full h-full object-cover hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

            </motion.div>

            <div className="p-8 md:p-12 flex flex-col justify-center">

              <motion.h2
                initial={{
                  opacity: 0,
                  x: 30,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                }}
                className="text-4xl font-bold mb-8"
              >

                Our{" "}

                <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                  Story
                </span>

              </motion.h2>

              <motion.p
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.2,
                }}
                viewport={{
                  once: true,
                }}
                className="text-gray-400 leading-8 mb-6"
              >

                CyberRig was born in a small garage in 2016, when our founder
                Alex Chen built his first custom gaming PC and realized how frustrating
                and confusing the process could be for newcomers.

              </motion.p>

              <motion.p
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.4,
                }}
                viewport={{
                  once: true,
                }}
                className="text-gray-400 leading-8 mb-6"
              >

                What started as a passion project helping friends build their dream rigs
                quickly grew into something much bigger. Today, CyberRig has helped over
                15,000 gamers and professionals build their perfect PC.

              </motion.p>

              <motion.p
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.6,
                }}
                viewport={{
                  once: true,
                }}
                className="text-gray-400 leading-8"
              >

                We have grown from a one-person operation to a team of passionate builders,
                techs, and support specialists — all united by one mission:
                making PC building awesome for everyone.

              </motion.p>

            </div>

          </div>

        </motion.div>

        {/* VALUES */}

        <div className="mb-28">

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            className="text-center mb-16"
          >

            <h2 className="text-5xl font-bold mb-5">

              Our{" "}

              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Values
              </span>

            </h2>

            <p className="text-gray-400 text-lg">
              The principles that guide everything we do
            </p>

          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">

            {values.map((value, index) => (

              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="group bg-[#0B1020] border border-purple-500/20 rounded-2xl p-8"
              >

                <motion.div
                  whileHover={{
                    rotate: 8,
                    scale: 1.1,
                  }}
                  className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-6"
                >

                  <value.icon className="w-7 h-7 text-cyan-400" />

                </motion.div>

                <h3 className="text-2xl font-bold mb-4">
                  {value.title}
                </h3>

                <p className="text-gray-400 leading-8">
                  {value.description}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

        {/* TEAM */}

        <div className="mb-28">

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            className="text-center mb-16"
          >

            <h2 className="text-5xl font-bold mb-5">

              Meet the{" "}

              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Team
              </span>

            </h2>

            <p className="text-gray-400 text-lg">
              The passionate people behind every build
            </p>

          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

            {team.map((member, index) => (

              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -12,
                }}
                className="group bg-[#0B1020] border border-purple-500/20 rounded-2xl p-8 text-center"
              >

                <motion.div
                  whileHover={{
                    scale: 1.08,
                  }}
                  className="w-28 h-28 rounded-full overflow-hidden mx-auto mb-6 border-2 border-cyan-500/20"
                >

                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />

                </motion.div>

                <h3 className="text-lg font-bold mb-2">
                  {member.name}
                </h3>

                <p className="text-gray-400 text-sm">
                  {member.role}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

        {/* CTA */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
        >

          <div className="relative overflow-hidden bg-[#0B1020] border border-purple-500/20 rounded-3xl p-12 md:p-20 text-center">

            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
              }}
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-purple-500/10 blur-[120px]"
            />

            <div className="relative z-10">

              <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">

                Ready to Build{" "}

                <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                  Your Dream PC?
                </span>

              </h2>

              <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-8 mb-10">

                Join thousands of satisfied builders and create your perfect gaming setup today.

              </p>

              <div className="flex flex-wrap justify-center gap-5">

                <Link to="/builder">

                  <motion.button
                    whileHover={{
                      scale: 1.06,
                    }}
                    whileTap={{
                      scale: 0.95,
                    }}
                    className="bg-purple-600 hover:bg-purple-700 transition px-10 py-4 rounded-xl font-medium flex items-center gap-2 shadow-lg shadow-purple-500/20"
                  >

                    <Sparkles className="w-5 h-5" />

                    Start Building

                  </motion.button>

                </Link>

                <Link to="/shop">

                  <motion.button
                    whileHover={{
                      scale: 1.06,
                    }}
                    whileTap={{
                      scale: 0.95,
                    }}
                    className="border border-purple-500/30 hover:bg-purple-500/10 transition px-10 py-4 rounded-xl font-medium flex items-center gap-2"
                  >

                    Browse Components

                    <ArrowRight className="w-4 h-4" />

                  </motion.button>

                </Link>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </div>
  );
}

export default About;