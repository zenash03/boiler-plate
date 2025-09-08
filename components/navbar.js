import React from 'react';
import ScrollToSection from './custom/scroll-to-section';

function Navbar({name, tagline, menu}) {
  return (
    <nav className="flex justify-between items-center py-4 px-8 bg-white dark:bg-black shadow">
      <div className="font-bold text-xl dark:text-white">{name}</div>
      <div className="flex">
        <ul className="flex space-x-4">
        {
          menu.map((element, idx) => (
            <li key={idx}>

                <ScrollToSection 
                    href={element.link}
                    className={"text-gray-700"}
                    children={element.name}
                />
            </li>
          ))
        }
        </ul>
      </div>
      <div className="text-sm dark:text-gray-300">{tagline}</div>
    </nav>
  );
}

export default Navbar;
