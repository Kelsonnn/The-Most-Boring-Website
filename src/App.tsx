/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-[#1a1a1a] text-[#d1d1d1]' : 'bg-white text-black'} font-serif p-8`}>
      <div className={`max-w-2xl mx-auto border ${isDarkMode ? 'border-gray-700' : 'border-gray-300'} my-4 flex flex-col p-8 bg-inherit`}>
        <header className={`border-b ${isDarkMode ? 'border-gray-700' : 'border-black'} mb-4 pb-2 flex justify-between items-start`}>
          <div>
            <h1 className="text-2xl font-bold">The Most Boring Website</h1>
            <nav className="mt-2 text-sm">
              <ul className="flex gap-4 list-none p-0">
                <li><a href="#" className={`underline ${isDarkMode ? 'text-blue-400' : 'text-blue-800'}`}>Home</a></li>
                <li><a href="#" className={`underline ${isDarkMode ? 'text-blue-400' : 'text-blue-800'}`}>About</a></li>
                <li><a href="#" className={`underline ${isDarkMode ? 'text-blue-400' : 'text-blue-800'}`}>Contact</a></li>
                <li><a href="#" className={`underline ${isDarkMode ? 'text-blue-400' : 'text-blue-800'}`}>More Info</a></li>
                <li><a href="#" className={`underline ${isDarkMode ? 'text-blue-400' : 'text-blue-800'}`}>Even More Info</a></li>
              </ul>
            </nav>
          </div>
          <button 
            onClick={toggleDarkMode}
            className={`text-xs px-2 py-1 border ${isDarkMode ? 'border-gray-600 bg-gray-800 text-gray-300' : 'border-gray-400 bg-gray-100 text-gray-600'} hover:opacity-80 transition-all`}
          >
            {isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          </button>
        </header>

        <main className="flex-grow">
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Welcome to this website</h2>
            <p className="mb-4">
              This is a website. It contains text and some links. The purpose of this website is to exist and display information in a straightforward manner.
            </p>
            <p className="mb-4">
              There is not much else to see here. We hope you find the information you are looking for, although there isn't much information provided.
            </p>
            <p className="mb-4">
              This website contains text. The text is organized into paragraphs and sections.
            </p>
            <div className={`border ${isDarkMode ? 'border-gray-700' : 'border-black'} p-1 ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
              <img 
                src="https://picsum.photos/seed/concrete/600/300?grayscale" 
                alt="A dull grayscale image of concrete" 
                className={`w-full grayscale ${isDarkMode ? 'opacity-30' : 'opacity-50'}`}
                referrerPolicy="no-referrer"
              />
              <p className={`text-[10px] mt-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'} text-center`}>Image 1: A grayscale representation of a surface.</p>
            </div>
            <div className={`border ${isDarkMode ? 'border-gray-700' : 'border-black'} p-1 ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'} mt-4`}>
              <img 
                src="https://picsum.photos/seed/wall/600/300?grayscale" 
                alt="A desaturated picture of a plain wall" 
                className={`w-full grayscale ${isDarkMode ? 'opacity-30' : 'opacity-50'}`}
                referrerPolicy="no-referrer"
              />
              <p className={`text-[10px] mt-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'} text-center`}>Image 2: A desaturated picture of a plain wall.</p>
            </div>
          </section>

          <section className="mb-6">
            <h3 className="text-lg font-medium mb-1">A List of Things</h3>
            <ul className="list-disc ml-6">
              <li>Antidisestablishmentarianism</li>
              <li>∇ × E = -∂B/∂t</li>
              <li>ζ(s) = ∑ n⁻ˢ = ∏ (1 - p⁻ˢ)⁻¹</li>
            </ul>
          </section>

          <section className="mb-6">
            <h3 className="text-lg font-medium mb-1">A Simple Table</h3>
            <table className={`w-full border-collapse border ${isDarkMode ? 'border-gray-700' : 'border-black'} text-left`}>
              <thead>
                <tr className={isDarkMode ? 'bg-gray-800' : 'bg-gray-200'}>
                  <th className={`border ${isDarkMode ? 'border-gray-700' : 'border-black'} p-2`}>Header A</th>
                  <th className={`border ${isDarkMode ? 'border-gray-700' : 'border-black'} p-2`}>Header B</th>
                </tr>
              </thead>
              <tbody>
                <tr className={isDarkMode ? 'bg-[#1a1a1a]' : 'bg-white'}>
                  <td className={`border ${isDarkMode ? 'border-gray-700' : 'border-black'} p-2`}>Data 1</td>
                  <td className={`border ${isDarkMode ? 'border-gray-700' : 'border-black'} p-2`}>Data 2</td>
                </tr>
                <tr className={isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}>
                  <td className={`border ${isDarkMode ? 'border-gray-700' : 'border-black'} p-2`}>Data 3</td>
                  <td className={`border ${isDarkMode ? 'border-gray-700' : 'border-black'} p-2`}>Data 4</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="mb-6">
            <h3 className="text-lg font-medium mb-1">Artistic Perspective</h3>
            <div className={`border ${isDarkMode ? 'border-gray-700' : 'border-black'} p-4 ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
              <p className="text-sm italic text-center">
                “Art is art. Everything else is everything else.”
              </p>
              <p className={`text-[10px] mt-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'} text-center`}>— Ad Reinhardt</p>
            </div>
          </section>

          <section className="mb-6">
            <h3 className="text-lg font-medium mb-1">Another Section</h3>
            <p className="mb-4">
              This is another section of the website. It contains more text that is intended to be read in a linear fashion. There are no interactive elements or surprises in this area.
            </p>
            <button className={`${isDarkMode ? 'bg-gray-800 border-gray-600 text-gray-400' : 'bg-gray-100 border-gray-400 text-gray-600'} border px-4 py-1 text-sm cursor-default`}>
              Click Me (or Don't)
            </button>
          </section>
        </main>

        <footer className={`mt-auto pt-4 pb-4 border-t ${isDarkMode ? 'border-gray-700 bg-gray-800 text-gray-400' : 'border-gray-400 bg-gray-100 text-gray-600'} text-xs -mx-8 px-8`}>
          <p className="mb-1 font-semibold">&copy; 2026 Boring Website Inc. All rights reserved.</p>
          <p>
            Cookie Statement: This website does not use cookies. A cookie is a small file placed on your device. Since we do not track users or store preferences, we have no need for cookies. This message is provided for informational purposes only.
          </p>
        </footer>

        <section className={`mt-8 pt-4 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-300'}`}>
          <h3 className="text-lg font-medium mb-2">Feedback Form</h3>
          <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="name" className="block text-sm">Your Name:</label>
              <input type="text" id="name" className={`border ${isDarkMode ? 'border-gray-600 bg-gray-800 text-gray-200' : 'border-gray-400 bg-white text-black'} px-2 py-1 w-full max-w-xs`} />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm">Your Email:</label>
              <input type="email" id="email" className={`border ${isDarkMode ? 'border-gray-600 bg-gray-800 text-gray-200' : 'border-gray-400 bg-white text-black'} px-2 py-1 w-full max-w-xs`} />
            </div>
            <div>
              <label htmlFor="feedback" className="block text-sm">What do you think about this app?:</label>
              <textarea id="feedback" className={`border ${isDarkMode ? 'border-gray-600 bg-gray-800 text-gray-200' : 'border-gray-400 bg-white text-black'} px-2 py-1 w-full max-w-xs h-20`}></textarea>
            </div>
            <button type="button" className={`${isDarkMode ? 'bg-gray-800 border-gray-600 text-gray-400' : 'bg-gray-100 border-gray-400 text-gray-600'} border px-4 py-1 text-sm w-fit cursor-default`}>
              Submit (No Functionality)
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
