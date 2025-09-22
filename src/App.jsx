// import React, { useState } from "react";

// export default function App() {
//   const [display, setDisplay] = useState(["0", "0", "0", "0", "0", "0"]);

//   const handleButtonClick = (label) => {
//     console.log("Button pressed:", label);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-900 p-6">
//       <div
//         className="relative bg-green-800 rounded-xl shadow-2xl border-4 border-green-900"
//         style={{
//           width: "950px",
//           height: "650px",
//           backgroundImage:
//             "repeating-linear-gradient(90deg, #065f46 0px, #065f46 2px, #064e3b 2px, #064e3b 40px), repeating-linear-gradient(0deg, #065f46 0px, #065f46 2px, #064e3b 2px, #064e3b 40px)",
//         }}
//       >
//         {/* Title */}
//         <h1 className="absolute top-3 left-1/2 -translate-x-1/2 text-white font-bold text-lg">
//           8085 Microprocessor Virtual Kit
//         </h1>

//         {/* Fake ICs */}
//         <div className="absolute top-20 left-10 w-40 h-16 bg-black rounded-md shadow-inner border-2 border-gray-600 flex items-center justify-center text-gray-300 text-xs font-mono">
//           TOSHIBA<br/>TMP80C85AP-2
//         </div>
//         <div className="absolute bottom-20 left-10 w-44 h-20 bg-black rounded-md shadow-inner border-2 border-gray-600 flex items-center justify-center text-gray-300 text-xs font-mono">
//           HYUNDAI<br/>HY6264
//         </div>
//         <div className="absolute bottom-44 right-1/2 w-32 h-14 bg-black rounded-md shadow-inner border-2 border-gray-600"></div>

//         {/* Display above keypad */}
//         <div className="absolute bottom-56 right-12 flex space-x-2 bg-red-900 p-2 rounded-md shadow-lg">
//           {display.map((digit, idx) => (
//             <div
//               key={idx}
//               className="w-12 h-20 bg-black text-red-400 font-mono text-3xl flex items-center justify-center rounded-md shadow-inner"
//             >
//               {digit}
//             </div>
//           ))}
//         </div>

//         {/* Keypad cluster (bottom-right) */}
//         <div className="absolute bottom-8 right-8 grid grid-cols-4 gap-2">
//           {/* Red control keys */}
//           {[
//             "SHIFT","DEL DATA","VCT INT","INS DATA",
//             "REL EXMEM","DEL GO","MEMC NEXT","STRING PRE"
//           ].map((btn, idx) => (
//             <button
//               key={idx}
//               onClick={() => handleButtonClick(btn)}
//               className="bg-red-700 hover:bg-red-600 text-white font-bold py-2 px-3 w-20 h-14 rounded shadow text-xs"
//             >
//               {btn}
//             </button>
//           ))}

//           {/* Green RESET key */}
//           <button
//             onClick={() => handleButtonClick("RESET")}
//             className="bg-green-700 hover:bg-green-600 text-white font-bold py-2 px-3 w-20 h-14 rounded shadow text-xs"
//           >
//             RESET
//           </button>

//           {/* Black hex + function keys */}
//           {[
//             "0","1 CRT","2","3",
//             "4 PCH","5","6 SPH","7 SPL",
//             "8","9","A","B",
//             "C","D","E","F","H","L","PCL"
//           ].map((btn, idx) => (
//             <button
//               key={idx}
//               onClick={() => handleButtonClick(btn)}
//               className="bg-black hover:bg-gray-800 text-white font-bold py-2 px-3 w-20 h-14 rounded shadow text-xs"
//             >
//               {btn}
//             </button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }




import React, { useState } from 'react';

// --- Reusable Key Component ---
// Renders a single key with appropriate styling based on its color.
const Key = ({ label, color = 'black', onClick, className = '' }) => {
  const colorStyles = {
    black: 'bg-gray-800 hover:bg-gray-700 shadow-[0_4px_0_0_#27272a] active:shadow-[0_2px_0_0_#27272a]',
    red: 'bg-red-600 hover:bg-red-500 shadow-[0_4px_0_0_#991b1b] active:shadow-[0_2px_0_0_#991b1b]',
    green: 'bg-green-600 hover:bg-green-500 shadow-[0_4px_0_0_#166534] active:shadow-[0_2px_0_0_#166534]',
  };

  return (
    <button
      onClick={() => onClick(label)}
      className={`
        font-bold text-white text-xs md:text-sm rounded-md 
        h-10 w-10 md:h-12 md:w-12 
        flex items-center justify-center 
        transform active:translate-y-0.5 transition-all duration-100
        ${colorStyles[color]} ${className}
      `}
    >
      {label}
    </button>
  );
};

// --- 7-Segment Display Component ---
// Simulates the look of a single 7-segment display digit.
const SevenSegmentDigit = ({ digit }) => (
  <div className="font-mono text-5xl md:text-6xl text-red-500 filter brightness-125">
    <span style={{ fontFamily: '"DSEG7 Classic", monospace' }}>{digit}</span>
  </div>
);

// --- Integrated Circuit (IC) Chip Component ---
// Renders a styled div to look like a computer chip.
const Chip = ({ label, lines, className = '', notch = 'top' }) => (
  <div className={`relative bg-gray-900 text-gray-400 p-2 rounded-sm border border-gray-700 flex flex-col items-center justify-center ${className}`}>
    {notch === 'top' && <div className="absolute -top-1 w-4 h-2 bg-[#00382f] rounded-b-full"></div>}
    <div className="text-xs font-semibold scale-90 text-center">{label}</div>
    {lines && <div className="text-xxs scale-75 whitespace-nowrap opacity-70">{lines}</div>}
    {notch === 'bottom' && <div className="absolute -bottom-1 w-4 h-2 bg-[#00382f] rounded-t-full"></div>}
  </div>
);

// --- Main App Component ---
// This component assembles the entire 8085 kit.
export default function App() {
  const [address, setAddress] = useState('8888');
  const [data, setData] = useState('88');

  // A simple handler for key presses. In a real app, this would contain logic.
  const handleKeyPress = (key) => {
    console.log(`${key} pressed`);
    // Example logic:
    if (/[0-9A-F]/.test(key)) {
        setData(d => (d.slice(1) + key).substring(0, 2));
    } else if (key === 'RESET') {
        setAddress('0000');
        setData('00');
    }
  };
  
  // Define the layout of the keypad
  const blackKeys = [
    'C', 'D', 'E', 'F',
    '8 H', '9 L', 'A', 'B', 
    '4 (PCH)', '5 (PCL)', '6 (SPH)', '7 (SPL)',
    '0', '1', '2 (CRT)', '3(I)'
  ];

  const functionKeys = [
    { label: 'RESET', color: 'green' }, { label: 'VCT INT', color: 'red' }, { label: 'SHIFT', color: 'red' }, { label: 'EXREG SI', color: 'red' },
    { label: 'INS DATA', color: 'red' }, { label: 'DEL DATA', color: 'red' }, { label: 'REL EXMEM', color: 'red' }, { label: 'INS B.M.', color: 'red' },
    { label: 'DEL GO', color: 'red' }, { label: 'STRNG PRE', color: 'red' }, { label: 'MEMC NEXT', color: 'red' }, { label: 'FILL.', color: 'red' }
  ];

  return (
    <>
      {/* Font import for the 7-segment display */}
      <link href="https://fonts.cdnfonts.com/css/dseg7-classic" rel="stylesheet" />

      <div className="bg-gray-900 min-h-screen w-full flex items-center justify-center p-4 antialiased">
        {/* Main board with a green PCB texture and border */}
        <div className="
          bg-[#00382f] border-4 border-gray-900 shadow-2xl rounded-lg 
          w-full max-w-2xl lg:max-w-5xl overflow-hidden
          p-4 md:p-6 grid grid-cols-2 gap-4 relative 
        ">
          {/* Decorative PCB trace lines */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            {Array(20).fill(0).map((_,i) => (
                <div key={i} className="absolute bg-green-400" style={{
                    left: `${Math.random()*100}%`, top: '-10%', height: '120%', width: '1px', transform: `rotate(${Math.random()*180}deg)`
                }}></div>
            ))}
          </div>
          
          {/* LEFT SIDE OF THE BOARD */}
          <div className="relative flex flex-col justify-between">
            {/* Top Chips */}
            <div className="flex justify-between items-start">
              <Chip label="8255A" lines="PPI" className="w-20 h-16"/>
              <div className="flex flex-col items-center space-y-2">
                <Chip label="8279" lines="KBD/Display" className="w-20 h-10"/>
                <Chip label="74LS373" className="w-16 h-8"/>
              </div>
            </div>

            {/* Main CPU */}
            <Chip label="INTEL 8085A" lines="CPU" className="w-28 h-20 self-center" />
            
            <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-lg lg:text-xl font-bold text-green-200 opacity-50 text-center leading-tight">
                8085 <br/> MICROPROCESSOR <br/> TRAINER
            </p>

             {/* Bottom Chips & Port */}
            <div className="flex items-end justify-between">
                <div className="bg-gray-500 w-20 h-8 border-2 border-gray-400 rounded-md flex items-center justify-center shadow-inner">
                    <div className="w-16 h-4 bg-gray-800 rounded-sm grid grid-cols-5 gap-px p-px">
                        {Array(10).fill(0).map((_,i) => <div key={i} className="bg-yellow-300 rounded-full w-1 h-1"></div>)}
                    </div>
                </div>
                <Chip label="MONITOR EPROM" lines="27C64" className="w-24 h-12" notch="bottom" />
                <Chip label="RAM" lines="6264" className="w-20 h-12" notch="bottom" />
            </div>

          </div>

          {/* RIGHT SIDE OF THE BOARD */}
          <div className="flex flex-col space-y-4">
            {/* 7-Segment Displays */}
            <div className="bg-black/70 p-2 rounded-md flex justify-around items-center space-x-2 shadow-inner">
              {/* Address Display */}
              <div className="flex space-x-1">
                {address.split('').map((digit, i) => <SevenSegmentDigit key={`addr-${i}`} digit={digit} />)}
              </div>
              <div className="w-2 h-10 bg-gray-900"></div>
              {/* Data Display */}
              <div className="flex space-x-1">
                {data.split('').map((digit, i) => <SevenSegmentDigit key={`data-${i}`} digit={digit} />)}
              </div>
            </div>

            {/* KEYPAD AREA */}
            <div className="bg-gray-900/50 p-7 w-300px max-w-2xl rounded-md shadow-lg flex">
            <div className="grid grid-cols-3 gap-2 p-2">
                  {functionKeys.map(({label, color}) => <Key key={label} label={label} onClick={handleKeyPress} color={color} />)}
                </div>
                <div className="border-t-2 border-gray-600/50 my-3"></div>
                <div className="grid grid-cols-4 gap-2">
                  {blackKeys.map(label => <Key key={label} label={label} onClick={handleKeyPress} color="black" />)}
                </div>
                
                
            </div>
          </div>
          
        </div>
      </div>
    </>
  );
}



