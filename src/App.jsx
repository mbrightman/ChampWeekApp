import React, { useState, useEffect, useRef } from 'react';


// =============================================================================
// UNIVERSAL BRACKET STRUCTURE CONFIGS
// =============================================================================
const BRACKET_CONFIGS = {
  // 18 Teams (Big Ten Behemoth - 6 Rounds)
  TRIPLE_BYE_18: {
    rounds: [
      { name: 'Round 1',       slots: 4, ghosts: [1, 3] }, // Pushes games to top and bottom paths
      { name: 'Round 2',       slots: 4, ghosts: [] },
      { name: 'Round 3',       slots: 4, ghosts: [] },
      { name: 'Quarterfinals', slots: 4, ghosts: [] },
      { name: 'Semifinals',    slots: 2, ghosts: [] },
      { name: 'Championship',  slots: 1, ghosts: [] },
    ],
  },
  // 16 Teams (SEC, Big 12)
  DOUBLE_BYE_16: {
    rounds: [
      { name: 'Round 1',       slots: 4, ghosts: [] },
      { name: 'Round 2',       slots: 4, ghosts: [] },
      { name: 'Quarterfinals', slots: 4, ghosts: [] },
      { name: 'Semifinals',    slots: 2, ghosts: [] },
      { name: 'Championship',  slots: 1, ghosts: [] },
    ],
  },
  // 15 Teams (ACC)
  DOUBLE_BYE_15: {
    rounds: [
      { name: 'Round 1',       slots: 4, ghosts: [2] }, // Leaves top slot empty for the 8/9 game in Rd 2
      { name: 'Round 2',       slots: 4, ghosts: []  },
      { name: 'Quarterfinals', slots: 4, ghosts: []  },
      { name: 'Semifinals',    slots: 2, ghosts: []  },
      { name: 'Championship',  slots: 1, ghosts: []  },
    ],
  },
  // 14 Teams (A-10, Sun Belt, AAC, CAA)
  DOUBLE_BYE_14: {
    rounds: [
      { name: 'Round 1',       slots: 4, ghosts: [0, 3] }, // Centers the 2 games in slots 1 and 2
      { name: 'Round 2',       slots: 4, ghosts: []     },
      { name: 'Quarterfinals', slots: 4, ghosts: []     },
      { name: 'Semifinals',    slots: 2, ghosts: []     },
      { name: 'Championship',  slots: 1, ghosts: []     },
    ],
  },
  // 13 Teams (MAAC, CAA)
  DOUBLE_BYE_13: {
    rounds: [
      { name: 'Round 1',       slots: 4, ghosts: [0, 2, 3] }, // Only 1 game played in Rd 1
      { name: 'Round 2',       slots: 4, ghosts: [] },
      { name: 'Quarterfinals', slots: 4, ghosts: [] },
      { name: 'Semifinals',    slots: 2, ghosts: [] },
      { name: 'Championship',  slots: 1, ghosts: [] },
    ],
  },
  // 12 Teams (MWC)
  SINGLE_BYE_12: {
    rounds: [
      { name: 'Round 1',       slots: 4, ghosts: [] },
      { name: 'Quarterfinals', slots: 4, ghosts: [] },
      { name: 'Semifinals',    slots: 2, ghosts: [] },
      { name: 'Championship',  slots: 1, ghosts: [] },
    ],
  },
  // UNIQUE 12 Teams (SWAC)
  DOUBLE_BYE_12: {
    rounds: [
      { name: 'Round 1',       slots: 4, ghosts: [1, 2] },
      { name: 'Round 2',       slots: 4, ghosts: [1, 2] },    // 2 Games
      { name: 'Quarterfinals', slots: 4, ghosts: [] },
      { name: 'Semifinals',    slots: 2, ghosts: [] },        // 2 Games
      { name: 'Championship',  slots: 1, ghosts: [] },        // 1 Game
    ],
  },
  // 11 Teams (Big East, Mountain West, Horizon)
  SINGLE_BYE_11: {
    rounds: [
      { name: 'Round 1',       slots: 4, ghosts: [1] }, // Pushes the 3 games to the bottom slots
      { name: 'Quarterfinals', slots: 4, ghosts: []  },
      { name: 'Semifinals',    slots: 2, ghosts: []  },
      { name: 'Championship',  slots: 1, ghosts: []  },
    ],
  },
  // 10 Teams (Big Sky, CUSA, SoCon, Patriot)
  SINGLE_BYE_10: {
    rounds: [
      { name: 'Round 1',       slots: 4, ghosts: [1, 2] }, // Centers the 2 games
      { name: 'Quarterfinals', slots: 4, ghosts: []     },
      { name: 'Semifinals',    slots: 2, ghosts: []     },
      { name: 'Championship',  slots: 1, ghosts: []     },
    ],
  },
  // 9 Teams (Big South)
  SINGLE_BYE_9: {
    rounds: [
      { name: 'Round 1',       slots: 4, ghosts: [1, 2, 3] }, // 1 game played at the bottom
      { name: 'Quarterfinals', slots: 4, ghosts: [] },
      { name: 'Semifinals',    slots: 2, ghosts: [] },
      { name: 'Championship',  slots: 1, ghosts: [] },
    ],
  },
  // Single Bye 7 Teams (MEAC)
  SINGLE_BYE_7: {
    rounds: [
      { name: 'Round 1',       slots: 4, ghosts: [1] },
      { name: 'Semifinals',    slots: 2, ghosts: [] },        // 2 Games
      { name: 'Championship',  slots: 1, ghosts: [] },        // 1 Game
    ],
  },
  // 8 Teams (MAC, Big West, Summit, ASUN, MEAC, SWAC, WAC, America East, NEC)
  ELITE_8: {
    rounds: [
      { name: 'Quarterfinals', slots: 4, ghosts: [] },
      { name: 'Semifinals',    slots: 2, ghosts: [] },
      { name: 'Championship',  slots: 1, ghosts: [] },
    ],
  },
  // Unique 8 Teams (OVC, Southland, Big West)
  DOUBLE_BYE_8: {
    rounds: [
      { name: 'Round 1',       slots: 4, ghosts: [1, 2] },
      { name: 'Round 2',       slots: 4, ghosts: [1, 2] },    // 2 Games
      { name: 'Semifinals',    slots: 2, ghosts: [] },        // 2 Games
      { name: 'Championship',  slots: 1, ghosts: [] },        // 1 Game
    ],
  },
  // Unique 7 Teams (WAC)
  DOUBLE_BYE_7: {
    rounds: [
      { name: 'Round 1',       slots: 4, ghosts: [0, 1, 2] },
      { name: 'Round 2',       slots: 4, ghosts: [1, 2] },    // 2 Games
      { name: 'Semifinals',    slots: 2, ghosts: [] },        // 2 Games
      { name: 'Championship',  slots: 1, ghosts: [] },        // 1 Game
    ],
  },
  // 4 Teams (Ivy League)
  FINAL_4: {
    rounds: [
      { name: 'Semifinals',    slots: 2, ghosts: [] },
      { name: 'Championship',  slots: 1, ghosts: [] },
    ],
  },
  // The Stepladder (WCC)
  STEPLADDER_WCC: {
    rounds: [
      { name: 'Round 1',       slots: 4, ghosts: [1, 2] },
      { name: 'Round 2',       slots: 4, ghosts: [1, 2] },    // 2 Games
      { name: 'Round 3',       slots: 4, ghosts: [1, 2] },    // 2 Games
      { name: 'Round 4',       slots: 4, ghosts: [1, 2] },    // 2 Games
      { name: 'Semifinals',    slots: 2, ghosts: [] },        // 2 Games
      { name: 'Championship',  slots: 1, ghosts: [] },        // 1 Game
    ],
  },
  // The Death Stepladder (Sun Belt)
  STEPLADDER_SBELT: {
    rounds: [
      { name: 'Round 1',       slots: 4, ghosts: [1, 2] },
      { name: 'Round 2',       slots: 4, ghosts: [1, 2] },    // 2 Games
      { name: 'Round 3',       slots: 4, ghosts: [1, 2] },    // 2 Games
      { name: 'Round 4',       slots: 4, ghosts: [1, 2] },    // 2 Games
      { name: 'Round 5',       slots: 4, ghosts: [1, 2] },    // 2 Games
      { name: 'Semifinals',    slots: 2, ghosts: [] },        // 2 Games
      { name: 'Championship',  slots: 1, ghosts: [] },        // 1 Game
    ],
  },
  // Awkward Stepladder (American)
  STEPLADDER_AMER: {
    rounds: [
      { name: 'Round 1',       slots: 4, ghosts: [1, 2] },
      { name: 'Round 2',       slots: 4, ghosts: [1, 2] },    // 2 Games
      { name: 'Round 3',       slots: 4, ghosts: [1, 2] },    // 2 Games
      { name: 'Semifinals',    slots: 2, ghosts: [] },        // 2 Games
      { name: 'Championship',  slots: 1, ghosts: [] },        // 1 Game
    ],
  },
  // Absurd 11 (Horizon)
  HORIZON: {
    rounds: [
      { name: 'Round 1',       slots: 5, ghosts: [1, 2, 3, 4] },
      { name: 'Round 2',       slots: 5, ghosts: [] },    
      { name: 'Round 3',       slots: 4, ghosts: [0, 2, 3] },    // 2 Games
      { name: 'Semifinals',    slots: 2, ghosts: [] },        // 2 Games
      { name: 'Championship',  slots: 1, ghosts: [] },        // 1 Game
    ],
  },
};

// =============================================================================
// CONFERENCE DEFINITIONS (ALL 31 DIVISION I CONFERENCES)
// =============================================================================
const CONFERENCES = [
  // === MAJOR CONFERENCES ===
  { id: '2',  name: 'ACC', shortName: 'ACC',          config: 'DOUBLE_BYE_15',  dateRange: '20260309-20260316' },
  { id: '4',  name: 'Big East', shortName: 'BIG EAST',      config: 'SINGLE_BYE_11',  dateRange: '20260309-20260316' },
  { id: '7',  name: 'Big Ten', shortName: 'B10',       config: 'TRIPLE_BYE_18',  dateRange: '20260309-20260316' },
  { id: '8',  name: 'Big 12', shortName: 'B12',        config: 'DOUBLE_BYE_16',  dateRange: '20260309-20260316' },
  { id: '23', name: 'SEC', shortName: 'SEC',           config: 'DOUBLE_BYE_16',  dateRange: '20260309-20260316' },
  
  // === HIGH-MID MAJOR CONFERENCES ===
  { id: '3',  name: 'A-10', shortName: 'A-10',          config: 'DOUBLE_BYE_14',  dateRange: '20260309-20260316' },
  { id: '62', name: 'American', shortName: 'AAC',      config: 'STEPLADDER_AMER',  dateRange: '20260309-20260316' },
  { id: '44', name: 'Mountain West', shortName: 'MWC', config: 'SINGLE_BYE_12',  dateRange: '20260309-20260316' },
  { id: '29', name: 'WCC', shortName: 'WCC',           config: 'STEPLADDER_WCC', dateRange: '20260304-20260316' },
  
  // === MID MAJOR CONFERENCES ===
  { id: '11', name: 'CUSA', shortName: 'CUSA',          config: 'SINGLE_BYE_10',  dateRange: '20260309-20260316' },
  { id: '12', name: 'Ivy League', shortName: 'IVY',    config: 'FINAL_4',        dateRange: '20260314-20260316' },
  { id: '14', name: 'MAC', shortName: 'MAC',           config: 'ELITE_8',        dateRange: '20260312-20260316' },
  { id: '18', name: 'MVC', shortName: 'MVC',           config: 'SINGLE_BYE_11',  dateRange: '20260304-20260316' },
  { id: '27', name: 'Sun Belt', shortName: 'SUN BELT',      config: 'STEPLADDER_SBELT',  dateRange: '20260303-20260316' },
  { id: '30', name: 'WAC', shortName: 'WAC',           config: 'DOUBLE_BYE_7',   dateRange: '20260309-20260316' },
  
  // === LOW MAJOR CONFERENCES ===
  { id: '1',  name: 'America East', shortName: 'AM EAST',  config: 'ELITE_8',        dateRange: '20260304-20260316' },
  { id: '46', name: 'ASUN', shortName: 'ASUN',          config: 'SINGLE_BYE_12',  dateRange: '20260304-20260316' },
  { id: '5',  name: 'Big Sky', shortName: 'BIG SKY',       config: 'SINGLE_BYE_10',  dateRange: '20260304-20260316' },
  { id: '6',  name: 'Big South', shortName: 'BIG SOUTH',     config: 'SINGLE_BYE_9',   dateRange: '20260304-20260316' },
  { id: '9',  name: 'Big West', shortName: 'BIG WEST',      config: 'DOUBLE_BYE_8',   dateRange: '20260309-20260316' },
  { id: '10', name: 'CAA', shortName: 'CAA',           config: 'DOUBLE_BYE_13',  dateRange: '20260304-20260316' },
  { id: '45', name: 'Horizon', shortName: 'HORIZ',       config: 'HORIZON',        dateRange: '20260302-20260316' },
  { id: '13', name: 'MAAC', shortName: 'MAAC',          config: 'SINGLE_BYE_10',  dateRange: '20260304-20260316' }, 
  { id: '16', name: 'MEAC', shortName: 'MEAC',          config: 'SINGLE_BYE_7',   dateRange: '20260311-20260316' },
  { id: '19', name: 'NEC', shortName: 'NEC',           config: 'ELITE_8',        dateRange: '20260304-20260316' },
  { id: '20', name: 'OVC', shortName: 'OVC',           config: 'DOUBLE_BYE_8', dateRange: '20260304-20260316' },
  { id: '22', name: 'Patriot', shortName: 'PATRIOT',       config: 'SINGLE_BYE_10',  dateRange: '20260303-20260316' },
  { id: '24', name: 'SoCon', shortName: 'SOCON',         config: 'SINGLE_BYE_10',  dateRange: '20260304-20260316' },
  { id: '25', name: 'Southland', shortName: 'SOUTH',     config: 'DOUBLE_BYE_8', dateRange: '20260304-20260316' },
  { id: '26', name: 'SWAC', shortName: 'SWAC',          config: 'DOUBLE_BYE_12',  dateRange: '20260309-20260316' },
  { id: '49', name: 'Summit', shortName: 'SUMMIT',        config: 'SINGLE_BYE_9',   dateRange: '20260304-20260316' },
];


// =============================================================================
// DATA TRANSFORMATION
// =============================================================================
const formatGameTime = (dateString) => {
  if (!dateString) return "TBD";
  const date = new Date(dateString);
  
  // Format as "Mar 10, 2:00 PM"
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });
};

// Add any conference IDs here that shuffle their brackets after early rounds!
const RESEEDING_CONFERENCES = ['1']; // '1' is America East

const getBracketOrder = (game, isReseeder = false) => {
  // Safely extract seeds (treat missing seeds as 99)
  const s1 = parseInt(game.teams?.[0]?.seed) || 99;
  const s2 = parseInt(game.teams?.[1]?.seed) || 99;

  // Find the "favored" team (lowest numerical seed) anchoring this game
  const bestSeed = Math.min(s1, s2);

  // If both teams are TBD (99), send to the bottom of the pile
  if (bestSeed === 99) return 99;

  // 🚨 THE RESEEDER INTERCEPTOR 🚨
  // If this conference re-seeds, we throw the static NCAA paths out the window.
  // The highest remaining seed is the new king and MUST go to the top slot.
  if (isReseeder) {
    return bestSeed; // e.g., A 3-seed returns 3, beating a 4-seed (4) for the top slot!
  }

  // THE MASTER STATIC BRACKET PATHS
  const verticalOrder = {
    1: 1,  16: 1,  // Top-most path (feeds #1)
    8: 2,  9: 2,   // Second path down (feeds #8)
    5: 3,  12: 3,  // Third path down (feeds #5)
    4: 4,  13: 4,  // Fourth path down (feeds #4)
    6: 5,  11: 5,  // Fifth path down (feeds #6)
    3: 6,  14: 6,  // Sixth path down (feeds #3)
    7: 7,  10: 7,  // Seventh path down (feeds #7)
    2: 8,  15: 8   // Bottom-most path (feeds #2)
  };

  return verticalOrder[bestSeed] || 99;
};

const buildBracketRounds = (games, conferenceId) => {
  if (!games || games.length === 0) return [];

  const conf = CONFERENCES.find(c => c.id === conferenceId);
  if (!conf) return [];

  const config = BRACKET_CONFIGS[conf.config];
  if (!config) return [];

  // 🚨 Determine if this specific conference requires the Reseeder Interceptor
  const isReseeder = RESEEDING_CONFERENCES.includes(conferenceId);

  const sortedGames = [...games].sort((a, b) => new Date(a.date) - new Date(b.date));
  let gamePointer = 0;

  return config.rounds.map((roundConfig) => {
    const { name: roundName, slots, ghosts } = roundConfig;
    const expectedGames = slots - ghosts.length;
    
    const gamesForRound = sortedGames.slice(gamePointer, gamePointer + expectedGames);
    gamePointer += expectedGames;

    // VISUAL FIX: Sort games using the interceptor flag!
    gamesForRound.sort((a, b) => getBracketOrder(a, isReseeder) - getBracketOrder(b, isReseeder));


    const displaySlots = [];
    let roundGamePointer = 0;

    for (let i = 0; i < slots; i++) {
      if (ghosts.includes(i)) {
        displaySlots.push({
          isGhost: true,
          id: `ghost-${conferenceId}-${roundName}-${i}`,
        });
      } else {
        const rawGame = gamesForRound[roundGamePointer];
        displaySlots.push(
          rawGame
            ? {
                id: rawGame.id,
                date: rawGame.date,
                status: rawGame.status,
                network: rawGame.network,
                isLive: rawGame.is_live,
                topTeam: rawGame.teams[0] || { name: 'TBD', seed: '-', score: '0', winner: false, logo: '' },
                bottomTeam: rawGame.teams[1] || { name: 'TBD', seed: '-', score: '0', winner: false, logo: '' },
              }
            : {
                isGhost: true,
                id: `missing-${conferenceId}-${roundName}-${i}`,
              }
        );
        roundGamePointer++;
      }
    }

    return { roundName, slots: displaySlots };
  });
};

// =============================================================================
// COMPONENTS
// =============================================================================
const TeamRow = ({ team, isGhost, isLoser = false }) => {
  if (isGhost) {
    return <div className="px-3 py-3 h-10 md:h-12 w-full" />;
  }

  const isTBD = team.name === 'TBD' || team.name === 'Unknown';

  return (
    <div
      className={`flex justify-between items-center px-3 py-3 h-10 md:h-12 transition-colors border-l-2 ${
        team.winner
          ? 'bg-slate-700/90 border-blue-400 font-bold text-white'
          : isLoser
          ? 'bg-slate-800/80 border-transparent text-slate-400'
          : 'bg-slate-800 border-transparent text-slate-200'
      }`}
    >
      <div className="flex items-center space-x-2.5 overflow-hidden">
        {/* SEED BADGE */}
        {!isTBD && team.seed !== '-' ? (
          <span className="text-[10px] font-bold text-slate-400 bg-slate-900 rounded px-1.5 py-0.5 min-w-[20px] flex items-center justify-center shrink-0 shadow-inner">
            {team.seed}
          </span>
        ) : (
          <span className="w-5 shrink-0" />
        )}

        {/* TEAM LOGO (Fixed-size box keeps all team names vertically aligned) */}
        {!isTBD && (
          <div className="w-6 h-6 shrink-0 flex items-center justify-center">
            {team.logo && (
              <img
                src={team.logo}
                alt={`${team.name} logo`}
                loading="lazy"
                onError={(e) => {
                  if (e.currentTarget.src.includes('/500-dark/')) {
                    e.currentTarget.src = e.currentTarget.src.replace('/500-dark/', '/500/');
                  } else {
                    e.currentTarget.style.display = 'none';
                  }
                }}
                className={`w-5 h-5 md:w-6 md:h-6 object-contain drop-shadow-[0_0_2px_rgba(255,255,255,0.25)] ${
                  isLoser ? 'opacity-60 grayscale-[30%]' : ''
                }`}
              />
            )}
          </div>
        )}

        {/* TEAM NAME */}
        <span
          className={`text-sm md:text-base truncate ${
            isTBD ? 'italic text-slate-500 font-normal' : ''
          }`}
        >
          {team.name}
        </span>
      </div>

      {/* SCORE */}
      <span className="text-sm md:text-base ml-2 shrink-0 tabular-nums">
        {!isTBD && team.score !== '0' ? team.score : ''}
      </span>
    </div>
  );
};

const Matchup = ({ game, dataSlot }) => {
  if (game.isGhost) {
    return (
      <div className="relative flex items-center w-full my-2">
        <div className="border border-transparent flex flex-col w-full shrink-0 relative z-10">
          <div className="h-6" /> 
          <TeamRow isGhost />
          <div className="h-px w-full" />
          <TeamRow isGhost />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex items-center w-full my-2">
      {/* Changed card border and background for dark mode */}
      <div data-slot={dataSlot} className="bg-slate-800 border border-slate-700 rounded-lg shadow-md overflow-hidden flex flex-col w-full shrink-0 relative z-10">
        
        {/* --- LIVE HEADER BOX --- */}
        <div className="bg-slate-900/60 px-3 py-1 text-[10px] uppercase tracking-wider font-bold border-b border-slate-700 h-6 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {game.isLive && (
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
            )}
            {/* Shifted red to 500 and slate to 400 for better dark contrast */}
            <span className={game.isLive ? 'text-red-500' : 'text-slate-400'}>
              {/* If game is scheduled but hasn't started, show the time. Otherwise, show status (like "Halftime" or "Final") */}
              {(game.status === 'Scheduled' || game.status === 'TBD') && game.date
                ? formatGameTime(game.date) 
                : game.status}
            </span>
          </div>

          
          {/* Shifted blue to 400 so it glows against the dark background */}
          {game.network && (
            <span className="text-blue-400 truncate max-w-[80px] text-right">
              {game.network}
            </span>
          )}
        </div>

        <TeamRow team={game.topTeam} isLoser={Boolean(game.bottomTeam?.winner && !game.topTeam?.winner)} />
        <div className="h-px w-full bg-slate-700" />
        <TeamRow team={game.bottomTeam} isLoser={Boolean(game.topTeam?.winner && !game.bottomTeam?.winner)} />
      </div>
    </div>
  );
};


const ChampionCard = ({ team }) => {
  if (!team) return null;

  return (
    <div className="flex-none w-[85vw] md:w-72 snap-center flex flex-col justify-center relative pl-4 md:pl-8">
      <div
        data-champion="true"
        className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-yellow-500/50 rounded-xl shadow-[0_0_30px_rgba(234,179,8,0.15)] overflow-hidden flex flex-col w-full relative z-10 animate-fade-in-up"
      >
        {/* Gold Header */}
        <div className="bg-yellow-500/10 px-4 py-3 text-center border-b border-yellow-500/20">
          <h3 className="text-yellow-500 font-black tracking-widest uppercase text-xs md:text-sm">
            🏆 Tournament Champion
          </h3>
        </div>

        {/* Team Details with Spotlight Backdrop */}
        <div className="p-6 md:p-8 flex flex-col items-center justify-center space-y-4 text-center">
          {team.logo && (
            <div className="relative flex items-center justify-center p-4 rounded-full bg-gradient-to-b from-white/[0.08] to-white/[0.02] ring-1 ring-white/10 shadow-inner">
              <div className="absolute inset-0 rounded-full bg-yellow-500/10 blur-xl pointer-events-none" />
              <img
                src={team.logo}
                alt={`${team.name} logo`}
                onError={(e) => {
                  if (e.currentTarget.src.includes('/500-dark/')) {
                    e.currentTarget.src = e.currentTarget.src.replace('/500-dark/', '/500/');
                  } else {
                    e.currentTarget.style.display = 'none';
                  }
                }}
                className="relative w-24 h-24 md:w-28 md:h-28 object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]"
              />
            </div>
          )}

          <div className="flex flex-col space-y-1">
            <span className="text-2xl md:text-3xl font-black text-white tracking-tight">
              {team.name}
            </span>
            {team.seed !== '-' && (
              <span className="text-slate-400 font-bold text-sm uppercase tracking-wider">
                {team.seed} Seed
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const TournamentBracket = ({ roundsData, conferenceId }) => {
  const bracketRef = useRef(null);
  const [connectors, setConnectors] = useState([]);
  const [svgSize, setSvgSize] = useState({ width: 0, height: 0 });

  const isReseeder = RESEEDING_CONFERENCES.includes(conferenceId);

  // Detect champion
  const finalRound = roundsData[roundsData.length - 1];
  const championshipGame = finalRound?.slots.find((slot) => !slot.isGhost);
  let champion = null;
  if (championshipGame) {
    if (championshipGame.topTeam?.winner) champion = championshipGame.topTeam;
    if (championshipGame.bottomTeam?.winner) champion = championshipGame.bottomTeam;
  }

  useEffect(() => {
    const container = bracketRef.current;
    if (!container || roundsData.length === 0) {
      setConnectors([]);
      return;
    }

    const computeLines = () => {
      const containerRect = container.getBoundingClientRect();
      const scrollLeft = container.scrollLeft;
      const scrollTop = container.scrollTop;
      const paths = [];

      const addPath = (fromEl, toEl, isGold = false) => {
        if (!fromEl || !toEl) return;
        const fromRect = fromEl.getBoundingClientRect();
        const toRect = toEl.getBoundingClientRect();

        const x1 = fromRect.right - containerRect.left + scrollLeft;
        const y1 = fromRect.top + fromRect.height / 2 - containerRect.top + scrollTop;
        const x2 = toRect.left - containerRect.left + scrollLeft;
        const y2 = toRect.top + toRect.height / 2 - containerRect.top + scrollTop;
        const midX = (x1 + x2) / 2;

        const d =
          Math.abs(y1 - y2) < 2
            ? `M ${x1} ${y1} H ${x2}`
            : `M ${x1} ${y1} H ${midX} V ${y2} H ${x2}`;

        paths.push({ d, isGold });
      };

      for (let r = 0; r < roundsData.length - 1; r++) {
        const currSlots = roundsData[r].slots.length;
        const nextSlots = roundsData[r + 1].slots.length;

        // Skip re-seeded rounds (still connects Semifinals -> Championship)
        if (isReseeder && nextSlots > 1) continue;

        const isOneToOne = currSlots === nextSlots;
        const isTwoToOne = currSlots === nextSlots * 2;
        if (!isOneToOne && !isTwoToOne) continue;

        roundsData[r].slots.forEach((slot, sIdx) => {
          if (slot.isGhost) return;
          const targetIdx = isOneToOne ? sIdx : Math.floor(sIdx / 2);
          if (roundsData[r + 1].slots[targetIdx]?.isGhost) return;

          const fromEl = container.querySelector(`[data-slot="${r}-${sIdx}"]`);
          const toEl = container.querySelector(`[data-slot="${r + 1}-${targetIdx}"]`);
          addPath(fromEl, toEl);
        });
      }

      // Connect Championship -> Champion Card with a subtle gold line
      if (champion) {
        const lastRoundIdx = roundsData.length - 1;
        const champSlotIdx = roundsData[lastRoundIdx].slots.findIndex((s) => !s.isGhost);
        if (champSlotIdx !== -1) {
          const fromEl = container.querySelector(`[data-slot="${lastRoundIdx}-${champSlotIdx}"]`);
          const toEl = container.querySelector('[data-champion="true"]');
          addPath(fromEl, toEl, true);
        }
      }

      setSvgSize({
        width: container.scrollWidth,
        height: container.scrollHeight,
      });
      setConnectors(paths);
    };

    const rafId = requestAnimationFrame(computeLines);
    const observer = new ResizeObserver(computeLines);
    observer.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [roundsData, conferenceId, isReseeder, Boolean(champion)]);

  if (roundsData.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-slate-400 font-medium bg-slate-800 px-6 py-4 rounded-lg border border-slate-700 shadow-sm">
          No games scheduled for this conference.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={bracketRef}
      className="relative flex-1 overflow-x-auto no-scrollbar snap-x snap-mandatory flex py-8 px-4 space-x-8"
    >
      {roundsData.map((round, roundIndex) => (
        <div key={roundIndex} className="flex-none w-[85vw] md:w-72 snap-center flex flex-col relative z-10">
          <div className="mb-6 text-center shrink-0">
            <h2 className="text-sm font-black text-slate-300 uppercase tracking-widest bg-slate-800 border border-slate-700 py-2 rounded-md">
              {round.roundName}
            </h2>
          </div>

          <div className="flex-1 flex flex-col justify-around relative">
            {round.slots.map((game, slotIndex) => (
              <Matchup
                key={game.id}
                game={game}
                dataSlot={`${roundIndex}-${slotIndex}`}
              />
            ))}
          </div>
        </div>
      ))}

      {champion && <ChampionCard team={champion} />}

      <div className="flex-none w-8" />

      {/* SVG CONNECTOR OVERLAY */}
      <svg
        width={svgSize.width}
        height={svgSize.height}
        style={{ marginLeft: 0 }}
        className="pointer-events-none absolute top-0 left-0 z-0"
      >
        {connectors.map((line, i) => (
          <path
            key={i}
            d={line.d}
            fill="none"
            stroke={line.isGold ? '#eab308' : '#334155'}
            strokeOpacity={line.isGold ? 0.5 : 0.9}
            strokeWidth={2}
          />
        ))}
      </svg>
    </div>
  );
};

// =============================================================================
// MAIN APP
// =============================================================================
export default function App() {
  const [activeTab, setActiveTab] = useState(CONFERENCES[0]);
  const [bracketData, setBracketData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 1. Create a reference to the scrolling container
  const scrollContainerRef = useRef(null);

  // 2. Watch for activeTab changes and auto-scroll
  useEffect(() => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const activeElement = document.getElementById(`tab-${activeTab.id}`);
      
      if (activeElement) {
        // Grab the exact on-screen dimensions of the container and the target button
        const containerRect = container.getBoundingClientRect();
        const elementRect = activeElement.getBoundingClientRect();
        
        // Find exactly where the button is currently sitting relative to the container's left edge
        const relativeLeft = elementRect.left - containerRect.left;
        
        // Calculate the exact pixel shift needed to perfectly center it
        const scrollAdjustment = relativeLeft - (containerRect.width / 2) + (elementRect.width / 2);
        
        // Apply the shift!
        container.scrollTo({
          left: container.scrollLeft + scrollAdjustment,
          behavior: 'smooth'
        });
      }
    }
  }, [activeTab]);

  useEffect(() => {
    const fetchTournamentData = async (isBackground = false) => {
      if (!isBackground) {
        setLoading(true);
        setError(null);
      }
      
      try {
        const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
        const response = await fetch(`${API_BASE_URL}/api/bracket/${activeTab.id}?date=${activeTab.dateRange}`);
        
        if (!response.ok) throw new Error(`API returned ${response.status}`);
        const data = await response.json();
        
        const rounds = buildBracketRounds(data.games, activeTab.id);
        setBracketData(rounds);
      } catch (err) {
        console.error('Error fetching from Python API:', err);
        if (!isBackground) {
          setError('Could not load tournament data. Is the API server running?');
          setBracketData([]);
        }
      } finally {
        if (!isBackground) {
          setLoading(false);
        }
      }
    };

    fetchTournamentData(false);

    const intervalId = setInterval(() => {
      fetchTournamentData(true);
    }, 30000);

    return () => clearInterval(intervalId);
  }, [activeTab]);

  return (
    // Changed the master background to slate-900
    <div className="min-h-screen bg-slate-900 flex flex-col font-sans h-screen text-slate-200">
      {/* Header bar darkened to slate-950 with a subtle bottom border */}
      <header className="bg-slate-950 text-white px-0 pt-4 pb-2 shadow-md z-10 shrink-0 border-b border-slate-800">
        <h1 className="text-xl font-black tracking-tight mb-4 px-6">CHAMP WEEK CENTRAL</h1>

        {/* NAVIGATION ROW (Dropdown + Tabs) */}
        <div className="flex items-center px-4 mb-2 space-x-4">
          
          {/* 1. THE QUICK-JUMP DROPDOWN */}
          <div className="shrink-0 relative">
            <select 
              /* SHRUNK TO w-24 (96px) */
              className="appearance-none w-24 md:w-auto truncate bg-slate-900 border border-slate-700 text-slate-200 font-bold py-1 pl-2 pr-6 rounded shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer text-xs md:text-sm hover:bg-slate-800 transition-colors"
              value={activeTab.id}
              onChange={(e) => {
                const selected = CONFERENCES.find(c => c.id === e.target.value);
                if (selected) setActiveTab(selected);
              }}
            >
              <option value="" disabled>Select...</option>
              {CONFERENCES.map(conf => (
                <option key={conf.id} value={conf.id}>
                  {/* PULLS THE NEW SHORT NAME */}
                  {conf.shortName || conf.name} 
                </option>
              ))}
            </select>
            
            {/* Custom Dropdown Arrow */}
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-1.5 text-slate-400">
              <svg className="fill-current h-3.5 w-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
              </svg>
            </div>
          </div>

          {/* 2. VERTICAL DIVIDER */}
          <div className="w-px h-6 bg-slate-700 shrink-0" />

          {/* 3. HORIZONTAL SCROLLING TABS WITH FADE CUE */}
          <div className="relative flex-1 min-w-0">
            <div
              ref={scrollContainerRef}
              className="flex space-x-6 overflow-x-auto no-scrollbar pb-1 pr-10 relative scroll-smooth"
            >
              {CONFERENCES.map((conf) => (
                <button
                  key={conf.id}
                  id={`tab-${conf.id}`}
                  onClick={() => setActiveTab(conf)}
                  className={`text-sm font-bold whitespace-nowrap transition-colors border-b-2 ${
                    activeTab.id === conf.id
                      ? 'text-blue-400 border-blue-400'
                      : 'text-slate-400 border-transparent hover:text-slate-200'
                  }`}
                >
                  {conf.shortName || conf.name}
                </button>
              ))}
            </div>

            {/* Right-edge scroll hint */}
            <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-slate-950 via-slate-950/75 to-transparent" />
          </div>

        </div>
      </header>

      {loading ? (
        <div className="flex-1 flex justify-center items-center">
          {/* Lightened the loading text for contrast */}
          <p className="text-slate-400 font-bold animate-pulse">Loading Tournament Data...</p>
        </div>
      ) : error ? (
        <div className="flex-1 flex justify-center items-center">
          {/* Darkened the error box */}
          <p className="text-red-400 font-medium bg-slate-800 px-6 py-4 rounded-lg border border-red-900/50 shadow-sm">
            {error}
          </p>
        </div>
      ) : (
        <TournamentBracket roundsData={bracketData} conferenceId={activeTab.id} />
      )}
    </div>
  );
}