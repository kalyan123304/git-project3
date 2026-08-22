/**
 * ============================================================================
 * NEXUSVERSE - 100 GAMIFIED ACHIEVEMENTS REGISTRY
 * ============================================================================
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusAchievementsData = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const achievements = [
  {
    "id": "ach-1",
    "title": "Milestone #1: Gaming Master 1",
    "category": "Gaming",
    "description": "Attain the Bronze threshold in gaming platform challenges and system operations.",
    "icon": "\ud83c\udfae",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 1 across platform telemetry."
  },
  {
    "id": "ach-2",
    "title": "Milestone #2: Learning Master 2",
    "category": "Learning",
    "description": "Attain the Silver threshold in learning platform challenges and system operations.",
    "icon": "\ud83d\udc0d",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 2 across platform telemetry."
  },
  {
    "id": "ach-3",
    "title": "Milestone #3: Community Master 3",
    "category": "Community",
    "description": "Attain the Gold threshold in community platform challenges and system operations.",
    "icon": "\ud83e\udde0",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 3 across platform telemetry."
  },
  {
    "id": "ach-4",
    "title": "Milestone #4: Streak Master 4",
    "category": "Streak",
    "description": "Attain the Platinum threshold in streak platform challenges and system operations.",
    "icon": "\ud83e\udd16",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 4 across platform telemetry."
  },
  {
    "id": "ach-5",
    "title": "Milestone #5: Profile Master 5",
    "category": "Profile",
    "description": "Attain the Diamond threshold in profile platform challenges and system operations.",
    "icon": "\u2328\ufe0f",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 5 across platform telemetry."
  },
  {
    "id": "ach-6",
    "title": "Milestone #6: Special Master 6",
    "category": "Special",
    "description": "Attain the Bronze threshold in special platform challenges and system operations.",
    "icon": "\u2753",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 6 across platform telemetry."
  },
  {
    "id": "ach-7",
    "title": "Milestone #7: Gaming Master 7",
    "category": "Gaming",
    "description": "Attain the Silver threshold in gaming platform challenges and system operations.",
    "icon": "\ud83e\udde9",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 7 across platform telemetry."
  },
  {
    "id": "ach-8",
    "title": "Milestone #8: Learning Master 8",
    "category": "Learning",
    "description": "Attain the Gold threshold in learning platform challenges and system operations.",
    "icon": "\ud83d\udd22",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 8 across platform telemetry."
  },
  {
    "id": "ach-9",
    "title": "Milestone #9: Community Master 9",
    "category": "Community",
    "description": "Attain the Platinum threshold in community platform challenges and system operations.",
    "icon": "\ud83d\udcda",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 9 across platform telemetry."
  },
  {
    "id": "ach-10",
    "title": "Milestone #10: Streak Master 10",
    "category": "Streak",
    "description": "Attain the Diamond threshold in streak platform challenges and system operations.",
    "icon": "\ud83d\udcdc",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 10 across platform telemetry."
  },
  {
    "id": "ach-11",
    "title": "Milestone #11: Profile Master 11",
    "category": "Profile",
    "description": "Attain the Bronze threshold in profile platform challenges and system operations.",
    "icon": "\ud83c\udf93",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 11 across platform telemetry."
  },
  {
    "id": "ach-12",
    "title": "Milestone #12: Special Master 12",
    "category": "Special",
    "description": "Attain the Silver threshold in special platform challenges and system operations.",
    "icon": "\ud83d\udcac",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 12 across platform telemetry."
  },
  {
    "id": "ach-13",
    "title": "Milestone #13: Gaming Master 13",
    "category": "Gaming",
    "description": "Attain the Gold threshold in gaming platform challenges and system operations.",
    "icon": "\u2764\ufe0f",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 13 across platform telemetry."
  },
  {
    "id": "ach-14",
    "title": "Milestone #14: Learning Master 14",
    "category": "Learning",
    "description": "Attain the Platinum threshold in learning platform challenges and system operations.",
    "icon": "\ud83d\udd25",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 14 across platform telemetry."
  },
  {
    "id": "ach-15",
    "title": "Milestone #15: Community Master 15",
    "category": "Community",
    "description": "Attain the Diamond threshold in community platform challenges and system operations.",
    "icon": "\u26a1",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 15 across platform telemetry."
  },
  {
    "id": "ach-16",
    "title": "Milestone #16: Streak Master 16",
    "category": "Streak",
    "description": "Attain the Bronze threshold in streak platform challenges and system operations.",
    "icon": "\ud83d\udc8e",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 16 across platform telemetry."
  },
  {
    "id": "ach-17",
    "title": "Milestone #17: Profile Master 17",
    "category": "Profile",
    "description": "Attain the Silver threshold in profile platform challenges and system operations.",
    "icon": "\ud83c\udfc6",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 17 across platform telemetry."
  },
  {
    "id": "ach-18",
    "title": "Milestone #18: Special Master 18",
    "category": "Special",
    "description": "Attain the Gold threshold in special platform challenges and system operations.",
    "icon": "\ud83c\udf96\ufe0f",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 18 across platform telemetry."
  },
  {
    "id": "ach-19",
    "title": "Milestone #19: Gaming Master 19",
    "category": "Gaming",
    "description": "Attain the Platinum threshold in gaming platform challenges and system operations.",
    "icon": "\ud83c\udf1f",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 19 across platform telemetry."
  },
  {
    "id": "ach-20",
    "title": "Milestone #20: Learning Master 20",
    "category": "Learning",
    "description": "Attain the Diamond threshold in learning platform challenges and system operations.",
    "icon": "\ud83d\udee1\ufe0f",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 20 across platform telemetry."
  },
  {
    "id": "ach-21",
    "title": "Milestone #21: Community Master 21",
    "category": "Community",
    "description": "Attain the Bronze threshold in community platform challenges and system operations.",
    "icon": "\ud83c\udfae",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 21 across platform telemetry."
  },
  {
    "id": "ach-22",
    "title": "Milestone #22: Streak Master 22",
    "category": "Streak",
    "description": "Attain the Silver threshold in streak platform challenges and system operations.",
    "icon": "\ud83d\udc0d",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 22 across platform telemetry."
  },
  {
    "id": "ach-23",
    "title": "Milestone #23: Profile Master 23",
    "category": "Profile",
    "description": "Attain the Gold threshold in profile platform challenges and system operations.",
    "icon": "\ud83e\udde0",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 23 across platform telemetry."
  },
  {
    "id": "ach-24",
    "title": "Milestone #24: Special Master 24",
    "category": "Special",
    "description": "Attain the Platinum threshold in special platform challenges and system operations.",
    "icon": "\ud83e\udd16",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 24 across platform telemetry."
  },
  {
    "id": "ach-25",
    "title": "Milestone #25: Gaming Master 25",
    "category": "Gaming",
    "description": "Attain the Diamond threshold in gaming platform challenges and system operations.",
    "icon": "\u2328\ufe0f",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 25 across platform telemetry."
  },
  {
    "id": "ach-26",
    "title": "Milestone #26: Learning Master 26",
    "category": "Learning",
    "description": "Attain the Bronze threshold in learning platform challenges and system operations.",
    "icon": "\u2753",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 26 across platform telemetry."
  },
  {
    "id": "ach-27",
    "title": "Milestone #27: Community Master 27",
    "category": "Community",
    "description": "Attain the Silver threshold in community platform challenges and system operations.",
    "icon": "\ud83e\udde9",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 27 across platform telemetry."
  },
  {
    "id": "ach-28",
    "title": "Milestone #28: Streak Master 28",
    "category": "Streak",
    "description": "Attain the Gold threshold in streak platform challenges and system operations.",
    "icon": "\ud83d\udd22",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 28 across platform telemetry."
  },
  {
    "id": "ach-29",
    "title": "Milestone #29: Profile Master 29",
    "category": "Profile",
    "description": "Attain the Platinum threshold in profile platform challenges and system operations.",
    "icon": "\ud83d\udcda",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 29 across platform telemetry."
  },
  {
    "id": "ach-30",
    "title": "Milestone #30: Special Master 30",
    "category": "Special",
    "description": "Attain the Diamond threshold in special platform challenges and system operations.",
    "icon": "\ud83d\udcdc",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 30 across platform telemetry."
  },
  {
    "id": "ach-31",
    "title": "Milestone #31: Gaming Master 31",
    "category": "Gaming",
    "description": "Attain the Bronze threshold in gaming platform challenges and system operations.",
    "icon": "\ud83c\udf93",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 31 across platform telemetry."
  },
  {
    "id": "ach-32",
    "title": "Milestone #32: Learning Master 32",
    "category": "Learning",
    "description": "Attain the Silver threshold in learning platform challenges and system operations.",
    "icon": "\ud83d\udcac",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 32 across platform telemetry."
  },
  {
    "id": "ach-33",
    "title": "Milestone #33: Community Master 33",
    "category": "Community",
    "description": "Attain the Gold threshold in community platform challenges and system operations.",
    "icon": "\u2764\ufe0f",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 33 across platform telemetry."
  },
  {
    "id": "ach-34",
    "title": "Milestone #34: Streak Master 34",
    "category": "Streak",
    "description": "Attain the Platinum threshold in streak platform challenges and system operations.",
    "icon": "\ud83d\udd25",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 34 across platform telemetry."
  },
  {
    "id": "ach-35",
    "title": "Milestone #35: Profile Master 35",
    "category": "Profile",
    "description": "Attain the Diamond threshold in profile platform challenges and system operations.",
    "icon": "\u26a1",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 35 across platform telemetry."
  },
  {
    "id": "ach-36",
    "title": "Milestone #36: Special Master 36",
    "category": "Special",
    "description": "Attain the Bronze threshold in special platform challenges and system operations.",
    "icon": "\ud83d\udc8e",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 36 across platform telemetry."
  },
  {
    "id": "ach-37",
    "title": "Milestone #37: Gaming Master 37",
    "category": "Gaming",
    "description": "Attain the Silver threshold in gaming platform challenges and system operations.",
    "icon": "\ud83c\udfc6",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 37 across platform telemetry."
  },
  {
    "id": "ach-38",
    "title": "Milestone #38: Learning Master 38",
    "category": "Learning",
    "description": "Attain the Gold threshold in learning platform challenges and system operations.",
    "icon": "\ud83c\udf96\ufe0f",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 38 across platform telemetry."
  },
  {
    "id": "ach-39",
    "title": "Milestone #39: Community Master 39",
    "category": "Community",
    "description": "Attain the Platinum threshold in community platform challenges and system operations.",
    "icon": "\ud83c\udf1f",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 39 across platform telemetry."
  },
  {
    "id": "ach-40",
    "title": "Milestone #40: Streak Master 40",
    "category": "Streak",
    "description": "Attain the Diamond threshold in streak platform challenges and system operations.",
    "icon": "\ud83d\udee1\ufe0f",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 40 across platform telemetry."
  },
  {
    "id": "ach-41",
    "title": "Milestone #41: Profile Master 41",
    "category": "Profile",
    "description": "Attain the Bronze threshold in profile platform challenges and system operations.",
    "icon": "\ud83c\udfae",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 41 across platform telemetry."
  },
  {
    "id": "ach-42",
    "title": "Milestone #42: Special Master 42",
    "category": "Special",
    "description": "Attain the Silver threshold in special platform challenges and system operations.",
    "icon": "\ud83d\udc0d",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 42 across platform telemetry."
  },
  {
    "id": "ach-43",
    "title": "Milestone #43: Gaming Master 43",
    "category": "Gaming",
    "description": "Attain the Gold threshold in gaming platform challenges and system operations.",
    "icon": "\ud83e\udde0",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 43 across platform telemetry."
  },
  {
    "id": "ach-44",
    "title": "Milestone #44: Learning Master 44",
    "category": "Learning",
    "description": "Attain the Platinum threshold in learning platform challenges and system operations.",
    "icon": "\ud83e\udd16",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 44 across platform telemetry."
  },
  {
    "id": "ach-45",
    "title": "Milestone #45: Community Master 45",
    "category": "Community",
    "description": "Attain the Diamond threshold in community platform challenges and system operations.",
    "icon": "\u2328\ufe0f",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 45 across platform telemetry."
  },
  {
    "id": "ach-46",
    "title": "Milestone #46: Streak Master 46",
    "category": "Streak",
    "description": "Attain the Bronze threshold in streak platform challenges and system operations.",
    "icon": "\u2753",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 46 across platform telemetry."
  },
  {
    "id": "ach-47",
    "title": "Milestone #47: Profile Master 47",
    "category": "Profile",
    "description": "Attain the Silver threshold in profile platform challenges and system operations.",
    "icon": "\ud83e\udde9",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 47 across platform telemetry."
  },
  {
    "id": "ach-48",
    "title": "Milestone #48: Special Master 48",
    "category": "Special",
    "description": "Attain the Gold threshold in special platform challenges and system operations.",
    "icon": "\ud83d\udd22",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 48 across platform telemetry."
  },
  {
    "id": "ach-49",
    "title": "Milestone #49: Gaming Master 49",
    "category": "Gaming",
    "description": "Attain the Platinum threshold in gaming platform challenges and system operations.",
    "icon": "\ud83d\udcda",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 49 across platform telemetry."
  },
  {
    "id": "ach-50",
    "title": "Milestone #50: Learning Master 50",
    "category": "Learning",
    "description": "Attain the Diamond threshold in learning platform challenges and system operations.",
    "icon": "\ud83d\udcdc",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 50 across platform telemetry."
  },
  {
    "id": "ach-51",
    "title": "Milestone #51: Community Master 51",
    "category": "Community",
    "description": "Attain the Bronze threshold in community platform challenges and system operations.",
    "icon": "\ud83c\udf93",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 51 across platform telemetry."
  },
  {
    "id": "ach-52",
    "title": "Milestone #52: Streak Master 52",
    "category": "Streak",
    "description": "Attain the Silver threshold in streak platform challenges and system operations.",
    "icon": "\ud83d\udcac",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 52 across platform telemetry."
  },
  {
    "id": "ach-53",
    "title": "Milestone #53: Profile Master 53",
    "category": "Profile",
    "description": "Attain the Gold threshold in profile platform challenges and system operations.",
    "icon": "\u2764\ufe0f",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 53 across platform telemetry."
  },
  {
    "id": "ach-54",
    "title": "Milestone #54: Special Master 54",
    "category": "Special",
    "description": "Attain the Platinum threshold in special platform challenges and system operations.",
    "icon": "\ud83d\udd25",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 54 across platform telemetry."
  },
  {
    "id": "ach-55",
    "title": "Milestone #55: Gaming Master 55",
    "category": "Gaming",
    "description": "Attain the Diamond threshold in gaming platform challenges and system operations.",
    "icon": "\u26a1",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 55 across platform telemetry."
  },
  {
    "id": "ach-56",
    "title": "Milestone #56: Learning Master 56",
    "category": "Learning",
    "description": "Attain the Bronze threshold in learning platform challenges and system operations.",
    "icon": "\ud83d\udc8e",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 56 across platform telemetry."
  },
  {
    "id": "ach-57",
    "title": "Milestone #57: Community Master 57",
    "category": "Community",
    "description": "Attain the Silver threshold in community platform challenges and system operations.",
    "icon": "\ud83c\udfc6",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 57 across platform telemetry."
  },
  {
    "id": "ach-58",
    "title": "Milestone #58: Streak Master 58",
    "category": "Streak",
    "description": "Attain the Gold threshold in streak platform challenges and system operations.",
    "icon": "\ud83c\udf96\ufe0f",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 58 across platform telemetry."
  },
  {
    "id": "ach-59",
    "title": "Milestone #59: Profile Master 59",
    "category": "Profile",
    "description": "Attain the Platinum threshold in profile platform challenges and system operations.",
    "icon": "\ud83c\udf1f",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 59 across platform telemetry."
  },
  {
    "id": "ach-60",
    "title": "Milestone #60: Special Master 60",
    "category": "Special",
    "description": "Attain the Diamond threshold in special platform challenges and system operations.",
    "icon": "\ud83d\udee1\ufe0f",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 60 across platform telemetry."
  },
  {
    "id": "ach-61",
    "title": "Milestone #61: Gaming Master 61",
    "category": "Gaming",
    "description": "Attain the Bronze threshold in gaming platform challenges and system operations.",
    "icon": "\ud83c\udfae",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 61 across platform telemetry."
  },
  {
    "id": "ach-62",
    "title": "Milestone #62: Learning Master 62",
    "category": "Learning",
    "description": "Attain the Silver threshold in learning platform challenges and system operations.",
    "icon": "\ud83d\udc0d",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 62 across platform telemetry."
  },
  {
    "id": "ach-63",
    "title": "Milestone #63: Community Master 63",
    "category": "Community",
    "description": "Attain the Gold threshold in community platform challenges and system operations.",
    "icon": "\ud83e\udde0",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 63 across platform telemetry."
  },
  {
    "id": "ach-64",
    "title": "Milestone #64: Streak Master 64",
    "category": "Streak",
    "description": "Attain the Platinum threshold in streak platform challenges and system operations.",
    "icon": "\ud83e\udd16",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 64 across platform telemetry."
  },
  {
    "id": "ach-65",
    "title": "Milestone #65: Profile Master 65",
    "category": "Profile",
    "description": "Attain the Diamond threshold in profile platform challenges and system operations.",
    "icon": "\u2328\ufe0f",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 65 across platform telemetry."
  },
  {
    "id": "ach-66",
    "title": "Milestone #66: Special Master 66",
    "category": "Special",
    "description": "Attain the Bronze threshold in special platform challenges and system operations.",
    "icon": "\u2753",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 66 across platform telemetry."
  },
  {
    "id": "ach-67",
    "title": "Milestone #67: Gaming Master 67",
    "category": "Gaming",
    "description": "Attain the Silver threshold in gaming platform challenges and system operations.",
    "icon": "\ud83e\udde9",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 67 across platform telemetry."
  },
  {
    "id": "ach-68",
    "title": "Milestone #68: Learning Master 68",
    "category": "Learning",
    "description": "Attain the Gold threshold in learning platform challenges and system operations.",
    "icon": "\ud83d\udd22",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 68 across platform telemetry."
  },
  {
    "id": "ach-69",
    "title": "Milestone #69: Community Master 69",
    "category": "Community",
    "description": "Attain the Platinum threshold in community platform challenges and system operations.",
    "icon": "\ud83d\udcda",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 69 across platform telemetry."
  },
  {
    "id": "ach-70",
    "title": "Milestone #70: Streak Master 70",
    "category": "Streak",
    "description": "Attain the Diamond threshold in streak platform challenges and system operations.",
    "icon": "\ud83d\udcdc",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 70 across platform telemetry."
  },
  {
    "id": "ach-71",
    "title": "Milestone #71: Profile Master 71",
    "category": "Profile",
    "description": "Attain the Bronze threshold in profile platform challenges and system operations.",
    "icon": "\ud83c\udf93",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 71 across platform telemetry."
  },
  {
    "id": "ach-72",
    "title": "Milestone #72: Special Master 72",
    "category": "Special",
    "description": "Attain the Silver threshold in special platform challenges and system operations.",
    "icon": "\ud83d\udcac",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 72 across platform telemetry."
  },
  {
    "id": "ach-73",
    "title": "Milestone #73: Gaming Master 73",
    "category": "Gaming",
    "description": "Attain the Gold threshold in gaming platform challenges and system operations.",
    "icon": "\u2764\ufe0f",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 73 across platform telemetry."
  },
  {
    "id": "ach-74",
    "title": "Milestone #74: Learning Master 74",
    "category": "Learning",
    "description": "Attain the Platinum threshold in learning platform challenges and system operations.",
    "icon": "\ud83d\udd25",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 74 across platform telemetry."
  },
  {
    "id": "ach-75",
    "title": "Milestone #75: Community Master 75",
    "category": "Community",
    "description": "Attain the Diamond threshold in community platform challenges and system operations.",
    "icon": "\u26a1",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 75 across platform telemetry."
  },
  {
    "id": "ach-76",
    "title": "Milestone #76: Streak Master 76",
    "category": "Streak",
    "description": "Attain the Bronze threshold in streak platform challenges and system operations.",
    "icon": "\ud83d\udc8e",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 76 across platform telemetry."
  },
  {
    "id": "ach-77",
    "title": "Milestone #77: Profile Master 77",
    "category": "Profile",
    "description": "Attain the Silver threshold in profile platform challenges and system operations.",
    "icon": "\ud83c\udfc6",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 77 across platform telemetry."
  },
  {
    "id": "ach-78",
    "title": "Milestone #78: Special Master 78",
    "category": "Special",
    "description": "Attain the Gold threshold in special platform challenges and system operations.",
    "icon": "\ud83c\udf96\ufe0f",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 78 across platform telemetry."
  },
  {
    "id": "ach-79",
    "title": "Milestone #79: Gaming Master 79",
    "category": "Gaming",
    "description": "Attain the Platinum threshold in gaming platform challenges and system operations.",
    "icon": "\ud83c\udf1f",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 79 across platform telemetry."
  },
  {
    "id": "ach-80",
    "title": "Milestone #80: Learning Master 80",
    "category": "Learning",
    "description": "Attain the Diamond threshold in learning platform challenges and system operations.",
    "icon": "\ud83d\udee1\ufe0f",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 80 across platform telemetry."
  },
  {
    "id": "ach-81",
    "title": "Milestone #81: Community Master 81",
    "category": "Community",
    "description": "Attain the Bronze threshold in community platform challenges and system operations.",
    "icon": "\ud83c\udfae",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 81 across platform telemetry."
  },
  {
    "id": "ach-82",
    "title": "Milestone #82: Streak Master 82",
    "category": "Streak",
    "description": "Attain the Silver threshold in streak platform challenges and system operations.",
    "icon": "\ud83d\udc0d",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 82 across platform telemetry."
  },
  {
    "id": "ach-83",
    "title": "Milestone #83: Profile Master 83",
    "category": "Profile",
    "description": "Attain the Gold threshold in profile platform challenges and system operations.",
    "icon": "\ud83e\udde0",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 83 across platform telemetry."
  },
  {
    "id": "ach-84",
    "title": "Milestone #84: Special Master 84",
    "category": "Special",
    "description": "Attain the Platinum threshold in special platform challenges and system operations.",
    "icon": "\ud83e\udd16",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 84 across platform telemetry."
  },
  {
    "id": "ach-85",
    "title": "Milestone #85: Gaming Master 85",
    "category": "Gaming",
    "description": "Attain the Diamond threshold in gaming platform challenges and system operations.",
    "icon": "\u2328\ufe0f",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 85 across platform telemetry."
  },
  {
    "id": "ach-86",
    "title": "Milestone #86: Learning Master 86",
    "category": "Learning",
    "description": "Attain the Bronze threshold in learning platform challenges and system operations.",
    "icon": "\u2753",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 86 across platform telemetry."
  },
  {
    "id": "ach-87",
    "title": "Milestone #87: Community Master 87",
    "category": "Community",
    "description": "Attain the Silver threshold in community platform challenges and system operations.",
    "icon": "\ud83e\udde9",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 87 across platform telemetry."
  },
  {
    "id": "ach-88",
    "title": "Milestone #88: Streak Master 88",
    "category": "Streak",
    "description": "Attain the Gold threshold in streak platform challenges and system operations.",
    "icon": "\ud83d\udd22",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 88 across platform telemetry."
  },
  {
    "id": "ach-89",
    "title": "Milestone #89: Profile Master 89",
    "category": "Profile",
    "description": "Attain the Platinum threshold in profile platform challenges and system operations.",
    "icon": "\ud83d\udcda",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 89 across platform telemetry."
  },
  {
    "id": "ach-90",
    "title": "Milestone #90: Special Master 90",
    "category": "Special",
    "description": "Attain the Diamond threshold in special platform challenges and system operations.",
    "icon": "\ud83d\udcdc",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 90 across platform telemetry."
  },
  {
    "id": "ach-91",
    "title": "Milestone #91: Gaming Master 91",
    "category": "Gaming",
    "description": "Attain the Bronze threshold in gaming platform challenges and system operations.",
    "icon": "\ud83c\udf93",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 91 across platform telemetry."
  },
  {
    "id": "ach-92",
    "title": "Milestone #92: Learning Master 92",
    "category": "Learning",
    "description": "Attain the Silver threshold in learning platform challenges and system operations.",
    "icon": "\ud83d\udcac",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 92 across platform telemetry."
  },
  {
    "id": "ach-93",
    "title": "Milestone #93: Community Master 93",
    "category": "Community",
    "description": "Attain the Gold threshold in community platform challenges and system operations.",
    "icon": "\u2764\ufe0f",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 93 across platform telemetry."
  },
  {
    "id": "ach-94",
    "title": "Milestone #94: Streak Master 94",
    "category": "Streak",
    "description": "Attain the Platinum threshold in streak platform challenges and system operations.",
    "icon": "\ud83d\udd25",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 94 across platform telemetry."
  },
  {
    "id": "ach-95",
    "title": "Milestone #95: Profile Master 95",
    "category": "Profile",
    "description": "Attain the Diamond threshold in profile platform challenges and system operations.",
    "icon": "\u26a1",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 95 across platform telemetry."
  },
  {
    "id": "ach-96",
    "title": "Milestone #96: Special Master 96",
    "category": "Special",
    "description": "Attain the Bronze threshold in special platform challenges and system operations.",
    "icon": "\ud83d\udc8e",
    "xp": 50,
    "tier": "Bronze",
    "condition": "Complete criteria for milestone 96 across platform telemetry."
  },
  {
    "id": "ach-97",
    "title": "Milestone #97: Gaming Master 97",
    "category": "Gaming",
    "description": "Attain the Silver threshold in gaming platform challenges and system operations.",
    "icon": "\ud83c\udfc6",
    "xp": 100,
    "tier": "Silver",
    "condition": "Complete criteria for milestone 97 across platform telemetry."
  },
  {
    "id": "ach-98",
    "title": "Milestone #98: Learning Master 98",
    "category": "Learning",
    "description": "Attain the Gold threshold in learning platform challenges and system operations.",
    "icon": "\ud83c\udf96\ufe0f",
    "xp": 150,
    "tier": "Gold",
    "condition": "Complete criteria for milestone 98 across platform telemetry."
  },
  {
    "id": "ach-99",
    "title": "Milestone #99: Community Master 99",
    "category": "Community",
    "description": "Attain the Platinum threshold in community platform challenges and system operations.",
    "icon": "\ud83c\udf1f",
    "xp": 200,
    "tier": "Platinum",
    "condition": "Complete criteria for milestone 99 across platform telemetry."
  },
  {
    "id": "ach-100",
    "title": "Milestone #100: Streak Master 100",
    "category": "Streak",
    "description": "Attain the Diamond threshold in streak platform challenges and system operations.",
    "icon": "\ud83d\udee1\ufe0f",
    "xp": 250,
    "tier": "Diamond",
    "condition": "Complete criteria for milestone 100 across platform telemetry."
  }
];

  return achievements;
}));
