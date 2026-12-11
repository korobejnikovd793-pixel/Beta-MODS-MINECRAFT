const parsedRealMods = [
  {
    name: "Raid Aftermath",
    ldr: "Fabric",
    img: "images/m_0_Raid_Aftermath.jpg",
    versions: {
      26.3: "https://cdn.modrinth.com/data/9WLFC9G9/versions/cTiwlTtt/raid_aftermath-fabric-1.0.1%2Bmc26.3.jar",
    },
  },
  {
    name: "Primordial Dragons",
    ldr: "Forge",
    img: "images/m_1_Primordial_Dragons.jpg",
    versions: {
      "1.20.1":
        "https://cdn.modrinth.com/data/s0fOJSra/versions/ZX5sCFIY/primordialdragons-1.0.0.jar",
    },
  },
  {
    name: "Woodcarver",
    ldr: "Fabric",
    img: "images/m_2_Woodcarver.jpg",
    versions: {
      "1.21.1":
        "https://cdn.modrinth.com/data/VlSemIx6/versions/8tDj0n0Y/woodcarver-1.0.0.jar",
    },
  },
  {
    name: "IC2Additions",
    ldr: "Forge",
    img: "images/m_7_IC2Additions.jpg",
    versions: {
      "1.12.2":
        "https://cdn.modrinth.com/data/FQEd7PyG/versions/k1k3AqYq/ic2additions1.12.2-2.2.2.jar",
    },
  },
  {
    name: "Better Caravans",
    ldr: "Fabric",
    img: "images/m_8_Better_Caravans.jpg",
    versions: {
      26.3: "https://cdn.modrinth.com/data/AfYuWICz/versions/5lQxxPii/bettercaravans-neoforge-26.3-1.3.1.jar",
    },
  },
  {
    name: "Oreganized",
    ldr: "Fabric",
    img: "images/m_10_Oreganized.jpg",
    versions: {
      "1.21.1":
        "https://cdn.modrinth.com/data/2FJutzEL/versions/9KLOnNlG/Oreganized-2.0.3-fabric.jar",
    },
  },
  {
    name: "Quality Food",
    ldr: "Forge",
    img: "images/m_11_Quality_Food.jpg",
    versions: {
      "26.1.2":
        "https://cdn.modrinth.com/data/Ahdn1OE0/versions/co59aDRX/quality_food-1.20.1-2.5.0-all.jar",
    },
  },
  {
    name: "Goblin's Tyranny",
    ldr: "Fabric",
    img: "images/m_12_Goblin_s_Tyranny.jpg",
    versions: {
      "1.21.1":
        "https://cdn.modrinth.com/data/pR2fUOHY/versions/VjcZbZjq/goblins_tyranny-1.2.4-neoforge-1.21.1.jar",
    },
  },
  {
    name: "Forsaken Bosses",
    ldr: "Forge",
    img: "images/m_13_Forsaken_Bosses.jpg",
    versions: {
      26.3: "https://cdn.modrinth.com/data/A2LR0FiU/versions/LJ3i5gFb/forsaken_crowns-8.0.0-forge-1.20.1.jar",
    },
  },
  {
    name: "Thicket",
    ldr: "Forge",
    img: "images/m_14_Thicket.jpg",
    versions: {
      "1.20.1":
        "https://cdn.modrinth.com/data/XyQq0PB2/versions/zunXaNi2/thicket-1.3.1-1.20.1.jar",
    },
  },
  {
    name: "Assorted Lights",
    ldr: "Fabric",
    img: "images/m_15_Assorted_Lights.jpg",
    versions: {
      26.3: "https://cdn.modrinth.com/data/3otego3f/versions/A99CdfuD/assortedlights-fabric-26.3-2.0.0.jar",
    },
  },
  {
    name: "Hydro's Orbital Laser",
    ldr: "Fabric",
    img: "images/m_16_Hydro_s_Orbital_Lase.jpg",
    versions: {
      26.2: "https://cdn.modrinth.com/data/SdNE1in0/versions/FZCQwImg/orbital_laser-1.0.0.jar",
    },
  },
  {
    name: "Last Days — Зомби-выживание и эвакуация",
    ldr: "Fabric",
    img: "images/m_17_Last_Days________-__.jpg",
    versions: {
      "1.20.1":
        "https://cdn.modrinth.com/data/XZ2XDnkr/versions/foz9Qp03/time-lived-1.0.0%2B1.20.1.jar",
    },
  },
  {
    name: "JukeBox",
    ldr: "Fabric",
    img: "images/m_18_JukeBox.jpg",
    versions: {
      "1.20.1":
        "https://cdn.modrinth.com/data/NtPNF0D7/versions/3QSemlLd/jukeboxcustomdiscfix-0.1.2-1.20.1.jar",
    },
  },
  {
    name: "SpiderSense",
    ldr: "Forge",
    img: "images/m_19_SpiderSense.jpg",
    versions: {
      "1.21.11":
        "https://cdn.modrinth.com/data/xzJiKY9X/versions/fWOadmu6/spidersense-1.0.4.jar",
    },
  },
  {
    name: "Biology Dictionary",
    ldr: "Forge",
    img: "images/m_21_Biology_Dictionary.jpg",
    versions: {
      26.3: "https://cdn.modrinth.com/data/S3ELyJhj/versions/rOFZhSkT/biology-dictionary-1.5.1-mc1.19.2-forge.jar",
    },
  },
  {
    name: "Glassential Renewed",
    ldr: "Fabric",
    img: "images/m_22_Glassential_Renewed.jpg",
    versions: {
      26.3: "https://cdn.modrinth.com/data/kc9FSsYx/versions/a58QqcrL/Glassential-renewed-fabric-1.21.1-3.2.5.jar",
    },
  },
  {
    name: "Copper Overthrow",
    ldr: "Forge",
    img: "images/m_24_Copper_Overthrow.jpg",
    versions: {
      "1.21.1":
        "https://cdn.modrinth.com/data/YmjYxO56/versions/ffnS1B9c/copperoverthrow-1.1.3-forge-1.20.1.jar",
    },
  },
  {
    name: "Randomised Firework Explosions",
    ldr: "Fabric",
    img: "images/m_29_Randomised_Firework_.jpg",
    versions: {
      "1.21.1":
        "https://cdn.modrinth.com/data/RfD1r8Rc/versions/uMo5p4Xm/randomised_fireworks-1.0.jar",
    },
  },
  {
    name: "Dragons Survival",
    ldr: "Fabric",
    img: "images/m_32_Dragons_Survival.jpg",
    versions: {
      "26.1.2":
        "https://cdn.modrinth.com/data/MPojIW3R/versions/B9Hkdojc/dragons_and_vampires-1.1.jar",
    },
  },
  {
    name: "Koopa's Critters",
    ldr: "Forge",
    img: "images/m_33_Koopa_s_Critters.jpg",
    versions: {
      "1.21.1":
        "https://cdn.modrinth.com/data/U5BtEYXm/versions/3XUvUL1L/Koopa%27sCritters_1.20.1Forge_V1.5.1.jar",
    },
  },
  {
    name: "Kobolds!",
    ldr: "Fabric",
    img: "images/m_34_Kobolds_.jpg",
    versions: {
      "1.21.11":
        "https://cdn.modrinth.com/data/ufaxN0Ay/versions/jVrbzr5J/Kobolds-4.0.3.jar",
    },
  },
  {
    name: "Bones And Swords",
    ldr: "Forge",
    img: "images/m_35_Bones_And_Swords.jpg",
    versions: {
      "1.20.1":
        "https://cdn.modrinth.com/data/KeUXXkmT/versions/41NE77Ud/BonesAndSwordsPreRelease1.20.1_3.jar",
    },
  },
  {
    name: "BetterOverworld",
    ldr: "Forge",
    img: "images/m_37_BetterOverworld.jpg",
    versions: {
      "26.1.2":
        "https://cdn.modrinth.com/data/SZ3VBamm/versions/IBUviPic/betteroverworld-1.0.0.jar",
    },
  },
  {
    name: "Ropeworks",
    ldr: "Forge",
    img: "images/m_39_Ropeworks.jpg",
    versions: {
      "1.21.1":
        "https://cdn.modrinth.com/data/UgEFcYvp/versions/XHYGzeoh/ropeworks-1.0.3-1.21.1-neo.jar",
    },
  },
  {
    name: "Creeper Diversity",
    ldr: "Fabric",
    img: "images/m_40_Creeper_Diversity.jpg",
    versions: {
      "26.1.2":
        "https://cdn.modrinth.com/data/mtCEHRYM/versions/P1pGEsva/CreeperDiversity-fabric-26.1.2-0.1.0-beta.1.jar",
    },
  },
  {
    name: "Ghost Villager",
    ldr: "Forge",
    img: "images/m_41_Ghost_Villager.jpg",
    versions: {
      "1.21.1":
        "https://cdn.modrinth.com/data/uIo0TEcf/versions/AZQ5GhYE/ghost_villager-forge-1.0.0%2B1.20.1.jar",
    },
  },
  {
    name: "Dark Hunt",
    ldr: "Forge",
    img: "images/m_42_Dark_Hunt.jpg",
    versions: {
      "1.20.1":
        "https://cdn.modrinth.com/data/BHBFhz0o/versions/UwHnVL8Z/dark_dweller-1.19.2-0.4.jar",
    },
  },
  {
    name: "FNaF's UNIVERSE/FANVERSE",
    ldr: "Fabric",
    img: "images/m_44_FNaF_s_UNIVERSE_FANV.jpg",
    versions: {
      "1.21.1":
        "https://cdn.modrinth.com/data/QxZNgn7b/versions/IZ21RCqe/FNaF%27s%20UF%20%28fabric%201.21.1%29%20-%20WINTER%20PATCH%202.jar",
    },
  },
  {
    name: "ModernMarkings",
    ldr: "Forge",
    img: "images/m_45_ModernMarkings.jpg",
    versions: {
      "26.1.2":
        "https://cdn.modrinth.com/data/efD07SBK/versions/lUTddM8Q/modernmarkings-0.4.0-1.7.10.jar",
    },
  },
  {
    name: "Arthropod Phobia Expansions",
    ldr: "Fabric",
    img: "images/m_46_Arthropod_Phobia_Exp.jpg",
    versions: {
      "26.1.2":
        "https://cdn.modrinth.com/data/k0RPP4IO/versions/A8qaFNZc/ArPhEx-6.0.5-fabric-26.1.2.jar",
    },
  },
  {
    name: "Eternal Starlight",
    ldr: "Fabric",
    img: "images/m_48_Eternal_Starlight.jpg",
    versions: {
      "1.21.1":
        "https://cdn.modrinth.com/data/XvcfUGfB/versions/IEMbUy5a/eternalstarlight-0.9.2-hotfix%2B1.21.1-fabric.jar",
    },
  },
  {
    name: "MCA Reborn",
    ldr: "Forge",
    img: "images/m_49_MCA_Reborn.jpg",
    versions: {
      26.2: "https://cdn.modrinth.com/data/1W98a849/versions/jcaQPEz7/minecraft-comes-alive-7.7.3%2B1.20.1-universal.jar",
    },
  },
];
